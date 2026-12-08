// dl-ride-mint.mjs: in-place Solana seat claim from Ride (?ride), signed by this browser's flask key.
// Uses the house-sponsored Devnet mint route when active, falling back cleanly to the mainnet checkout door.
import { encode58, seatSignIn, sealSeatProof } from './dl-direct-protocol.mjs';

const ENDPOINT = '/space-router/v1/devnet-mint';

const store = (win, mode, act) => new Promise((ok, no) => {
  const o = win.indexedDB.open('dl-flask', 1);
  o.onupgradeneeded = () => o.result.createObjectStore('keys');
  o.onerror = () => no(o.error);
  o.onsuccess = () => {
    const r = act(o.result.transaction('keys', mode).objectStore('keys'));
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  };
});

let cachedProof = null;
let cachedAt = 0;

export async function seatProof(win = window) {
  if (typeof win.DL_FLASK_SEAT === 'function') return win.DL_FLASK_SEAT();
  if (cachedProof && Date.now() - cachedAt < 10 * 60_000) return cachedProof;
  let pair = await store(win, 'readonly', (s) => s.get('flask')).catch(() => null);
  if (!pair) {
    pair = await win.crypto.subtle.generateKey('Ed25519', false, ['sign', 'verify']); // classical: Solana L1 flask wallet requires Ed25519
    await store(win, 'readwrite', (s) => s.put(pair, 'flask')).catch(() => 0);
  }
  const address = encode58(new Uint8Array(await win.crypto.subtle.exportKey('raw', pair.publicKey)));
  const text = seatSignIn({ host: win.location.host, origin: win.location.origin, address });
  const sig = new Uint8Array(await win.crypto.subtle.sign('Ed25519', pair.privateKey, new TextEncoder().encode(text))); // classical: Solana L1 seat proof requires Ed25519
  cachedProof = sealSeatProof(text, sig);
  cachedAt = Date.now();
  return cachedProof;
}

function portraitJpeg(doc, rawFace, st) {
  if (!rawFace) return null;
  try {
    const c = doc.createElement('canvas');
    c.width = c.height = 640;
    const g = c.getContext('2d');
    g.fillStyle = st?.parts?.base || '#120a14';
    g.fillRect(0, 0, 640, 640);
    g.drawImage(rawFace, 0, 0, 640, 640);
    return c.toDataURL('image/jpeg', 0.88);
  } catch { return null; }
}

export async function claimRideSeat({ win = window, doc = document, st = null, rawFace = null } = {}) {
  const seat = await seatProof(win);
  const colours = st?.parts ? { light: st.light || '#d6f0ff', ...st.parts } : null;
  const jpeg = portraitJpeg(doc, rawFace, st);
  const r = await win.fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-seat': seat },
    body: JSON.stringify({ colours, name: st?.name || '', portrait_jpeg: jpeg }),
    cache: 'no-store',
  }).catch(() => null);
  if (!r) return { ok: false, error: 'Could not reach the seat door. Try again.' };
  if (r.status === 404 || r.status === 405) return { ok: false, fallback: true };
  const j = await r.json().catch(() => null);
  if (r.ok && typeof j?.signature === 'string') {
    await store(win, 'readwrite', (s) => {
      s.put(j.signature, 'paid');
      if (typeof j.buyer === 'string' && j.buyer) s.put(j.buyer, 'rider');
      return s.get('paid');
    }).catch(() => 0);
    return { ok: true, ...j };
  }
  return { ok: false, error: j?.error?.message || `Mint failed (${r.status}). Try again.` };
}
