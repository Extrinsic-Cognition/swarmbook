// swarmtrace-tank.test.mjs · THE FAN PAYS FROM THE TANK: creator payouts (70%), house cut (30%), and $WARM mining for minted tanks alongside the $10 starter pack.
// node --test harmony-app/ui/intro/dyson-society/worker/swarmtrace-tank.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { d1, migrated, migrations } from './d1-on-sqlite.mjs';
import { createHandler } from './premint.mjs';
import { DEPOSIT_PATH } from './space-router-deposit.mjs';
import { HOLD_MS } from './space-router.mjs';
import { halvingAt } from '../app/space-router-law.mjs';
import { seatSignIn, sealSeatProof } from '../app/dl-direct-protocol.mjs';
import { newTankKey } from '../app/space-router-deposit.mjs';
import { DAY_MS } from '../app/swarmtrace-register.mjs';
import { wallet } from './stand-ins.mjs';

const ORIGIN = 'https://optimism.fit', T0 = Date.UTC(2026, 10, 2, 12), HANDLE = 'kiln_traces', BYTES = Buffer.from('# a trace\nthe steps, the dead ends, the fix.\n');
const drop = (id, published) => ({ id, file: 'trace.md', published: new Date(published).toISOString() }), FRESH = drop('2026-11-02-a-fresh-trace', T0 - 3600_000), hashOf = (k) => createHash('sha256').update(k).digest('hex');
async function site({ migrate = migrations, opened = new Date(T0).toISOString(), mine } = {}) {
  const db = migrated(migrate), creator = await wallet(), stranger = await wallet(), state = { now: T0 }, drops = [FRESH];
  db.prepare('INSERT INTO creators(handle,name,wallet,created_at,updated_at) VALUES(?,?,?,1,1)').run(HANDLE, 'Kiln', creator.address);
  const addDrop = (d) => { drops.push(d); db.prepare('INSERT INTO drops(handle,id,title,kind,file,bytes,sha256,published) VALUES(?,?,?,?,?,?,?,?)').run(HANDLE, d.id, `A trace ${d.id}`, 'trace', d.file, BYTES.length, hashOf(BYTES), d.published); };
  addDrop(drops.pop());
  const VAULT = { get: async (k) => (drops.some((d) => k === `vault/${HANDLE}/${d.id}/${d.file}`) ? { body: BYTES, size: BYTES.length, httpMetadata: { contentType: 'text/markdown' } } : null) };
  const handler = createHandler({ fetcher: async () => { throw new Error('no chain is asked'); }, clockMs: () => state.now, clock: () => Math.floor(state.now / 1000) });
  const env = { DB: d1(db), VAULT, ASSETS: { fetch: async () => new Response('', { status: 404 }) }, ...(opened ? { SPACE_ROUTER_OPENED_AT: opened } : {}), ...(mine !== undefined ? { SPACE_ROUTER_MINE_WARM: String(mine) } : {}) };
  const proof = async (w) => { const text = seatSignIn({ host: 'optimism.fit', origin: ORIGIN, address: w.address, now: state.now }); return sealSeatProof(text, await w.sign(new TextEncoder().encode(text))); };
  const ask = async (path, { method = 'GET', body, headers = {} } = {}) => { const r = await handler(new Request(`${ORIGIN}${path}`, { method, headers: { 'content-type': 'application/json', ...headers }, body: body === undefined ? undefined : JSON.stringify(body) }), env); const text = await r.text(); let json = null; try { json = JSON.parse(text); } catch { json = null; } return { status: r.status, body: json, text }; };
  const price = async (usd, w = creator, headers = { origin: ORIGIN }) => ask(`/api/premint/creators/${HANDLE}/price`, { method: 'POST', body: { usd }, headers: { ...headers, 'x-seat': await proof(w) } });
  const payouts = async (w = creator, h = HANDLE) => ask(`/api/premint/creators/${h}/payouts`, { headers: w ? { 'x-seat': await proof(w) } : {} });
  const subscribe = (key, ip) => ask(`/api/premint/creators/${HANDLE}/subscribe`, { method: 'POST', headers: { ...(key ? { authorization: `Bearer ${key}` } : {}), ...(ip ? { 'cf-connecting-ip': ip } : {}) } });
  const read = (d = FRESH, key) => ask(`/vault/${HANDLE}/${d.id}/${d.file}`, { headers: key ? { authorization: `Bearer ${key}` } : {} });
  const tank = (usd, { starter = false, name } = {}) => {
    const key = newTankKey(), h = hashOf(key), id = name ?? `t-${h.slice(0, 12)}`; db.prepare('INSERT INTO sr_tanks(name, key_sha256, poured_usd, made_at) VALUES(?,?,?,?)').run(id, h, usd, 1);
    if (starter) { const sig = `sig-${h.slice(0, 12)}`; db.prepare("INSERT INTO sr_deposits VALUES (?, 'payer', ?, '0', 10, 'mint', 'mainnet', 1, 1, 1, 'none')").run(sig, id); db.prepare("INSERT INTO sr_drops(signature, tier, usd, at_ms, slot, heard_at) VALUES (?, 'bronze', 10, 1, 1, 1)").run(sig); }
    return key;
  };
  const fuel = (key) => db.prepare('SELECT poured_usd - drunk_usd AS fuel FROM sr_tanks WHERE key_sha256 = ?').get(hashOf(key)).fuel;
  return { db, state, env, ask, price, payouts, subscribe, read, tank, fuel, addDrop, creator, stranger };
}

