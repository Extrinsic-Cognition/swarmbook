// on solana as source of truth"): every seat paid so far, verified and in the chain's order (dl-mint-ledger.js readSeats), handed to the sphere (setPour).
// Read at the page's load, at the checkout's own word (dl-premint-paid), when the page is shown again, and every POUR.poll_ms while the wall holds the film
// on the stop (a seat paid while he waits falls as it is read); a read that fails keeps what was read before. HIS REVIEW: ?pour=N on the house's own doors
// stands N seats of the lab's own in for the chain's (dl-mint-ledger.js reviewSeats) and one more every POUR.demo_ms while held (POUR.demo_more at most),
// so he sees the world fill with no buyer; optimism.fit never.
import {POUR, reviewPourOf} from './dl-mint-flask.js?v=flask-2';
import {readSeats, reviewSeats} from './dl-mint-ledger.js?v=flask-2'; import {DROPS_PATH} from './dl-kit-deposit.mjs';
import {PAYEE} from './dl-direct-protocol.mjs';
import {liveDrops, freshOf, ridersOf, riderSeats} from './dl-drops-live.mjs?v=riders-1';   // THE HOUSE SAYS IT AT ONCE: the door's push of every mint; the claw riders its list names

// light with latest solana stuff"): while the wall holds the film on the stop and the page is seen, one websocket to the chain listens for every
// transaction that names the mint's wallet (logsSubscribe, mentions, at confirmed: a slot or two, under a second); each one reads the seats at once (the
// ledger reads at confirmed too), so a seat paid falls into every open flask as the chain confirms it, never a poll later. The poll stays the floor (a
// socket that drops, a provider that refuses it); the socket opens on the stop (her entrance there, dl-athena.js's 'dl-athena' coming, entered or landed; else the
// poll's next turn) and closes when the stop is left or the page is hidden.
export const WS = Object.freeze(['wss://solana-rpc.publicnode.com']);   /* NO SOCKET THAT REFUSES A BROWSER (the live walk of Nov 12 2026 08:37 UTC: every visit held on the stop opened wss://api.mainnet-beta.solana.com first and got 403). Both hosts answered Node on Oct 28; a browser sends its Origin, and asked from https://optimism.fit in a headless Chrome on Nov 12 09:06 UTC api.mainnet-beta refused the handshake (3 of 3) while this one opened in 0.15 s and answered the logsSubscribe in 0.2 s (2 of 3; once it opened and said nothing in 8 s: the poll is the floor). The refusing host is off the list */
export const subscribeMessage = (recipient = PAYEE, id = 1) => JSON.stringify({jsonrpc: '2.0', id, method: 'logsSubscribe', params: [{mentions: [recipient]}, {commitment: 'confirmed'}]});   /* the logsSubscribe request for the transactions naming the recipient, at confirmed. Pure */
export const isNotice = (data) => { try { const m = JSON.parse(data); return m?.method === 'logsNotification' && m.params?.result?.value?.err == null; } catch { return false; } };   /* whether a socket message is a logs notification of a transaction that did not fail. Pure */

