// worker/swarmtrace-tank.mjs · THE FAN PAYS FROM THE TANK (Oct 30 2026; Dec 8 2026: 30% house cut, 70% creator tank payout, $WARM mining for minted tanks).
//   POST /api/premint/creators/<handle>/price {usd} · POST .../subscribe (Bearer sr_...) · GET .../payouts (creator x-seat); fan tank ids stay private in D1.
import { sha256Hex } from '../app/dl-society-codes.mjs';
import { TANK } from '../app/dl-direct-protocol.mjs';
import { MARKUP_BPS, instantMs, isTankKey, warmMined } from '../app/space-router-law.mjs';
import { unkeyedOf } from '../app/space-router-deposit.mjs';
import { DAY_MS, SUBSCRIPTION_DAYS } from '../app/swarmtrace-register.mjs';
import { DEPOSIT_PATH } from './space-router-deposit.mjs';
import { HOLD_MS, MINTED } from './space-router.mjs';
import { tankOfFlask } from './space-router-link.mjs';
import { perMinute } from './solana-node.mjs';

export const PRICE_MIN_USD = 0.5, PRICE_MAX_USD = 10000;
const TOO_MANY = perMinute(30), NO_CAP = 1e300, cents = (u) => Math.round(u * 100) / 100;
const capOf = (v) => (v === null || v === undefined || v === '' || !Number.isFinite(Number(v)) ? NO_CAP : Number(v));
export const tankSplit = (usd) => { const gross = cents(usd), house = cents(gross * TANK.share); return { gross, house, creator: cents(gross - house) }; };
const SQL = {
  price: 'SELECT usd FROM tracenet_prices WHERE handle = ?1',
  setPrice: 'INSERT INTO tracenet_prices(handle, usd, wallet, set_at) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(handle) DO UPDATE SET usd = excluded.usd, wallet = excluded.wallet, set_at = excluded.set_at',
  tank: 'SELECT name FROM sr_tanks WHERE key_sha256 = ?1',
  open: `INSERT INTO tracenet_access(id, tank, handle, usd, paid_at, until) SELECT ?1, t.name, ?3, ?4, ?5, MAX(?5, COALESCE((SELECT MAX(a.until) FROM tracenet_access a WHERE a.tank = t.name AND a.handle = ?3), 0)) + ?6 FROM sr_tanks t WHERE t.name = ?8 AND t.key_sha256 = ?2 AND t.poured_usd - t.drunk_usd - COALESCE((SELECT SUM(h.usd) FROM sr_holds h WHERE h.tank = t.name AND h.at > ?7), 0) >= ?4`,
  mine: `UPDATE sr_mine SET last = CASE WHEN (${MINTED}) THEN MIN(?2, MAX(0, ?3 - owed)) ELSE 0 END, owed = owed + CASE WHEN (${MINTED}) THEN MIN(?2, MAX(0, ?3 - owed)) ELSE 0 END WHERE id = 1 AND EXISTS (SELECT 1 FROM tracenet_access a WHERE a.id = ?4)`,
  burn: "INSERT INTO sr_ledger(at, kind, tank, usd, router_usd, markup_bps, warm, model, why, warm_spent) SELECT ?1, 'burn', ?2, ?3, 0, 0, COALESCE((SELECT last FROM sr_mine WHERE id = 1), 0), 'sub', 'sub:' || ?4, 0 WHERE EXISTS (SELECT 1 FROM tracenet_access a WHERE a.id = ?4 AND a.tank = ?2)",
  pay: 'UPDATE sr_tanks SET drunk_usd = drunk_usd + ?3, warm = warm + COALESCE((SELECT last FROM sr_mine WHERE id = 1), 0) WHERE key_sha256 = ?2 AND EXISTS (SELECT 1 FROM tracenet_access a WHERE a.id = ?1 AND a.tank = sr_tanks.name)',
  creditTank: 'INSERT INTO sr_tanks(name, key_sha256, markup_bps, poured_usd, made_at) SELECT ?1, ?2, ?3, ?4, ?5 FROM (SELECT 1) WHERE EXISTS (SELECT 1 FROM tracenet_access a WHERE a.id = ?6) ON CONFLICT(name) DO UPDATE SET poured_usd = poured_usd + excluded.poured_usd',
  creditLedger: "INSERT INTO sr_ledger(at, kind, tank, usd, why) SELECT ?1, 'refill', ?2, ?3, 'sub:' || ?4 WHERE EXISTS (SELECT 1 FROM tracenet_access a WHERE a.id = ?4)",
  payout: 'INSERT INTO tracenet_payouts(id, handle, creator_tank, gross_usd, house_usd, creator_usd, warm, paid_at) SELECT ?1, ?2, ?3, ?4, ?5, ?6, COALESCE((SELECT last FROM sr_mine WHERE id = 1), 0), ?7 WHERE EXISTS (SELECT 1 FROM tracenet_access a WHERE a.id = ?1)',
  paid: "SELECT a.until, t.poured_usd - t.drunk_usd AS fuel, COALESCE(l.warm, 0) AS warm FROM tracenet_access a JOIN sr_tanks t ON t.name = a.tank LEFT JOIN sr_ledger l ON l.tank = a.tank AND l.why = 'sub:' || a.id WHERE a.id = ?1",
  held: 'SELECT MAX(a.until) AS until FROM tracenet_access a JOIN sr_tanks t ON t.name = a.tank WHERE t.key_sha256 = ?1 AND a.handle = ?2',
  payouts: 'SELECT COUNT(*) AS n, COALESCE(SUM(gross_usd), 0) AS gross, COALESCE(SUM(house_usd), 0) AS house, COALESCE(SUM(creator_usd), 0) AS net FROM tracenet_payouts WHERE handle = ?1',
  tankFuel: 'SELECT poured_usd - drunk_usd AS fuel, warm FROM sr_tanks WHERE name = ?1',
};
export const tankKeyOf = (req) => { const k = /^Bearer\s+(\S+)$/i.exec(req.headers.get('authorization') ?? '')?.[1] ?? req.headers.get('x-api-key'); return isTankKey(k) ? k : null; };
export const priceOf = async (env, handle) => { try { const r = env.DB ? await env.DB.prepare(SQL.price).bind(handle).first() : null; return r ? { usd: r.usd, days: SUBSCRIPTION_DAYS } : null; } catch { return null; } };
export const tankTerms = (price, handle) => (price ? { usd: price.usd, days: price.days, door: `/api/premint/creators/${handle}/subscribe`, header: 'authorization: Bearer <your tank key>', fill: DEPOSIT_PATH } : null);
export const tankAccessOf = async (env, req, handle, now) => { const k = tankKeyOf(req); if (!k || !env.DB) return null; try { const r = await env.DB.prepare(SQL.held).bind(await sha256Hex(k), handle).first(); return r?.until > now ? r.until : null; } catch { return null; } };
export async function tankDoors({ request, env, url, creator, handle, verb, clockMs, json, fail, walletOf, keyOf }) {
  const get = request.method === 'GET' && verb === 'payouts', post = request.method === 'POST' && (verb === 'price' || verb === 'subscribe');
  if (!get && !post) return null;
  if (!creator) fail('No such swarmtrace.', 404);
  const now = clockMs(), down = () => fail('Subscriptions are not set up yet.', 503);
  if (get || verb === 'price') {
    if (post && request.headers.get('origin') !== url.origin) fail('Use this website.', 403);
    const wallet = await walletOf(request, now); if (!wallet || wallet !== keyOf(creator)) fail("Sign in with this swarmtrace's wallet.", 401);
    if (get) {
      const tank = await tankOfFlask(env, wallet);
      try {
        const [p, t] = await Promise.all([env.DB.prepare(SQL.payouts).bind(handle).first(), env.DB.prepare(SQL.tankFuel).bind(tank).first()]);
        return json({ ok: true, handle, tank, subscriptions: Number(p?.n) || 0, gross_usd: cents(p?.gross || 0), house_usd: cents(p?.house || 0), creator_usd: cents(p?.net || 0), fuel_usd: cents(t?.fuel || 0), warm_mined: +(Number(t?.warm) || 0).toFixed(9) });
      } catch { down(); }
    }
    const input = await request.json().catch(() => ({})), usd = cents(Number(input.usd));
    if (!(usd >= PRICE_MIN_USD && usd <= PRICE_MAX_USD)) fail(`A price is $${PRICE_MIN_USD} to $${PRICE_MAX_USD} for ${SUBSCRIPTION_DAYS} days.`);
    try { await env.DB.prepare(SQL.setPrice).bind(handle, usd, wallet, now).run(); } catch { down(); }
    return json({ ok: true, handle, usd, days: SUBSCRIPTION_DAYS });
  }
  if (TOO_MANY(request, now)) fail('Too many asks: wait a minute.', 429);
  const key = tankKeyOf(request); if (!key) fail('Pay from your tank: its key as the bearer (authorization: Bearer sr_...).', 401);
  const price = await priceOf(env, handle); if (!price) fail('This swarmtrace names no price yet.', 409);
  const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join(''), hash = await sha256Hex(key);
  let fan = null; try { fan = await env.DB.prepare(SQL.tank).bind(hash).first(); } catch { down(); }
  if (!fan) fail('No tank holds this key.', 401);
  const cw = keyOf(creator), creatorTank = cw ? await tankOfFlask(env, cw) : null;
  if (creatorTank && fan.name === creatorTank) fail('A creator cannot subscribe to its own swarmtrace.', 400);
  const split = tankSplit(price.usd), warm = warmMined(price.usd, now, instantMs(env.SPACE_ROUTER_OPENED_AT)), cap = capOf(env.SPACE_ROUTER_MINE_WARM);
  let row = null;
  try {
    await env.DB.batch([
      env.DB.prepare(SQL.open).bind(id, hash, handle, price.usd, now, SUBSCRIPTION_DAYS * DAY_MS, now - HOLD_MS, fan.name),
      env.DB.prepare(SQL.mine).bind(fan.name, warm, cap, id), env.DB.prepare(SQL.burn).bind(now, fan.name, price.usd, id), env.DB.prepare(SQL.pay).bind(id, hash, price.usd),
      ...(creatorTank && split.creator > 0 ? [env.DB.prepare(SQL.creditTank).bind(creatorTank, unkeyedOf(creatorTank), MARKUP_BPS, split.creator, now, id), env.DB.prepare(SQL.creditLedger).bind(now, creatorTank, split.creator, id)] : []),
      env.DB.prepare(SQL.payout).bind(id, handle, creatorTank ?? '', split.gross, split.house, split.creator, now),
    ]);
    row = await env.DB.prepare(SQL.paid).bind(id).first();
  } catch { down(); }
  if (!row) return json({ error: `Your tank holds less than $${price.usd}: fill it.`, usd: price.usd, days: price.days, fill: DEPOSIT_PATH }, 402);
  return json({ ok: true, handle, usd: price.usd, house_usd: split.house, creator_usd: split.creator, warm: +Number(row.warm || 0).toFixed(9), days: price.days, until: new Date(row.until).toISOString(), fuel: cents(row.fuel) }, 201);
}