test('a price is named by the swarmtrace\'s own key, on this website, inside its bounds; the register shows it, no repo and no deploy', async () => {
  const s = await site();
  assert.equal((await s.ask(`/api/premint/creators/${HANDLE}`)).body.tank, null, 'no price named, no terms');
  assert.equal((await s.price(5, s.stranger)).status, 401); assert.equal((await s.price(5, s.creator, {})).status, 403);
  for (const usd of [0.1, 20000, 'five']) assert.equal((await s.price(usd)).status, 400, String(usd));
  const set = await s.price(5); assert.equal(set.status, 200, set.text); assert.deepEqual([set.body.usd, set.body.days], [5, 30]);
  assert.deepEqual((await s.ask(`/api/premint/creators/${HANDLE}`)).body.tank, { usd: 5, days: 30, door: `/api/premint/creators/${HANDLE}/subscribe`, header: 'authorization: Bearer <your tank key>', fill: DEPOSIT_PATH });
  assert.equal((await s.price(7.499)).body.usd, 7.5); assert.equal((await s.ask('/api/premint/creators/nobody_here/price', { method: 'POST', body: { usd: 5 }, headers: { origin: ORIGIN } })).status, 404);
});

test('a fan\'s tank pays 30% house cut and credits 70% to the creator tank; days stack; dry tank rolls back atomically', async () => {
  const s = await site(); await s.price(5);
  const fan = s.tank(12), fanId = `t-${hashOf(fan).slice(0, 12)}`, other = s.tank(50);
  const shut = await s.read(); assert.equal(shut.status, 402); assert.equal(shut.body.tank.usd, 5); assert.equal(shut.body.tank.fill, DEPOSIT_PATH);
  const first = await s.subscribe(fan);
  assert.equal(first.status, 201, first.text); assert.equal(first.body.until, new Date(T0 + 30 * DAY_MS).toISOString()); assert.equal(first.body.fuel, 7);
  assert.deepEqual([first.body.house_usd, first.body.creator_usd, first.body.warm], [1.5, 3.5, 0], '30% house cut, 70% creator net, 0 $WARM without starter pack');
  assert.equal((await s.read(FRESH, fan)).text, BYTES.toString()); assert.equal((await s.read(FRESH, other)).status, 402);
  assert.equal((await s.subscribe(fan)).body.until, new Date(T0 + 60 * DAY_MS).toISOString(), 'days stack');
  const dry = await s.subscribe(fan); assert.equal(dry.status, 402); assert.equal(dry.body.fill, DEPOSIT_PATH); assert.equal(s.fuel(fan), 2);
  assert.equal((await s.payouts(s.stranger)).status, 401); assert.equal((await s.payouts(null)).status, 401);
  const p = await s.payouts();
  assert.equal(p.status, 200); assert.deepEqual([p.body.subscriptions, p.body.gross_usd, p.body.house_usd, p.body.creator_usd, p.body.fuel_usd], [2, 10, 3, 7, 7]);
  assert.equal(JSON.stringify(p.body).includes(fanId), false, 'fan tank ids never leak in payouts');
  assert.equal(s.db.prepare('SELECT COUNT(*) AS n FROM tracenet_access').get().n, 2);
  assert.equal(s.db.prepare("SELECT COUNT(*) AS n FROM tracenet_access WHERE id LIKE '%' || ? || '%' OR tank LIKE '%sr_%'").get(fan.slice(3, 20)).n, 0);
  assert.equal((await s.subscribe(newTankKey())).status, 401); assert.equal((await s.subscribe(null)).status, 401);
  s.state.now = T0 + 61 * DAY_MS; const late = drop('2027-01-02-after-the-days', s.state.now - 3600_000); s.addDrop(late); assert.equal((await s.read(late, fan)).status, 402);
});