export function mountMintPour({win = window, doc = document, fetcher = (...a) => fetch(...a), camera = true, ticks = true, live = liveDrops} = {}) {   /* camera: the flask's own shots on the door's words; ticks: the reads on a timer while the stop holds (the Space Router page's tree takes neither: after-the-mint-tree.mjs) */
  let sphere = win.genesisSphere ?? null, seats = null, pending = false, again = false, more = 0, ws = null, wsAt = 0, heard = 0;
  const review = reviewPourOf(win);
  let terms = win.dlDepositTerms ?? null, deposits = null, after = 0, riders = [];
  const give = () => { const minted = [...(seats ?? []), ...(deposits ?? [])]; if (sphere && (seats || deposits || riders.length)) sphere.setPour?.([...minted, ...riderSeats(riders, minted.length)]); };
  const take = (rows) => { deposits ??= []; for (const d of rows) { deposits.push({signature: d.signature, slot: d.n, tier: d.tier, buyer: null, order: null, memo: null, at_ms: d.at_ms}); after = d.n; } give(); };
  const dropsNow = async () => { if (!terms || doc.hidden) return; try { const j = await (await fetcher(`${DROPS_PATH}?after=${after}`)).json(); riders = ridersOf(j, riders); if (!Array.isArray(j?.drops)) { give(); return; } take(freshOf(j.drops, after)); } catch { /* the door did not answer: what was read stands */ } };
  win.addEventListener('dl-deposit-terms', (e) => { terms = e.detail; void dropsNow(); }); if (camera) doc.addEventListener('dl-tank-filled', () => sphere?.camera?.({zoom: 1, x: 0, y: 0, ms: 600})); const left = () => camera && sphere?.camera?.(win.innerWidth > 700 ? {zoom: 1.05, x: -.12, y: -.12, ms: 900} : {zoom: 1.5, x: 0, y: -.62, ms: 900}); doc.addEventListener('dl-flask-waits', left);
  doc.addEventListener('dl-tank-pouring', (e) => { left(); fetcher(DROPS_PATH, {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({signature: e?.detail?.signature})}).then(dropsNow, dropsNow); });
  const held = () => win.dlTwelve?.state?.()?.paywall?.state === 'held';
  async function refresh() {
    if (review !== null || doc.hidden) return;
    if (pending) { again = true; return; }   // a notice while a read is out: one more read after it, so no seat waits for the poll
    pending = true;
    try { seats = await readSeats({fetcher, known: seats ?? []}); give(); }
    catch { /* no RPC answered: the world keeps what was read, and the next cause reads again */ }
    finally { pending = false; if (again) { again = false; void refresh(); } }
  }
  const quiet = () => { if (ws) { const w = ws; ws = null; try { w.close(); } catch { /* already closed */ } } };
  const listen = () => {   // the stop, seen, no socket yet: open one (the providers in turn) and read on every notice
    if (review !== null || ws || doc.hidden || !held() || typeof win.WebSocket !== 'function') return;
    let w; try { w = new win.WebSocket(WS[wsAt++ % WS.length]); } catch { return; }
    ws = w;
    w.onopen = () => { try { w.send(subscribeMessage()); } catch { /* closed meanwhile */ } };
    w.onmessage = (e) => { if (isNotice(e.data)) { heard++; void refresh(); } };
    w.onclose = w.onerror = () => { if (ws === w) ws = null; };
  };
  win.addEventListener('genesis-sphere', (event) => { sphere = event.detail; give(); });
  win.addEventListener('dl-premint-paid', () => void refresh());
  doc.addEventListener('dl-athena', (e) => { if (['coming', 'entered', 'landed'].includes(e?.detail?.type)) listen(); });   // her entrance on the stop: the wall holds, listen at once
  doc.addEventListener('visibilitychange', () => { if (!doc.hidden) { void refresh(); listen(); void dropsNow(); } else quiet(); });
  if (review !== null) {
    seats = reviewSeats(review); give();
    if (ticks) win.setInterval(() => { if (held() && !doc.hidden && more < POUR.demo_more) { more++; seats = reviewSeats(review + more); give(); } }, POUR.demo_ms);
  } else {
    void refresh(); listen();
    if (ticks) win.setInterval(() => { if (held()) { void refresh(); listen(); } else quiet(); }, POUR.poll_ms); void dropsNow(); if (ticks) live({win, doc, onOpen: () => void dropsNow(), onDrops: (rows) => { const f = freshOf(rows, after); if (terms && f.length) (f[0].n === after + 1 ? take(f) : void dropsNow()); }});
  }
  return {state: () => ({review, seats: seats?.length ?? null, deposits: deposits?.length ?? null, riders: riders.length, after, more, socket: ws ? ws.url ?? true : null, heard})};
}

if (typeof window !== 'undefined' && typeof document !== 'undefined' && !document.documentElement.hasAttribute('data-pour-own')) mountMintPour();   // a page that mounts it with its own doors says so (html[data-pour-own])
