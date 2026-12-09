import { PAYEE, GENESIS, TIERS, TERMS, tankOf, buyerAddress, quoteLamports, orderMemo, validateSignedPayment, validateFinalizedPayment, base64, encode58, decode58, paymentMessage } from '../app/dl-direct-protocol.mjs';
import { goldDoors, goldOrder } from './gold.mjs';
import { bronzeDoors } from './bronze.mjs';   // BRONZE IS A SUBSCRIPTION: the card road (Stripe), app/swarmtrace-bronze.mjs
import { creatorDoors, creatorOf, payeeOf, frontDoor } from './creators.mjs';   // SWARMTRACE IS FOR EVERY CREATOR: the payee per creator, registers in D1, drops in R2
import { connectDoors } from './connect.mjs';   // a creator's optional card road (Stripe Connect, destination charges, the tank's 30 %)
import { FIRST_SWARMTRACE } from '../app/swarmtrace-register.mjs';   // THE GOLD MONTH IS A SEALED BID (app/dl-gold-bid.mjs): its three doors and a winner's lamports
import { twitterName, validateAvatarURL } from '../app/dl-holder-profiles.js';
import { createVault, seatOf, paidRow } from './swarmtrace-vault.mjs';
import { MEDIA, MEDIA_BYTES, mediaFromR2 } from './ranges.mjs';   // THE FILMS FROM R2: a film's range cut by R2 itself (206), the skip to the mint seeks; THE FILM BY ITS BYTES: asked by the bytes the build names
import { CHAIRS, CHAIR_RANK, CHAIR_SHOWS, RANKS, rankDonors } from '../app/mint-chairs.mjs';
import { LAUNCH_DAY, MINT_CLOSES, mintState } from '../app/dl-paywall.js';   // AFTER THE MINT: / opens on the page after the $WARM window once it has closed
import { REFERRAL_SCHEMA } from '../../room/society-referrals.mjs';
import { TICKET_SCHEMA, REFERRAL_LENGTH, CLAIM_LENGTH, normalizeCode, randomCode, shareURL, claimURL, sha256Hex } from '../app/dl-society-codes.mjs';
import { INSTALL_PATH, INSTALL_EVENTS, VIA, isVisitId, ATHENA_STATES } from '../app/harmony-link.mjs';   // THE LINK: the page's and Harmony's one contract
import { spaceRouterDoor, APP_PATH, AASA_PATH, ASSETLINKS_PATH } from './space-router.mjs';   // THE WISH IS IN THE APP: /wish and the apps' link files are the router's too
import { depositDoor, DEPOSIT_PATH, DROPS_PATH } from './space-router-deposit.mjs';   // PAY A TANK: a buyer's USDC deposit, read on chain, fills their own tank (migration 0015)
import { portraitDoor, PORTRAIT_PATH } from './space-router-portrait.mjs';   // HER PORTRAIT'S PASS, AND EVERYONE'S FACES: a face is its deposit's, by its signature in the house's list (migration 0021)
import { grantDoor, GRANT_PATH, PERSON_PATH } from './space-router-grant.mjs';   // A FLASK LETS ITS HARMONY SPEND: a flask's own key lets a key made elsewhere spend from its tank, capped a day (migration 0024)
import { xDoor, X_PATH, X_BACK } from './space-router-x.mjs';   // X HOLDS THE FLASK: an X sign-in holds a flask, and Harmony's X sign-in lets its key spend it (migration 0025)
import { cardDoor, CARD_PATH } from './space-router-card.mjs'; import { seatDoor, lawOf, SEAT_PATH } from './space-router-seat.mjs';   // THE EGG IS THE TICKET: her egg paid by card on Stripe's own checkout, poured as a deposit is; THE DOOR SIGNS THE SEAT: a finished Lyssajudron's permit to mint its seat of root 0's floor (migration 0027)
import { liveDoor, sayAgora, LIVE_PATH } from './drops-live.mjs'; export { DropsLive } from './drops-live.mjs';
import { linkDoor, LINK_PATH } from './space-router-link.mjs';   // A STAKE PAYS ITS TANK: a staker links a stake to their own tank, signed with its withdraw authority (migration 0014)   // SPACE ROUTER'S PUBLIC DOOR: a stranger's agent spends its tank through MiniRouter and mines $WARM (migration 0011)
import { agoraDoor, AGORA_PATHS } from './space-router-agora.mjs';   // THE COSMIC AGORA: Unit 0 hex-chat, per-society salon chat, Futarchy Road market, and Cast-a-Wish DISCUSSIO leases (migration 0037)
import { rideInviteDoor, RIDE_INVITE_PATH, RIDE_INVITE_CLAIM_PATH, RIDE_SHORT_PREFIX } from './ride-invite.mjs';   // 3/12 -> 12/12 web invite attribution & dynamic /r/<code> X/TG OG card
const json = (data, status = 200) => Response.json(data, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
const fail = (message, status = 400) => { throw Object.assign(new Error(message), { status }); };
const now = () => Math.floor(Date.now() / 1000);
// THE REDEEM DOOR (THE SOCIETY, below): Harmony's, from her Mac, with no browser origin
const REDEEM_PATH = '/api/premint/claims/redeem';
// THE INSTALL DOOR (THE INSTALL, below; migration 0004; INSTALL_PATH, app/harmony-link.mjs): Harmony's too, from the Mac its download opened on, with no browser origin
const publicInstall = (r) => ({ visit: r.visit, installed: true, saved: r.saved_at != null, athena: r.athena, via: r.via, installedAt: r.installed_at, savedAt: r.saved_at });
function publicOrder(r) { return { id: r.id, tier: r.tier, buyer: r.buyer, recipient: r.recipient, creator: r.creator ?? FIRST_SWARMTRACE, lamports: r.lamports, solUsd: r.sol_usd,
  createdAt: r.created_at, expiresAt: r.expires_at, blockhash: r.blockhash, lastValidBlockHeight: r.last_valid_block_height,
  termsVersion: r.terms_version, memo: orderMemo(r), signature: r.signature, status: r.status, paidSlot: r.paid_slot, referred: Boolean(r.referred_by) }; }
export function createHandler({ fetcher = fetch, clock = now, clockMs = () => Date.now(), chairs = {}, closes = MINT_CLOSES, seatWasm = null } = {}) {   // seatWasm: THE FLASK TAKES ITS SEAT's law, handed in by main.mjs (the Worker's entry) and by node's tests
  // THE TWELVE CHAIRS (app/mint-chairs.mjs): his rule, what a chair shows and his launch day, as the house holds them (a test hands its own)
  const law = { rule: CHAIR_RANK, shows: CHAIR_SHOWS, launch: LAUNCH_DAY, ...chairs };
  // THE VAULT (swarmtrace-vault.mjs): a swarmtrace's drops, each to a paid receipt for 7 days from its publish time, to the millisecond (this file's clock is seconds).
  const vault = createVault({ clock: clockMs, fetcher });   // its subscriptions are read from the chain through this handler's own fetcher
  // TWO NODES (Oct 17 2026): solana-rpc.publicnode.com dropped one availability read in six that night (a 503 here, while it answered the
  // Mac), and a buyer whose quote meets a dropped read is lost. A node that does not answer (a network error or a non-2xx) hands the same
  // request to the next; a node's JSON answer, error or not, stands. sendTransaction carries signed bytes: sent twice, it is one transaction.
  const nodes = env => [...new Set([env.SOLANA_RPC, env.SOLANA_RPC_2, 'https://api.mainnet-beta.solana.com', 'https://solana-rpc.publicnode.com'].filter(Boolean))].slice(0, 2);
  async function rpc(env, method, params = []) {
    let response = null;
    for (const node of nodes(env)) {
      try { response = await fetcher(node, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }), signal: AbortSignal.timeout(12000) }); }
      catch { response = null; }
      if (response?.ok) break;
    }
    if (!response?.ok) fail('Solana is temporarily unavailable. Your receipt remains recoverable.', 503);
    const body = await response.json(); if (body.error || body.result === undefined) fail('Solana could not complete this request. Check payment status before trying again.', 503); return body.result;
  }
  async function mainnet(env) { if (await rpc(env, 'getGenesisHash') !== GENESIS) fail('Payment network mismatch', 503); }
  async function price() {
    const response = await fetcher('https://api.coinbase.com/v2/prices/SOL-USD/spot', { signal: AbortSignal.timeout(8000), cache: 'no-store' });
    if (!response.ok) fail('A live SOL price is unavailable. Please try again.', 503);
    const { data } = await response.json(); if (data?.base !== 'SOL' || data?.currency !== 'USD') fail('Invalid price source', 503); quoteLamports(10, data.amount); return data.amount;
  }
  async function get(db, id) { return db.prepare('SELECT * FROM premint_orders WHERE id = ?').bind(id).first(); }
  // gate ("cannot progress unless they installed the harmony app") is out; the install door below still records her opening and her save.
  // THE SOCIETY (Oct 16 2026; app/dl-society-codes.mjs, migration 0003): a paid order's ticket row (premint_tickets: its referral code, the hash of
  // its live claim code, the hash of Harmony's token, her wallet once bound), made on the first ask; the referrals its code brought; the ticket as
  // the buyer (x-seat) or Harmony (x-ticket) reads it. No code and no token is kept in clear.
  const ticketRow = (db, id) => db.prepare('SELECT * FROM premint_tickets WHERE order_id = ?').bind(id).first();
  async function ticketOf(env, row) {
    let t = await ticketRow(env.DB, row.id);
    for (let tries = 0; !t && tries < 8; tries++) {   // a code already another seat's: IGNORE, and the next try draws another
      await env.DB.prepare('INSERT OR IGNORE INTO premint_tickets(order_id,code,made_at) VALUES(?,?,?)').bind(row.id, randomCode(REFERRAL_LENGTH), clock()).run();
      t = await ticketRow(env.DB, row.id);
    }
    if (!t) fail('The seat\'s code could not be made. Try again.', 503);
    return t;
  }
  // society.referrals/1 (room/society-referrals.mjs): the orders this seat's code brought that were paid, each a row the card does not count
  // until an issued seat stands behind it (state paid: the issuer is null today; a confirmed row needs the on-chain receipt, the issuer's word)
  async function referralsOf(env, t, row) {
    const { results } = await env.DB.prepare("SELECT buyer,tier,paid_at FROM premint_orders WHERE referred_by=? AND status='paid' ORDER BY paid_at ASC LIMIT 10000").bind(t.order_id).all();
    return { schema: REFERRAL_SCHEMA, state: 'ready', code: t.code, shareURL: shareURL(t.code), referrer: t.holder || row.buyer,
      receipts: results.map(r => ({ state: 'paid', originalBuyer: r.buyer, tier: r.tier, paidAt: r.paid_at })) };
  }
  async function publicTicket(env, row, t) {
    return { schema: TICKET_SCHEMA, orderId: row.id, tier: row.tier, buyer: row.buyer, holder: t.holder, paymentSignature: row.signature, paidSlot: row.paid_slot, paidAt: row.paid_at,
      termsVersion: row.terms_version, claimed: Boolean(t.holder), claimedAt: t.claimed_at, code: t.code, shareURL: shareURL(t.code), referrals: await referralsOf(env, t, row) };
  }
  async function verify(env, row) {
    if (row.status !== 'submitted') return row;
    await mainnet(env);
    const read = () => rpc(env, 'getTransaction', [row.signature, { encoding: 'base64', commitment: 'finalized', maxSupportedTransactionVersion: 0 }]);
    let tx = await read();
    if (!tx) {
      const height = await rpc(env, 'getBlockHeight', [{ commitment: 'finalized' }]);
      // Only the original, already signed bytes can be rebroadcast. A Solana
      // signature identifies one transaction: retries cannot create a second debit.
      // A null history result is never proof of non-payment, even after expiry.
      if (height <= row.last_valid_block_height) {
        const wire = base64(Uint8Array.from([1, ...decode58(row.signature, 64), ...paymentMessage(row)]));
        try { await rpc(env, 'sendTransaction', [wire, { encoding: 'base64', skipPreflight: false, preflightCommitment: 'confirmed', maxRetries: 3 }]); } catch { /* Preserve unknown outcome. */ }
      }
      return row;
    }
    if (tx.meta?.err) { await env.DB.prepare("UPDATE premint_orders SET status='failed' WHERE id=? AND status='submitted'").bind(row.id).run(); return get(env.DB, row.id); }
    const slot = await validateFinalizedPayment(row, tx);
    await env.DB.prepare("UPDATE premint_orders SET status='paid', paid_slot=?, paid_at=? WHERE id=? AND status='submitted'").bind(slot, clock(), row.id).run();
    await sayAgora(env, 'unit0', { kind: 'seat-paid', tier: row.tier, creator: row.creator ?? FIRST_SWARMTRACE, buyer: row.buyer, slot });
    return get(env.DB, row.id);
  }
  let mediaNames = null;
  const namesOf = (env, url) => (mediaNames ??= Promise.resolve().then(() => env.ASSETS.fetch(new Request(new URL(MEDIA_BYTES, url))))
    .then((r) => (r.ok ? r.json() : {})).catch(() => { mediaNames = null; return {}; }));
  // THE FILMS KEEP THE SITE'S HEADERS (ranges.mjs): the headers the site gives a film (the assets' answer to a HEAD: its cache, the _headers lines),
  // read once per film by this isolate and asked only for a film R2 holds; a read that fails is read again next time
  const siteHeaders = new Map();
  const siteOf = (env, url) => () => {
    if (!siteHeaders.has(url.pathname)) siteHeaders.set(url.pathname, Promise.resolve()
      .then(() => env.ASSETS.fetch(new Request(new URL(url.pathname, url), { method: 'HEAD' })))
      .then((r) => (r.ok ? [...r.headers] : null)).catch(() => null)
      .then((given) => { if (!given) siteHeaders.delete(url.pathname); return given; }));
    return siteHeaders.get(url.pathname);
  };
  const spaceRouter = spaceRouterDoor({ fetcher, clockMs, solUsd: price, vault, paid: (env) => deposit.onMine(env) }), link = linkDoor({ fetcher, clockMs }), grant = grantDoor({ clockMs }), xd = xDoor({ fetcher, clockMs }), card = cardDoor({ fetcher, clockMs }), deposit = depositDoor({ fetcher, clockMs, law: seatWasm && lawOf(seatWasm) }), portrait = portraitDoor({ fetcher, clockMs }), seat = seatDoor({ fetcher, clockMs, seatWasm }), agora = agoraDoor({ clockMs }), rideInvite = rideInviteDoor({ clock });   // vault: THE NAMED WALK reads a card by its gate
  return async function handle(request, env, ctx) {
    const url = new URL(request.url), path = url.pathname;
    if (path.startsWith('/vault/')) return vault(request, env);
    if (path === RIDE_INVITE_PATH || path === RIDE_INVITE_CLAIM_PATH || path.startsWith(RIDE_SHORT_PREFIX)) {
      const inv = await rideInvite(request, env, url);
      if (inv) return inv;
    }
    if (AGORA_PATHS.has(path)) return agora(request, env, url);
    if (path === LINK_PATH) return link(request, env, url);
    if (path === GRANT_PATH || path === PERSON_PATH) return grant(request, env, url);
    if (path === X_PATH || path === X_BACK) return xd(request, env, url); if (path === CARD_PATH) return card(request, env, url); if (path === SEAT_PATH) return seat(request, env, url);
    if (path === DEPOSIT_PATH || path === DROPS_PATH) return deposit(request, env);
    if (path === LIVE_PATH) return liveDoor(request, env);
    if (path === PORTRAIT_PATH || path.startsWith(`${PORTRAIT_PATH}/`)) return portrait(request, env);
    if (path === APP_PATH || path === AASA_PATH || path === ASSETLINKS_PATH) return spaceRouter(request, env, url);   // THE WISH IS IN THE APP: the app's door on the web (DysonLight's link, a browser on to the store)
    if (path.startsWith('/space-router/')) return (await spaceRouter(request, env, url).then((r) => ((Number(r?.headers.get('x-space-router-warm')) > 0 || Number(r?.headers.get('x-space-router-warm-spent')) > 0) && ctx?.waitUntil?.(deposit.crank(env).catch(() => 0)), r))) || new Response(JSON.stringify({ error: { message: 'No such Space Router door.', type: 'invalid_request_error', code: null } }), { status: 404, headers: { 'content-type': 'application/json; charset=utf-8' } });
    // lane/theres-no-time): /api/song/ is no door of the Worker's now and no longer reaches it first (wrangler.optimism-fit.jsonc); song.mjs left with it
    // THE WISH IS IN THE APP, the web's births gone (lane/one-phone-one-birth): /api/her/ (worker/her.mjs, a friend's birth told by a browser and the sharer's
    // count) was read by nothing once the friends who count were born in DysonLight; it no longer reaches the Worker (wrangler.optimism-fit.jsonc). Its table stays.
    // THE FRONT DOORS WITH A QUERY (Oct 16 2026): / carries a friend's ?ref=<code> (and Harmony's ?from=harmony), /referral?code= is the share
    // link's other form (society-referrals.mjs), /claim#<code> is the QR's. wrangler.optimism-fit.jsonc run_worker_first names the three, so the
    // query reaches the page whole (the assets' _redirects line for / is the fallback; whether it keeps a query is the platform's). The fragment is
    // the browser's: a 302 whose location has none keeps it.
    // / and /referral open on the page after the window (app/after-the-mint.html), the friend's code carried as before; until then on the mint page.
    if ((request.method === 'GET' || request.method === 'HEAD') && (path === '/' || path === '/referral' || path === '/claim')) {
      const seen = path === '/' && !url.search && /(?:^|;\s*)am-intro=1(?:;|$)/.test(request.headers.get('cookie') || ''), front = seen ? '/app/swarmtrace.html' : mintState(clockMs(), LAUNCH_DAY, closes).phase === 'closed' ? '/app/after-the-mint.html' : '/app/warm.html';
      const to = new URL(path === '/claim' ? '/app/claim.html' : front, url);
      if (path === '/referral') { const code = normalizeCode(url.searchParams.get('code'), REFERRAL_LENGTH); if (code) to.searchParams.set('ref', code); }
      else to.search = url.search;
      return new Response(null, { status: 302, headers: { location: to.href, 'cache-control': 'no-store' } });
    }
    if (!path.startsWith('/api/premint/')) {
      // THE FILMS FROM R2 (ranges.mjs): a film or song the bucket holds by the bytes the build names, its range cut by R2; what it does not hold
      // (a re-cut film before its put among them), the assets' whole answer below
      if (MEDIA.test(path)) { const media = await namesOf(env, url).then((names) => mediaFromR2(request, env.VAULT, path, names, siteOf(env, url))).catch(() => null); if (media) return media; }
      // SWARMTRACE IS FOR EVERY CREATOR (worker/creators.mjs): /<handle> of a creator row is the swarmtrace page (the asset registers have the build's redirects)
      if (request.method === 'GET' || request.method === 'HEAD') { const front = await frontDoor(env, url).catch(() => null); if (front) return front; }
      return env.ASSETS.fetch(request);
    }
    try {
      if (path === '/api/premint/swarm-votes') {
        const SWARMGOV_ID = 'AJdsmjxQjHnBxDEdRxwEk2UMRW7bgNmvEMUwMziRTyab', pRpcs = [env.SWARMGOV_RPC, 'https://api.devnet.solana.com', 'https://solana-devnet-rpc.publicnode.com'].filter(Boolean), b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), hx = (u) => [...u].map((b) => b.toString(16).padStart(2, '0')).join(''), unhx = (s) => Uint8Array.from({ length: s.length / 2 }, (_, i) => parseInt(s.slice(i * 2, i * 2 + 2), 16)), rd64 = (d, o) => Number(new DataView(d.buffer, d.byteOffset).getBigUint64(o, true)), rd32 = (d, o) => new DataView(d.buffer, d.byteOffset).getUint32(o, true), ask = async (method, params = []) => { for (const u of pRpcs) { try { const r = await fetcher(u, { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': 'Swarmbook/1.0' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }), signal: AbortSignal.timeout(8000) }); if (r.ok) { const j = await r.json(); if (j.result !== undefined) return j.result; } } catch {} } return undefined; };
        if (request.method === 'POST') { try { const p = await request.json(), enc = new TextEncoder(), cat = (...ps) => { const o = new Uint8Array(ps.reduce((a, x) => a + x.length, 0)); let k = 0; for (const x of ps) { o.set(x, k); k += x.length; } return o; }, h256 = async (...ps) => new Uint8Array(await crypto.subtle.digest('SHA-256', cat(...ps))); if (p.action === 'send_tx' && typeof p.tx_b64 === 'string') { const sig = await ask('sendTransaction', [p.tx_b64, { encoding: 'base64', skipPreflight: false }]); return sig ? json({ ok: true, signature: sig, rpc: pRpcs[0] }) : fail('Devnet rejected transaction.', 400); } const unit = BigInt(p.unit || 0), ule = new Uint8Array(8); new DataView(ule.buffer).setBigUint64(0, unit, true); const holder = unhx(p.holder_hex || ''), prop = unhx(p.proposal_hash || ''), sig = unhx(p.wots_sig_hex || ''), pathB = unhx(p.auth_path_hex || ''), rootIn = unhx(p.pq_root || ''), h = Number(p.height || 0), leafIdx = Number(p.pq_leaf || 0), ch = Number(p.choice ?? 1); if (holder.length !== 32 || prop.length !== 32 || sig.length !== 720 || h < 1 || h > 6 || pathB.length !== h * 16 || rootIn.length !== 32) fail('Malformed PQ WOTS+-128 packet.', 400); const mh = await h256(enc.encode('swarmgov:vote:v1'), prop, ule, Uint8Array.of(ch)), digs = []; let csum = 0; for (let i = 0; i < 43; i++) { const b = i * 6, bi = b >> 3, bo = b & 7, v = (((mh[bi] || 0) >> bo) | (bo > 2 && bi + 1 < 32 ? (mh[bi + 1] << (8 - bo)) : 0)) & 63; digs.push(v); csum += 63 - v; } digs.push((csum >> 6) & 63, csum & 63); const leafLe = Uint8Array.of(leafIdx & 255, (leafIdx >> 8) & 255), pkBuf = new Uint8Array(720), cDom = enc.encode('swarmgov:wots64:chain:v1'), nDom = enc.encode('swarmgov:wots64:node:v1'); for (let c = 0; c < 45; c++) { let cur = sig.slice(c * 16, (c + 1) * 16); for (let st = digs[c]; st < 63; st++) cur = (await h256(cDom, ule, holder, leafLe, Uint8Array.of(c, st), cur)).slice(0, 16); pkBuf.set(cur, c * 16); } let node = (await h256(enc.encode('swarmgov:wots64:pk:v1'), ule, holder, leafLe, pkBuf)).slice(0, 16); for (let lvl = 0, pos = leafIdx; lvl < h; lvl++, pos >>= 1) { const sib = pathB.slice(lvl * 16, (lvl + 1) * 16); node = (await h256(nDom, pos & 1 ? sib : node, pos & 1 ? node : sib)).slice(0, 16); } const gotRoot = await h256(enc.encode('swarmgov:wots64:root:v1'), ule, holder, Uint8Array.of(h), node), ok = gotRoot.every((b, i) => b === rootIn[i]), ixData = cat(Uint8Array.of(59), prop, ule, Uint8Array.of(ch), leafLe, sig, pathB); return ok ? json({ ok: true, verified: true, pq_root: hx(gotRoot), height: h, leaf: leafIdx, ix_tag: 59, ix_bytes: ixData.length, ix_data_b64: btoa(String.fromCharCode(...ixData)) }) : fail('PQ WOTS+-128 root mismatch.', 400); } catch (e) { return fail(e?.message || 'PQ verify failed.', 400); } }
        const cache = globalThis.caches?.default, cacheKey = new Request(url.toString(), { method: 'GET' }); if (cache) { const hit = await cache.match(cacheKey); if (hit) return hit; }
        try {
          const slotRaw = await ask('getSlot'), accs = await ask('getProgramAccounts', [SWARMGOV_ID, { encoding: 'base64' }]), bhRaw = await ask('getLatestBlockhash');
          const slot = Number(slotRaw || 0), blockhash = bhRaw?.value?.blockhash || null, props = new Map(), regs = new Map(), lineages = {}, releaseLineages = {}, rawSess = [], dec = new TextDecoder(), states = ['VOTING', 'RATUM', 'IRRITUM', 'DEADLOCK', 'EXPIRED'], classes = ['CODEX', 'SIGNAL', 'TREASURY', 'SEAT', 'ACT'];
          for (const a of Array.isArray(accs) ? accs : []) { const d = b64(a.account.data[0]); if (d[1] !== 8) continue; if (d[0] === 30 && d.length === 83) { const u = rd64(d, 2); lineages[String(u)] = { unit: u, height: rd64(d, 10), last_ratum_hash: hx(d.slice(18, 50)), last_book_root: hx(d.slice(50, 82)) }; } else if (d[0] === 31 && d.length === 91) { const u = rd64(d, 2); releaseLineages[String(u)] = { unit: u, height: rd64(d, 10), last_ratum_hash: hx(d.slice(18, 50)), last_commit: hx(d.slice(50, 70)), last_opened: rd64(d, 70) }; } else if (d[0] === 8 && d.length >= 256) { const cls = d[34] & 0x7f, plen = Math.min(d[254] | (d[255] << 8), 768), pl = d.slice(256, 256 + plen), isSc = cls === 1 && pl[1] === 0x53 && pl.length >= 58; props.set(hx(d.slice(2, 34)), { kind: isSc ? 'SWARMCLOCK CHECKPOINT' : cls === 1 && pl[1] === 0x52 ? 'RELEASE SEAL' : (classes[cls] || 'PROPOSAL'), executed: d[123] !== 0, ...(isSc ? { poh_count: rd64(pl, 10), book_entries: rd64(pl, 18), book_merkle_root: hx(pl.slice(26, 58)), prev_ratum_hash: pl.length >= 90 ? hx(pl.slice(58, 90)) : null } : {}) }); } else if (d[0] === 5 && d.length >= 468) { const u = rd64(d, 2), nm = dec.decode(d.slice(275, 275 + Math.min(d[274], 64))).trim(); let ch = 0; for (let k = 0; k < 12 && 468 + k * 49 + 32 < d.length; k++) if (d[468 + k * 49 + 32] !== 0) ch++; regs.set(u, { name: nm || `Swarm #${u}`, mode: ch <= 3 ? 'PQ WOTS+' : 'PQ STARK' }); } else if (d[0] === 9 && d.length >= 117) rawSess.push(d); }
          const sessions = rawSess.map((d) => { const ph = hx(d.slice(2, 34)), u = rd64(d, 34), dl = rd64(d, 42), p = props.get(ph), rg = regs.get(u), st = d[79]; return { proposal_hash: ph, unit: u, swarm_name: rg?.name || `Swarm #${u}`, kind: p?.kind || 'PROPOSAL', signature_mode: rg?.mode || 'PQ WOTS+', state: states[st] || 'UNKNOWN', open: st === 0, deadline_slot: dl, slots_left: dl > slot ? dl - slot : 0, chairs_pro: d[74], chairs_contra: d[75], chairs_abstain: d[76], floor_pro: rd64(d, 50), floor_contra: rd64(d, 58), floor_abstain: rd64(d, 66), votes_cast: rd32(d, 105), executed: Boolean(p?.executed), ...(p?.book_merkle_root ? { poh_count: p.poh_count, book_entries: p.book_entries, book_merkle_root: p.book_merkle_root, prev_ratum_hash: p.prev_ratum_hash } : {}) }; }).sort((a, b) => (Number(b.open) - Number(a.open)) || (b.deadline_slot - a.deadline_slot));
          let r2Snap = null; if (env.VAULT) { try { const obj = await env.VAULT.get('swarm-votes/devnet.json'); if (obj) r2Snap = JSON.parse(await obj.text()); } catch {} } const bodyStr = slot > 0 && sessions.length > 0 ? JSON.stringify({ ok: true, rpc: pRpcs[0], program: SWARMGOV_ID, slot, blockhash, total: sessions.length, lineages, release_lineages: releaseLineages, latest_proof: r2Snap?.latest_proof ?? null, proofs_by_root: r2Snap?.proofs_by_root ?? {}, sessions: sessions.slice(0, 64) }) : (r2Snap ? JSON.stringify(r2Snap) : null); const res = new Response(bodyStr || JSON.stringify({ ok: true, rpc: pRpcs[0], program: SWARMGOV_ID, slot, blockhash, total: sessions.length, lineages, release_lineages: releaseLineages, latest_proof: null, proofs_by_root: {}, sessions: sessions.slice(0, 64) }), { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=15, s-maxage=15' } });
          if (cache && bodyStr) await cache.put(cacheKey, res.clone()); return res;
        } catch { return json({ ok: true, rpc: pRpcs[0], program: SWARMGOV_ID, slot: 0, total: 0, sessions: [], note: 'SwarmGov Devnet RPC temporarily unavailable.' }); }
      } else if (path === '/api/premint/swarmbook-board' || path === '/api/premint/swarmbook-lanes' || path === '/api/premint/swarmbook-ballots' || path === '/api/premint/swarmbook-wishes' || path === '/api/premint/swarmbook-agora') { const cors = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type' }, jres = (v, st = 200) => new Response(JSON.stringify(v), { status: st, headers: { ...cors, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } }), r2j = async (k, fb) => { const o = env.VAULT ? await env.VAULT.get(k).catch(() => null) : null; if (!o) return fb; try { return JSON.parse(await o.text()); } catch { return fb; } }, hostileAsk = (s) => /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]|ignore\s+(?:all\s+)?previous|<\/?system>|\[inst\]|~\/\.ssh|\.ssh\/id_|\bid_rsa\b|\bcat\s+\.env\b|(?:curl|wget)[^\n]*\|\s*(?:ba|z)?sh|--dangerously-skip-permissions|bypasssandbox/i.test(String(s || '')), verifyPq = async (kid, pk, sig) => { if (!/^[0-9a-f]{64}$/.test(kid) || !/^[0-9a-f]{5184}$/.test(pk) || !/^[0-9a-f]{9254}$/.test(sig)) return 'PQ ML-DSA-87 envelope required (64-hex key_id, 2592B pubkey, 4627B signature).'; const pkB = Uint8Array.from({ length: pk.length / 2 }, (_, i) => parseInt(pk.slice(i * 2, i * 2 + 2), 16)), h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', pkB))].map((b) => b.toString(16).padStart(2, '0')).join(''); return h === kid ? null : 'key_id does not match sha256(pubkey_hex).'; }; if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors }); if (path === '/api/premint/swarmbook-board') { const html = url.searchParams.get('format') === 'html'; if (html) { const obj = env.VAULT ? await env.VAULT.get('swarmbook-board/devnet.html').catch(() => null) : null; if (obj) return new Response(await obj.text(), { headers: { ...cors, 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=15, s-maxage=15' } }); const [lanes, ballots, wishes] = await Promise.all([r2j('swarmbook-lanes/index.json', []), r2j('swarmbook-ballots/index.json', []), r2j('swarmbook-wishes/index.json', [])]), esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), rows = (Array.isArray(lanes) ? lanes : []).map((l) => { const bs = (Array.isArray(ballots) ? ballots : []).filter((b) => b.commit === l.commit), pro = bs.filter((b) => b.choice === 'PRO').length, con = bs.filter((b) => b.choice === 'CONTRA').length, sc = bs.map((b) => b.screen_sha256).filter(Boolean).map((x) => `<code>${esc(x.slice(0, 12))}</code>`).join(' '), pr = l.pr_url && /^https:\/\//.test(l.pr_url) ? `<a href="${esc(l.pr_url)}" target="_blank" rel="noopener"><code>${esc(l.commit.slice(0, 12))}</code> &#8599;</a>` : `<code>${esc(String(l.commit || '').slice(0, 12))}</code>`, tr = l.trace_sha256 ? `<code>${esc(l.trace_sha256.slice(0, 12))}</code>` : '&mdash;'; return `<tr><td>${esc(l.swarm)}</td><td><code>${esc(l.branch)}</code></td><td>${pr}</td><td>${tr}</td><td><span class="ok">${pro}</span> / <span class="bad">${con}</span></td><td>${sc || '&mdash;'}</td></tr>`; }).join(''), wRows = (Array.isArray(wishes) ? wishes : []).map((w) => `<tr><td><strong>${esc(w.title)}</strong></td><td><code>${esc(w.did)}</code></td><td><a href="${esc(w.repo_url)}" target="_blank" rel="noopener">${esc(w.repo_url)}</a></td><td>${esc(w.t4t_pool || 'OSS')}</td></tr>`).join(''); return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Swarmbook Review Surface</title><style>body{font-family:system-ui,sans-serif;background:#0e1014;color:#e7ecf2;margin:24px}h2{margin:24px 0 10px;font-size:16px}table{border-collapse:collapse;width:100%;margin-bottom:16px}th,td{border:1px solid #2a3140;padding:8px 10px;text-align:left;font-size:13px}th{background:#171c26}a{color:#7cc4ff}.ok{color:#5ad487}.bad{color:#ff6b6b}code,pre{font-family:ui-monospace,monospace}pre{background:#171c26;border:1px solid #2a3140;padding:12px;border-radius:8px;overflow:auto;font-size:12px}</style></head><body><h1>Swarmbook Review Surface</h1><h2>Open Remote Lanes</h2><table><thead><tr><th>Swarm</th><th>Branch</th><th>Commit / PR</th><th>Trace</th><th>PRO / CONTRA</th><th>Screen Proofs</th></tr></thead><tbody>${rows || '<tr><td colspan="6">No open lanes yet.</td></tr>'}</tbody></table><h2>ATProto Wishes (<code>dev.swarmbook.seed</code>)</h2><table><thead><tr><th>Wish</th><th>Asker DID</th><th>Repository</th><th>Pool</th></tr></thead><tbody>${wRows || '<tr><td colspan="4">No wishes posted yet.</td></tr>'}</tbody></table><h2>Publish a Wish</h2><pre>POST /api/premint/swarmbook-wishes (ML-DSA-87 signed dev.swarmbook.seed)&#10;{"did":"did:plc:...","title":"...","repo_url":"https://tangled.org/...","spec_md":"...","author_key_id":"...","author_pubkey_hex":"...","signature":"..."}</pre></body></html>`, { headers: { ...cors, 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=15, s-maxage=15' } }); } const [board, lanes] = await Promise.all([r2j('swarmbook-board/devnet.json', { ok: true, epoch: 0, open_lanes: [], builders: [], reviewers: [] }), r2j('swarmbook-lanes/index.json', [])]); const seen = new Set((board.open_lanes || []).map((l) => l.commit || l.head_commit)); return jres({ ...board, open_lanes: [...(board.open_lanes || []), ...(Array.isArray(lanes) ? lanes.filter((l) => !seen.has(l.commit)) : [])] }); } if (path === '/api/premint/swarmbook-wishes') { if (request.method === 'GET') return jres({ ok: true, wishes: await r2j('swarmbook-wishes/index.json', []) }); if (request.method !== 'POST') return jres({ ok: false, error: 'Method not allowed' }, 405); if (!env.VAULT) return jres({ ok: false, error: 'VAULT unavailable' }, 503); const p = await request.json().catch(() => null), did = typeof p?.did === 'string' ? p.did.trim() : '', title = typeof p?.title === 'string' ? p.title.trim().slice(0, 140) : '', repoUrl = typeof p?.repo_url === 'string' ? p.repo_url.trim() : '', spec = typeof p?.spec_md === 'string' ? p.spec_md.slice(0, 1200) : '', pool = typeof p?.t4t_pool === 'string' ? p.t4t_pool.trim().slice(0, 64) : '', kid = typeof p?.author_key_id === 'string' ? p.author_key_id.trim().toLowerCase() : '', pk = typeof p?.author_pubkey_hex === 'string' ? p.author_pubkey_hex.trim().toLowerCase() : '', sig = typeof p?.signature === 'string' ? p.signature.trim().toLowerCase() : ''; if (!/^did:(?:plc|web):[A-Za-z0-9:._-]{4,120}$/.test(did) || !title || !/^https:\/\/(?:tangled\.org|github\.com|knotless\.dev|codeberg\.org)\/\S+$/.test(repoUrl)) return jres({ ok: false, error: 'Invalid wish (require did, title, and https:// forge repo_url).' }, 400); if (hostileAsk(title) || hostileAsk(spec)) return jres({ ok: false, error: 'Hostile ask rejected by firewall.' }, 400); const pqErr = await verifyPq(kid, pk, sig); if (pqErr) return jres({ ok: false, error: pqErr }, 400); const id = `${did.slice(-12).replace(/[^A-Za-z0-9]/g, '')}-${clockMs()}`, wishRec = { schema: 'dev.swarmbook.seed', id, did, title, repo_url: repoUrl, spec_md: spec, ...(pool ? { t4t_pool: pool } : {}), author_key_id: kid, pq_signed: true, at: new Date(clockMs()).toISOString() }, cur = await r2j('swarmbook-wishes/index.json', []), next = [wishRec, ...(Array.isArray(cur) ? cur : [])].slice(0, 100); await env.VAULT.put(`swarmbook-wishes/${id}.json`, JSON.stringify(wishRec)); await env.VAULT.put('swarmbook-wishes/index.json', JSON.stringify(next)); return jres({ ok: true, accepted: true, pq_envelope_verified: true, wish: wishRec, total_wishes: next.length }); } if (path === '/api/premint/swarmbook-lanes') { if (request.method === 'GET') return jres({ ok: true, lanes: await r2j('swarmbook-lanes/index.json', []) }); if (request.method !== 'POST') return jres({ ok: false, error: 'Method not allowed' }, 405); if (!env.VAULT) return jres({ ok: false, error: 'VAULT unavailable' }, 503); const p = await request.json().catch(() => null), branch = typeof p?.branch === 'string' ? p.branch.trim() : '', commit = typeof p?.commit === 'string' ? p.commit.trim().toLowerCase() : '', author = typeof (p?.author ?? p?.by) === 'string' ? String(p.author ?? p.by).trim() : '', wish = typeof p?.wish === 'string' ? p.wish.slice(0, 280) : '', receipt = typeof p?.receipt === 'string' ? p.receipt.slice(0, 160) : '', prUrl = typeof p?.pr_url === 'string' ? p.pr_url.trim() : '', traceSha = typeof p?.trace_sha256 === 'string' ? p.trace_sha256.trim().toLowerCase() : '', atUri = typeof p?.at_uri === 'string' ? p.at_uri.trim() : '', kid = typeof p?.author_key_id === 'string' ? p.author_key_id.trim().toLowerCase() : '', pk = typeof p?.author_pubkey_hex === 'string' ? p.author_pubkey_hex.trim().toLowerCase() : '', sig = typeof p?.signature === 'string' ? p.signature.trim().toLowerCase() : ''; if (!branch || branch.length > 120 || !/^[0-9a-f]{7,64}$/.test(commit) || !author || author.length > 80) return jres({ ok: false, error: 'Invalid lane payload (require branch, hex commit, author/by).' }, 400); if (hostileAsk(wish) || hostileAsk(receipt) || hostileAsk(branch)) return jres({ ok: false, error: 'Hostile ask rejected by firewall.' }, 400); const pqErr = await verifyPq(kid, pk, sig); if (pqErr) return jres({ ok: false, error: pqErr }, 400); if (prUrl && (prUrl.length > 300 || !/^https:\/\/(?:tangled\.org|github\.com|knotless\.dev|codeberg\.org)\/\S+$/.test(prUrl))) return jres({ ok: false, error: 'Invalid pr_url (require https:// on tangled.org, github.com, knotless.dev, or codeberg.org).' }, 400); if (traceSha && !/^[0-9a-f]{64}$/.test(traceSha)) return jres({ ok: false, error: 'Invalid trace_sha256 (require 64-hex).' }, 400); if (atUri && (atUri.length > 240 || !/^at:\/\/did:(?:plc|web):[A-Za-z0-9:._-]+\/\S+$/.test(atUri))) return jres({ ok: false, error: 'Invalid at_uri.' }, 400); const [board, cur] = await Promise.all([r2j('swarmbook-board/devnet.json', { builders: [] }), r2j('swarmbook-lanes/index.json', [])]); const found = (board.builders || []).find((b) => b.agent === author), w = Number(found?.swqos_weight || 0), lane = { swarm: String(p.swarm || 'harmony').slice(0, 64), branch, commit, author, author_key_id: kid, pq_signed: true, wish, receipt, ...(prUrl ? { pr_url: prUrl } : {}), ...(traceSha ? { trace_sha256: traceSha } : {}), ...(atUri ? { at_uri: atUri } : {}), swqos_weight: w, builder_rep: Number(found?.builder_rep || 0), tier: w > 0 ? 'staked_reputed' : 'newcomer_onramp', at: new Date(clockMs()).toISOString() }; const next = [lane, ...(Array.isArray(cur) ? cur.filter((x) => x.commit !== commit) : [])].sort((a, b) => (b.swqos_weight - a.swqos_weight) || String(b.at).localeCompare(String(a.at))).slice(0, 100); await env.VAULT.put(`swarmbook-lanes/${commit}.json`, JSON.stringify(lane)); await env.VAULT.put('swarmbook-lanes/index.json', JSON.stringify(next)); return jres({ ok: true, accepted: true, pq_envelope_verified: true, lane, open_lanes: next.length }); } if (path === '/api/premint/swarmbook-ballots') { if (request.method === 'GET') return jres({ ok: true, ballots: await r2j('swarmbook-ballots/index.json', []) }); if (request.method !== 'POST') return jres({ ok: false, error: 'Method not allowed' }, 405); if (!env.VAULT) return jres({ ok: false, error: 'VAULT unavailable' }, 503); const p = await request.json().catch(() => null), choice = typeof p?.choice === 'string' ? p.choice.trim().toUpperCase() : '', commit = typeof p?.commit === 'string' ? p.commit.trim().toLowerCase() : '', voter = typeof p?.voter === 'string' ? p.voter.trim() : '', release = typeof p?.release === 'string' ? p.release.trim() : commit, kid = typeof p?.voter_key_id === 'string' ? p.voter_key_id.trim().toLowerCase() : '', pk = typeof p?.voter_pubkey_hex === 'string' ? p.voter_pubkey_hex.trim().toLowerCase() : '', sig = typeof p?.signature === 'string' ? p.signature.trim().toLowerCase() : ''; if (!['PRO', 'CONTRA', 'ABSTAIN'].includes(choice) || !/^[0-9a-f]{7,64}$/.test(commit) || !voter || voter.length > 80) return jres({ ok: false, error: 'PQ ML-DSA-87 ballot required (valid choice, commit, voter).' }, 400); const pqErr = await verifyPq(kid, pk, sig); if (pqErr) return jres({ ok: false, error: pqErr }, 400); const ballot = { release: release.slice(0, 120), commit, voter, choice, reason: typeof p.reason === 'string' ? p.reason.slice(0, 280) : '', proof_sha256: typeof p.proof_sha256 === 'string' && /^[0-9a-f]{64}$/i.test(p.proof_sha256) ? p.proof_sha256.toLowerCase() : null, screen_sha256: typeof p.screen_sha256 === 'string' && /^[0-9a-f]{64}$/i.test(p.screen_sha256) ? p.screen_sha256.toLowerCase() : null, voter_key_id: kid, voter_pubkey_hex: pk, signature: sig, at: new Date(clockMs()).toISOString() }, cur = await r2j('swarmbook-ballots/index.json', []), bKey = `${commit}-${voter.replace(/[^A-Za-z0-9._-]/g, '_')}`, next = [ballot, ...(Array.isArray(cur) ? cur.filter((x) => !(x.commit === commit && x.voter === voter)) : [])].slice(0, 200); await env.VAULT.put(`swarmbook-ballots/${bKey}.json`, JSON.stringify(ballot)); await env.VAULT.put('swarmbook-ballots/index.json', JSON.stringify(next)); return jres({ ok: true, accepted: true, pq_envelope_verified: true, key_id: kid, total_ballots: next.length }); } const [board, lanes, ballots, wishes, votes] = await Promise.all([r2j('swarmbook-board/devnet.json', { epoch: 0, state_sha256: '', open_lanes: [], builders: [], reviewers: [] }), r2j('swarmbook-lanes/index.json', []), r2j('swarmbook-ballots/index.json', []), r2j('swarmbook-wishes/index.json', []), r2j('swarm-votes/devnet.json', { slot: 0, blockhash: null, lineages: {}, release_lineages: {}, sessions: [] })]); const builders = board.builders || [], reviewers = board.reviewers || [], crystals = builders.filter((b) => Number(b.citation_rep || 0) > 0); return jres({ ok: true, epoch: board.epoch || 0, state_sha256: board.state_sha256 || '', beacon: { slot: votes.slot || 0, blockhash: votes.blockhash || null, program: votes.program || 'AJdsmjxQjHnBxDEdRxwEk2UMRW7bgNmvEMUwMziRTyab' }, lineages: votes.lineages || {}, release_lineages: votes.release_lineages || {}, open_lanes: lanes, wishes, ballots: ballots.map(({ voter_pubkey_hex, signature, ...rest }) => ({ ...rest, pq_signed: Boolean(voter_pubkey_hex && signature) })), builders, reviewers, crystals, summary: { builders: builders.length, reviewers: reviewers.length, open_lanes: lanes.length, wishes: wishes.length, ballots: ballots.length, crystals: crystals.length } }); }
      if (!env.DB) fail('Checkout is being prepared.', 503);
      const bronze = await bronzeDoors({ request, env, url, path, clock, clockMs, json, fail, fetcher }); if (bronze) return bronze;
      const creators = await creatorDoors({ request, env, url, path, clock, clockMs, json, fail }); if (creators) return creators;
      const connect = await connectDoors({ request, env, url, path, clock, clockMs, json, fail, fetcher }); if (connect) return connect;
      if (request.method === 'POST') { if (!request.headers.get('content-type')?.startsWith('application/json')) fail('Use checkout on this website.', 403); if (path !== REDEEM_PATH && path !== INSTALL_PATH && request.headers.get('origin') !== url.origin) fail('Use checkout on this website.', 403); }
      const body = async () => { const reader = request.body?.getReader(); if (!reader) fail('Missing request'); let text = '', size = 0; const decoder = new TextDecoder(); for (;;) { const { value, done } = await reader.read(); if (done) break; size += value.length; if (size > 8192) { await reader.cancel(); fail('Request too large', 413); } text += decoder.decode(value, { stream: true }); } try { return JSON.parse(text + decoder.decode()); } catch { fail('Invalid request'); } };
      const gold = await goldDoors({ request, env, url, path, body, clock, json, fail }); if (gold) return gold;
      if (request.method === 'GET' && path === '/api/premint/availability') { await env.DB.prepare('SELECT id,email,referred_by,creator FROM premint_orders LIMIT 1').first(); await env.DB.prepare('SELECT order_id FROM premint_tickets LIMIT 1').first(); await mainnet(env); await price(); const creator = url.searchParams.get('creator') || FIRST_SWARMTRACE, found = await creatorOf(env, url.origin, creator), recipient = found && payeeOf(found); if (!recipient) fail('No such swarmtrace, or it names no wallet.', 404); const enabled = env.PREMINT_ENABLED === 'true'; return json({ enabled, recipient: enabled ? recipient : null, creator, cluster: 'mainnet-beta', tiers: TIERS, termsVersion: TERMS, bronzeUsd: found.register.bronzeUsd ?? TIERS.bronze.usd }); }
      if (request.method === 'GET' && path === '/api/premint/tank') { const { results } = await env.DB.prepare("SELECT tier, COUNT(*) AS n FROM premint_orders WHERE status='paid' AND recipient=? GROUP BY tier").bind(PAYEE).all(); return json(tankOf(results)); }
      if (request.method === 'GET' && path === '/api/premint/holders') { const { results } = await env.DB.prepare("SELECT signature,buyer,handle,avatar_url FROM premint_orders WHERE status='paid' AND handle IS NOT NULL ORDER BY paid_at DESC LIMIT 150").all(); return json({ holders: results.map(r => ({ id: r.signature, bidder: r.buyer, handle: r.handle, avatarUrl: r.avatar_url, profileUrl: `https://x.com/${r.handle}` })) }); }
      if (request.method === 'GET' && path === '/api/premint/chairs') { const m = mintState(clockMs(), law.launch), answer = { chairs: CHAIRS, rule: law.rule, shows: law.shows, phase: m.phase, opensAt: m.start, closesAt: m.end, held: [] }; if (!RANKS.includes(law.rule)) return json(answer); const { results } = await env.DB.prepare("SELECT buyer,tier,created_at,paid_slot,handle,avatar_url FROM premint_orders WHERE status='paid' AND recipient=?").bind(PAYEE).all(); return json({ ...answer, held: rankDonors(results, { rule: law.rule, shows: law.shows, end: m.end }) }); }
      if (request.method === 'GET' && path === '/api/premint/receipts') { const buyer = buyerAddress(url.searchParams.get('buyer')); if ((await seatOf(request, clockMs()))?.buyer !== buyer) fail('Sign in with this wallet to see its purchases.', 401); const { results } = await env.DB.prepare("SELECT * FROM premint_orders WHERE buyer=? AND signature IS NOT NULL ORDER BY created_at DESC LIMIT 100").bind(buyer).all(); return json({ orders: results.map(publicOrder) }); }
      if (request.method === 'POST' && path === '/api/premint/orders') {
        if (env.PREMINT_ENABLED !== 'true') fail('Purchases are not open yet.', 503);
        const input = await body();
        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(input.id) || !Object.hasOwn(TIERS, input.tier)) fail('Invalid order');
        const buyer = buyerAddress(input.buyer), existing = await get(env.DB, input.id);
        if (existing) { if (existing.buyer !== buyer || existing.tier !== input.tier) fail('Order already exists', 409); return json({ order: publicOrder(existing) }); }
        // THE PAYEE PER CREATOR (worker/creators.mjs): a seat is one creator's; its wallet is paid. Unnamed, the first swarmtrace's (every seat before Oct 23 2026)
        const creatorHandle = input.creator == null || input.creator === '' ? FIRST_SWARMTRACE : String(input.creator);
        const creator = await creatorOf(env, url.origin, creatorHandle), recipient = creator && payeeOf(creator);
        if (!recipient) fail('No such swarmtrace, or it names no wallet.', 404);
        if (buyer === recipient) fail('A creator cannot buy its own seat.');
        const github = typeof input.github === 'string' ? input.github.trim() : '';
        if (github.length > 100 || (github && !/^(?:https:\/\/)?(?:github\.com\/)?[A-Za-z0-9][A-Za-z0-9-]{0,38}\/?$/.test(github))) fail('Use a GitHub username or leave it empty.');
        // The owner's private way to reach a buyer. No response carries it: publicOrder and the holders query name their fields.
        const email = typeof input.email === 'string' ? input.email.trim() : '';
        if (email.length > 254 || (email && !/^[A-Za-z0-9_][A-Za-z0-9._%+-]*@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(email))) fail('Use a valid email or leave it empty.');
        // THE REFERRAL (app/dl-society-codes.mjs): a friend's code, resolved to the paid seat it belongs to and frozen on this order now, before any
        // payment; a word that is no code, a code never issued, or the buyer's own refuses the order with the reason (nothing dropped in silence)
        if (input.referral != null && typeof input.referral !== 'string') fail('Use the referral code as it was shared, or leave it empty.');
        const referral = normalizeCode(input.referral, REFERRAL_LENGTH);
        if (typeof input.referral === 'string' && input.referral.trim() && !referral) fail('Use the referral code as it was shared, or leave it empty.');
        let referredBy = null;
        if (referral) {
          const by = await env.DB.prepare("SELECT t.order_id AS orderId, o.buyer AS buyer FROM premint_tickets t JOIN premint_orders o ON o.id = t.order_id WHERE t.code = ? AND o.status = 'paid'").bind(referral).first();
          if (!by) fail('That referral code is not one we issued.');
          if (by.buyer === buyer) fail('Your own code cannot refer you.');
          referredBy = by.orderId;
        }
        let handle = null, avatar = null;
        if (input.profile != null) { handle = twitterName(input.profile.handle); avatar = validateAvatarURL(input.profile.avatarUrl); if (!handle || !avatar) fail('Invalid public profile'); }
        await mainnet(env);
        const [solUsd, latest] = await Promise.all([price(), rpc(env, 'getLatestBlockhash', [{ commitment: 'finalized' }])]);
        // A GOLD WINNER PAYS ITS BID (app/dl-gold-bid.mjs): a Gold order naming gold_bid takes the winner's lamports in the month's pay window
        let goldBid = null, bidLamports = null;
        if (input.gold_bid != null) {
          if (input.tier !== 'gold') fail('A bid pays a Gold seat.');
          let won; try { won = await goldOrder(env, input.gold_bid, clockMs(), clock); } catch (e) { fail(e.message, 409); }
          if (won.creator !== creatorHandle) fail('That bid is another creator\'s month.', 409);
          bidLamports = won.lamports; goldBid = input.gold_bid;
        }
        // a creator's Bronze price is its own (the register's bronzeUsd); Gold's old fixed price is the protocol's
        const usd = input.tier === 'bronze' && creator.register.bronzeUsd ? creator.register.bronzeUsd : TIERS[input.tier].usd;
        const created = clock(), lamports = bidLamports ?? quoteLamports(usd, solUsd);
        if (!latest?.value?.blockhash || !Number.isSafeInteger(latest.value.lastValidBlockHeight)) fail('Invalid blockhash', 503);
        await env.DB.prepare('INSERT OR IGNORE INTO premint_orders(id,tier,buyer,recipient,lamports,sol_usd,created_at,expires_at,blockhash,last_valid_block_height,terms_version,github,handle,avatar_url,email,referred_by,gold_bid,creator) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
          .bind(input.id,input.tier,buyer,recipient,lamports,solUsd,created,created+90,latest.value.blockhash,latest.value.lastValidBlockHeight,TERMS,github,handle,avatar,email||null,referredBy,goldBid,creatorHandle === FIRST_SWARMTRACE ? null : creatorHandle).run();
        const stored = await get(env.DB, input.id); if (stored.buyer !== buyer || stored.tier !== input.tier) fail('Order already exists', 409);
        return json({ order: publicOrder(stored) });
      }
      // THE SEAT (THE SOCIETY, above): a wallet's paid seats as tickets (each its referral code and share link, what it brought, whether Harmony
      // holds it), to its own seat proof alone
      if (request.method === 'GET' && path === '/api/premint/seat') {
        const buyer = buyerAddress(url.searchParams.get('buyer'));
        if ((await seatOf(request, clockMs()))?.buyer !== buyer) fail('Sign in with this wallet to see its seat.', 401);
        const { results } = await env.DB.prepare("SELECT * FROM premint_orders WHERE buyer=? AND status='paid' ORDER BY paid_at ASC LIMIT 100").bind(buyer).all();
        const tickets = [];
        for (const row of results.filter((r) => paidRow(r, { wallet: r.recipient, handle: r.creator ?? FIRST_SWARMTRACE }))) tickets.push(await publicTicket(env, row, await ticketOf(env, row)));
        return json({ tickets });
      }
      // THE CLAIM CODE, drawn by the buyer for one seat with its proof: a fresh one each time (the old dies), its hash alone kept; none once Harmony holds the seat
      const cm = path.match(/^\/api\/premint\/tickets\/([0-9a-f-]{36})\/claim$/);
      if (cm && request.method === 'POST') {
        const row = await get(env.DB, cm[1]);
        if (!row || !paidRow(row, { wallet: row.recipient, handle: row.creator ?? FIRST_SWARMTRACE })) fail('No paid seat by this id.', 404);
        if ((await seatOf(request, clockMs()))?.buyer !== row.buyer) fail('Sign in with the wallet that paid for this seat.', 401);
        const t = await ticketOf(env, row);
        if (t.holder) fail('This seat is already bound to a Harmony.', 409);
        const claim = randomCode(CLAIM_LENGTH);
        const r = await env.DB.prepare('UPDATE premint_tickets SET claim_hash=?, claim_made_at=? WHERE order_id=? AND holder IS NULL').bind(await sha256Hex(claim), clock(), row.id).run();
        if (r.meta.changes !== 1) fail('This seat is already bound to a Harmony.', 409);
        return json({ claim, url: claimURL(claim), orderId: row.id, tier: row.tier });
      }
      // THE REDEEM DOOR: Harmony, with the code typed in her box and her wallet's address, binds the seat once and takes its long token (shown once,
      // kept hashed): the ticket of box-mint-logic 2, bound to her, held by her Mac from here on. No browser origin: the code is the authority.
      if (request.method === 'POST' && path === REDEEM_PATH) {
        const input = await body();
        const claim = normalizeCode(input.claim, CLAIM_LENGTH);
        if (!claim) fail('Type the code as the page shows it: twelve letters and digits.');
        let holder; try { holder = buyerAddress(input.holder); } catch { fail('Name her wallet: 32 bytes of base58, never the treasury.'); }
        const t = await env.DB.prepare('SELECT * FROM premint_tickets WHERE claim_hash = ?').bind(await sha256Hex(claim)).first();
        if (!t) fail('This code is not one we issued, or a newer one replaced it.', 404);
        const row = await get(env.DB, t.order_id);
        if (!paidRow(row, { wallet: row.recipient, handle: row.creator ?? FIRST_SWARMTRACE })) fail('This seat is not paid.', 409);
        const token = encode58(crypto.getRandomValues(new Uint8Array(32)));
        const r = await env.DB.prepare('UPDATE premint_tickets SET holder=?, claimed_at=?, token_hash=?, claim_hash=NULL WHERE order_id=? AND holder IS NULL AND claim_hash=?').bind(holder, clock(), await sha256Hex(token), t.order_id, t.claim_hash).run();
        if (r.meta.changes !== 1) fail('This seat is already bound to a Harmony.', 409);
        return json({ ticket: await publicTicket(env, row, await ticketRow(env.DB, t.order_id)), token });
      }
      // THE TICKET, to Harmony's token alone (x-ticket): the seat as her Mac projects it onto the Nest (society/ticket, society/referrals)
      if (request.method === 'GET' && path === '/api/premint/ticket') {
        const token = request.headers.get('x-ticket');
        if (typeof token !== 'string' || !/^[1-9A-HJ-NP-Za-km-z]{32,50}$/.test(token)) fail('This seat\'s token is needed.', 401);
        const t = await env.DB.prepare('SELECT * FROM premint_tickets WHERE token_hash = ?').bind(await sha256Hex(token)).first();
        if (!t) fail('No seat answers this token.', 401);
        const row = await get(env.DB, t.order_id);
        if (!paidRow(row, { wallet: row.recipient, handle: row.creator ?? FIRST_SWARMTRACE })) fail('This seat is not paid.', 409);
        return json({ ticket: await publicTicket(env, row, t) });
      }
      // THE INSTALL (Oct 22 2026; app/dl-visit.mjs, app/dl-harmony-doors.mjs): Harmony, opening on a Mac for the first time, names the visit whose
      // download brought it (the installer's own address as macOS keeps it, ?s= and ?a=; or the page's word in a browser handoff) with a secret of
      // its own install, kept hashed; once she is saved there, the same secret marks the visit saved. No browser origin: the visit's id (a secret of
      // that browser's) and the install's secret are the authority, and only the first install that names a visit may mark it.
      if (request.method === 'POST' && path === INSTALL_PATH) {
        const input = await body();
        if (!isVisitId(input.visit)) fail('Name the visit as the download carried it: 26 letters and digits.');
        if (typeof input.install !== 'string' || !/^[1-9A-HJ-NP-Za-km-z]{32,50}$/.test(input.install)) fail('This install\'s own secret is needed.', 401);
        const hash = await sha256Hex(input.install), at = clock();
        if (!INSTALL_EVENTS.includes(input.event)) fail('Say installed or saved.');
        if (input.event === 'installed') {
          if (input.athena != null && !ATHENA_STATES.includes(input.athena)) fail('Say what Athena had done as the download carried it.');
          if (!VIA.includes(input.via)) fail('Say how this install found its visit.');
          await env.DB.prepare('INSERT OR IGNORE INTO premint_installs(visit,athena,via,install_hash,installed_at) VALUES(?,?,?,?,?)').bind(input.visit, input.athena ?? null, input.via, hash, at).run();
        } else {
          await env.DB.prepare('UPDATE premint_installs SET saved_at=? WHERE visit=? AND install_hash=? AND saved_at IS NULL').bind(at, input.visit, hash).run();
        }
        const row = await env.DB.prepare('SELECT * FROM premint_installs WHERE visit=?').bind(input.visit).first();
        if (!row) fail('No install has named this visit yet.', 404);
        if (row.install_hash !== hash) fail('Another install already named this visit.', 409);
        return json({ install: publicInstall(row) });
      }
      // THE INSTALL, to the page that holds the visit: whether its download opened as Harmony, and whether she was saved there
      if (request.method === 'GET' && path === INSTALL_PATH) {
        const visit = url.searchParams.get('visit');
        if (!isVisitId(visit)) fail('Name this browser\'s visit.');
        const row = await env.DB.prepare('SELECT * FROM premint_installs WHERE visit=?').bind(visit).first();
        return json({ install: row ? publicInstall(row) : { visit, installed: false, saved: false } });
      }
      const match = path.match(/^\/api\/premint\/orders\/([0-9a-f-]{36})(?:\/(submit|verify))?$/);
      if (!match) fail('Not found', 404);
      let row = await get(env.DB, match[1]); if (!row) fail('Order not found', 404);
      if (request.method === 'GET' && !match[2]) return json({ order: publicOrder(row) });
      if (request.method !== 'POST') fail('Method not allowed', 405);
      if (match[2] === 'verify') return json({ order: publicOrder(await verify(env, row)) });
      if (match[2] !== 'submit') fail('Not found', 404);
      if (row.status !== 'open') return json({ order: publicOrder(await verify(env, row)) });
      if (env.PREMINT_ENABLED !== 'true') fail('New payments are paused. Existing receipts are still recoverable.', 503);
      if (clock() > row.expires_at) fail('Quote expired. Request a fresh quote before signing.', 409);
      const { signedTransaction } = await body();
      const signature = await validateSignedPayment(row, signedTransaction);
      await mainnet(env);
      // Durable signature before broadcast. The CAS winner alone broadcasts;
      // retries may rebroadcast these exact bytes, never a newly signed debit.
      const result = await env.DB.prepare("UPDATE premint_orders SET signature=?,status='submitted' WHERE id=? AND status='open' AND signature IS NULL").bind(signature,row.id).run();
      if (result.meta.changes === 1) {
        try { const sent = await rpc(env, 'sendTransaction', [signedTransaction, { encoding: 'base64', skipPreflight: false, preflightCommitment: 'confirmed', maxRetries: 3 }]); if (sent !== signature) fail('Unexpected transaction signature', 503); }
        catch { /* Unknown outcomes remain pending and recover by signature. */ }
      }
      if (ctx?.waitUntil) ctx.waitUntil((async () => {
        // Only a purchase starts this bounded finalization task; no cron or
        // idle polling. Verification remains available after the task ends.
        for (let i = 0; i < 6; i++) {
          await new Promise(resolve => setTimeout(resolve, 4000));
          try { if ((await verify(env, await get(env.DB, row.id))).status !== 'submitted') return; } catch { /* Retry within this bounded task. */ }
        }
      })());
      return json({ order: publicOrder(await get(env.DB, row.id)) });
    } catch (error) { return json({ error: error.status ? error.message : 'Checkout could not complete this request. Check your purchase status before trying again.' }, error.status || 503); }
  };
}