test('$WARM mining follows the $10 starter pack (MINTED), halving, and cap; creator tank receives X-bound payouts and blocks self-subscribe', async () => {
  const s = await site({ mine: 12 }); await s.price(10);
  const cTank = 'st-creator01', cKey = s.tank(10, { starter: true, name: cTank });
  s.db.prepare("INSERT INTO sr_x(address, x_id, handle, tank, bound_at, signature) VALUES (?, '9', ?, ?, 1, 'sig')").run(s.creator.address, HANDLE, cTank);
  assert.equal((await s.subscribe(cKey)).status, 400, 'creator cannot self-subscribe to farm $WARM');
  const fan = s.tank(40, { starter: true });
  const r1 = await s.subscribe(fan); assert.equal(r1.status, 201); assert.deepEqual([r1.body.house_usd, r1.body.creator_usd, r1.body.warm, r1.body.fuel], [3, 7, 10, 30]);
  s.state.now = halvingAt(T0, 1);
  const r2 = await s.subscribe(fan); assert.equal(r2.status, 201); assert.equal(r2.body.warm, 2, 'halving gives 5, mine cap of 12 leaves 2');
  const p = await s.payouts();
  assert.deepEqual([p.body.tank, p.body.subscriptions, p.body.gross_usd, p.body.house_usd, p.body.creator_usd, p.body.fuel_usd], [cTank, 2, 20, 6, 14, 24]);
  assert.equal(s.db.prepare('SELECT owed FROM sr_mine WHERE id = 1').get().owed, 12);
  assert.equal(s.db.prepare("SELECT COUNT(*) AS n FROM sr_ledger WHERE kind = 'burn' AND model = 'sub' AND why LIKE 'sub:%'").get().n, 2);
});

test('what the calls in flight hold is not the tank\'s to spend; a hold older than HOLD_MS holds nothing', async () => {
  const s = await site(); await s.price(5);
  const fan = s.tank(6), name = s.db.prepare('SELECT name FROM sr_tanks WHERE key_sha256 = ?').get(hashOf(fan)).name;
  s.db.prepare('INSERT INTO sr_holds(tank, usd, at) VALUES(?,?,?)').run(name, 2, T0 - 1000);
  assert.equal((await s.subscribe(fan)).status, 402);
  s.state.now = T0 + HOLD_MS + 1; assert.equal((await s.subscribe(fan)).status, 201);
});

test('no price, no subscription; databases behind 0016 or 0040 answer shut, never broken', async () => {
  const s = await site(); assert.equal((await s.subscribe(s.tank(10))).status, 409);
  const old16 = await site({ migrate: migrations.filter((n) => !n.startsWith('0016')) });
  assert.equal((await old16.ask(`/api/premint/creators/${HANDLE}`)).body.tank, null);
  assert.equal((await old16.price(5)).status, 503); assert.equal((await old16.subscribe(old16.tank(10))).status, 409); assert.equal((await old16.read()).status, 402);
  const old40 = await site({ migrate: migrations.filter((n) => !n.startsWith('0040')) }); await old40.price(5);
  const fan = old40.tank(10); assert.equal((await old40.subscribe(fan)).status, 503); assert.equal(old40.fuel(fan), 10); assert.equal((await old40.payouts()).status, 503);
});

test('the subscribe door is bounded by asks a minute, as the deposit door is', async () => {
  const s = await site(); await s.price(5); const fan = s.tank(1);
  let last = null; for (let k = 0; k < 31; k++) last = await s.subscribe(fan, '203.0.113.9');
  assert.equal(last.status, 429);
});
