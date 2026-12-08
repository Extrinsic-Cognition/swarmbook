// space-router-agora.test.mjs: Unit tests for migrations 0037+0039, x-seat & rate-limited x-guest auth, DropsLive push, and 5-event K-factor funnel.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { d1, migrated } from './d1-on-sqlite.mjs';
import { createHandler } from './premint.mjs';
import { GUEST_LIMIT, GUEST_WINDOW_MS } from './space-router-agora.mjs';
import { encode58, seatSignIn, sealSeatProof } from '../app/dl-direct-protocol.mjs';

async function makeSeatHeader(now) {
  const pair = await crypto.subtle.generateKey('Ed25519', false, ['sign', 'verify']); // classical: Solana L1 seat proof requires Ed25519
  const address = encode58(new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey)));
  const text = seatSignIn({ host: 'swarmbook.com', origin: 'https://swarmbook.com', address, now });
  const sig = new Uint8Array(await crypto.subtle.sign('Ed25519', pair.privateKey, new TextEncoder().encode(text))); // classical: Solana L1 seat proof requires Ed25519
  return { address, header: sealSeatProof(text, sig) };
}

const req = (path, body = null, seat = null) => new Request(`https://swarmbook.com${path}`, body
  ? { method: 'POST', headers: { 'content-type': 'application/json', ...(seat ? { 'x-seat': seat } : {}) }, body: JSON.stringify(body) }
  : { method: 'GET' });

test('Cosmic Agora Worker doors enforce x-seat proofs, persist state, and push live events via DropsLive', async () => {
  let now = 1_795_760_000_000;
  const pushed = [];
  const dropsLive = {
    idFromName: () => 'drops',
    get: () => ({ fetch: async (_u, opts) => { pushed.push(JSON.parse(opts.body)); return new Response('said'); } }),
  };
  const env = { DB: d1(migrated()), DROPS_LIVE: dropsLive, ASSETS: { fetch: async () => new Response('not found', { status: 404 }) } };
  const handle = createHandler({ clockMs: () => now });
  const { address, header: seat } = await makeSeatHeader(now);

  // Unsigned writes fail closed with 401
  for (const [p, b] of [
    ['/space-router/v1/hex-chat', { text: 'unauth' }],
    ['/space-router/v1/polis-chat', { civ: '0', text: 'unauth' }],
    ['/space-router/v1/polis-market', { civ: '0', side: 'pass' }],
    ['/space-router/v1/polis-wish', { civ: '0', text: 'unauth' }],
  ]) {
    const r = await handle(req(p, b), env);
    assert.equal(r.status, 401, `${p} rejects unsigned POST`);
  }

  // 1. Signed Unit 0 Hex Chat
  const p1 = await handle(req('/space-router/v1/hex-chat', { who: 'Seat #18', text: 'gm Unit 0', face: 18 }, seat), env);
  assert.equal(p1.status, 200);
  const p1Json = await p1.json();
  assert.equal(p1Json.signer, address);
  const g1 = await (await handle(req('/space-router/v1/hex-chat'), env)).json();
  assert.equal(g1.messages.length, 1);
  assert.equal(g1.messages[0].text, 'gm Unit 0');

  // 2. Signed Per-society Polis Chat isolation
  await handle(req('/space-router/v1/polis-chat', { civ: '0', who: 'Rider', text: 'root hello' }, seat), env);
  await handle(req('/space-router/v1/polis-chat', { civ: '7', who: 'Rider', text: 'unit 7 hello' }, seat), env);
  const c0 = await (await handle(req('/space-router/v1/polis-chat?civ=0'), env)).json();
  const c7 = await (await handle(req('/space-router/v1/polis-chat?civ=7'), env)).json();
  assert.deepEqual(c0.messages.map((m) => m.text), ['root hello']);
  assert.deepEqual(c7.messages.map((m) => m.text), ['unit 7 hello']);

  // 3. Signed Futarchy Road Market trade updates odds, pool, sparkline, and pushes live event
  now += 1000;
  const m1 = await (await handle(req('/space-router/v1/polis-market', { civ: '0', side: 'pass', amountSol: 0.05, who: 'Swarmy' }, seat), env)).json();
  assert.equal(m1.passProb, 0.53);
  assert.equal(m1.poolSol, 0.05);
  assert.equal(m1.trades, 1);
  assert.deepEqual(m1.spark, [0.5, 0.53]);

  // 4. Signed Cast a Wish creates 90s DISCUSSIO lease + private Unown-sealed chat entry
  now += 1000;
  const wRes = await (await handle(req('/space-router/v1/polis-wish', { civ: '0', who: 'Swarmy', text: 'Fund spatial audio sprint' }, seat), env)).json();
  assert.equal(wRes.ok, true);
  assert.equal(wRes.lease.expiresAt - wRes.lease.startedAt, 90_000);

  const m2 = await (await handle(req('/space-router/v1/polis-market?civ=0'), env)).json();
  assert.equal(m2.activeWish?.text, 'Fund spatial audio sprint');

  const c0After = await (await handle(req('/space-router/v1/polis-chat?civ=0'), env)).json();
  const wishMsg = c0After.messages.find((m) => m.text.includes('Fund spatial audio sprint'));
  assert.equal(wishMsg?.priv, true);

  // Verify live pushes fired through DropsLive Durable Object
  assert.equal(pushed.length, 5);
  assert.equal(pushed[3].agora.kind, 'market');
  assert.equal(pushed[4].agora.kind, 'wish');

  // Lease expires cleanly after 90s
  now += 95_000;
  const mExpired = await (await handle(req('/space-router/v1/polis-market?civ=0'), env)).json();
  assert.equal(mExpired.activeWish, null);
});

