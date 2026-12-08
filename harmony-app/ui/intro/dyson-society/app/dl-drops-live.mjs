// dl-drops-live.mjs: Single-socket DropsLive client (mints, Agora, SwarmTrace drops/stamps); asleep when hidden, backoff reconnect, zero polling.
export const LIVE_PATH = '/space-router/v1/drops/live', PING_MS = 45000, AGAIN_MS = Object.freeze([1000, 2000, 5000, 10000, 30000]);
export const freshOf = (list, after) => (Array.isArray(list) ? list : []).filter((d) => typeof d?.signature === 'string' && Number.isInteger(d.n) && d.n > after).sort((a, b) => a.n - b.n);
export const ridersOf = (j, was = []) => (Array.isArray(j?.riders) ? j.riders.filter((s) => /^rider-\d+$/.test(s)) : was), riderSeats = (riders, from) => riders.map((signature, k) => ({ signature, slot: from + k + 1, tier: 'bronze', buyer: null }));
export function liveDrops({ win = window, doc = document, onDrops = () => {}, onAgora = () => {}, onSwarmTrace = () => {}, onOpen = () => {} } = {}) {
  let ws = null, tries = 0, beat = 0, wait = 0, done = false;
  const again = () => { win.clearTimeout(wait); if (!done && !doc.hidden) wait = win.setTimeout(open, AGAIN_MS[Math.min(tries++, AGAIN_MS.length - 1)]); };
  function open() {
    if (done || ws || doc.hidden) return; try { ws = new win.WebSocket(`${win.location.protocol === 'https:' ? 'wss' : 'ws'}://${win.location.host}${LIVE_PATH}`); } catch { ws = null; again(); return; }
    ws.onopen = () => { tries = 0; beat = win.setInterval(() => { try { ws?.send('ping'); } catch { /* closing */ } }, PING_MS); onOpen(); };
    ws.onmessage = (e) => { let m = null; try { m = JSON.parse(e.data); } catch { return; } if (Array.isArray(m?.drops)) onDrops(m.drops); if (m?.agora && typeof m.agora === 'object') onAgora(m.agora); if (m?.swarmtrace && typeof m.swarmtrace === 'object') onSwarmTrace(m.swarmtrace); };
    ws.onclose = () => { win.clearInterval(beat); ws = null; again(); };
  }
  doc.addEventListener('visibilitychange', () => { if (doc.hidden) ws?.close(); else open(); });
  open();
  return { close() { done = true; win.clearTimeout(wait); ws?.close(); } };
}