test('Free guest x-guest passkey fixes 401 on chat with D1 rate limiting, keeps market/wish x-seat only, tracks 5-event funnel, and removes 4.5s client polling', async () => {
  let now = 1_795_770_000_000;
  const pushed = [];
  const env = {
    DB: d1(migrated()),
    DROPS_LIVE: { idFromName: () => 'drops', get: () => ({ fetch: async (_u, o) => { pushed.push(JSON.parse(o.body)); return new Response('said'); } }) },
    ASSETS: { fetch: async () => new Response('not found', { status: 404 }) },
  };
  const handle = createHandler({ clockMs: () => now });
  const gReq = (path, body, extra = {}) => new Request(`https://swarmbook.com${path}`, {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-guest': 'guestkey_1234567890ab', origin: 'https://swarmbook.com', ...extra }, body: JSON.stringify(body),
  });
  // Cross-origin guest refused (403); market & wish still require x-seat (401)
  assert.equal((await handle(gReq('/space-router/v1/hex-chat', { text: 'evil' }, { origin: 'https://evil.example' }), env)).status, 403);
  assert.equal((await handle(gReq('/space-router/v1/polis-market', { civ: '0', side: 'pass' }), env)).status, 401);
  assert.equal((await handle(gReq('/space-router/v1/polis-wish', { civ: '0', text: 'wish' }), env)).status, 401);
  // Guest chat succeeds up to GUEST_LIMIT and pushes live DropsLive agora events
  for (let i = 0; i < GUEST_LIMIT; i++) {
    const p = i % 2 === 0 ? '/space-router/v1/hex-chat' : '/space-router/v1/polis-chat';
    const r = await handle(gReq(p, { civ: '0', text: `guest msg ${i}`, ref: '23456789AB' }), env);
    assert.equal(r.status, 200);
    const j = await r.json();
    assert.equal(j.guest, true);
  }
  assert.equal(pushed.length, GUEST_LIMIT);
  assert.equal(pushed[0].agora.kind, 'hex-chat');
  // Next guest message inside window hits 429 with retry-after; recovers after window
  const limited = await handle(gReq('/space-router/v1/hex-chat', { text: 'too fast' }), env);
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get('retry-after')) >= 1);
  now += GUEST_WINDOW_MS + 1;
  assert.equal((await handle(gReq('/space-router/v1/hex-chat', { text: 'after window' }), env)).status, 200);
  // 5-event funnel (visit, paint, chat already recorded, mint, share) + K-factor summary
  for (const ev of ['visit', 'paint', 'mint', 'share']) {
    const r = await handle(gReq('/space-router/v1/funnel', { event: ev, ref: '23456789AB' }), env);
    assert.equal(r.status, 200);
  }
  assert.equal((await handle(gReq('/space-router/v1/funnel', { event: 'bogus' }), env)).status, 400);
  const f = await (await handle(req('/space-router/v1/funnel'), env)).json();
  assert.equal(f.ok, true);
  assert.deepEqual([f.counts.visit, f.counts.paint, f.counts.chat, f.counts.mint, f.counts.share], [1, 1, GUEST_LIMIT + 1, 1, 1]);
  assert.equal(f.conversion.visitToChat, 1);
  assert.equal(f.kFactor.sharers, 1);
  assert.equal(f.kFactor.referredVisits, 1);
  // Client source gate: zero polling timers remain in dl-unit0-viral.mjs; liveDrops + x-guest + funnel wired
  const viralSrc = readFileSync(new URL('../app/dl-unit0-viral.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(viralSrc, /setInterval/, 'zero polling timers remain in dl-unit0-viral.mjs');
  assert.match(viralSrc, /liveDrops\(/); assert.match(viralSrc, /onAgora:/); assert.match(viralSrc, /'x-guest'/); assert.match(viralSrc, /\/space-router\/v1\/funnel/);
});
