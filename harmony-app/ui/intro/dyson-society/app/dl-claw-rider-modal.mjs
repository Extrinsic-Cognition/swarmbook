// dl-claw-rider-modal.mjs: Option B "The Rider Pass" — In-place "Become a Claw Rider" initiation modal over live 3D Unit 0 (warm.html?ride)
// Zero insider jargon: Cinematic golden-eagle hero + single painted Hex Avatar + SEAT #N · SOLANA + 𝕏 Link @handle
// Big-number value deck ($10 AI Credits · Run Claude, GPT & Gemini | + 5 $WARM · Prompt-to-Mine)
// Real mainnet checkout: X OAuth (/space-router/v1/x) + Stripe Card/Apple Pay (/space-router/v1/card) + inline 10 USDC Solana Pay QR (/space-router/v1/deposit + mint-wasm.mjs)

import { DEPOSIT_PATH, CARD_PATH, MIN_USD, termsOf, answerOf } from './dl-kit-deposit.mjs';
import { depositMessage } from './space-router-deposit.mjs';
import { X_PATH, X_BACK, X_AUTHORIZE, X_CLIENT_ID, X_SCOPES, xBackOf } from './space-router-x.mjs';
import { grantSignIn, sealGrantProof } from './space-router-grant.mjs';
import { encode58, seatSignIn, sealSeatProof } from './dl-direct-protocol.mjs';
import { load as loadMint, mint } from './mint-wasm.mjs';

const HERO_IMG = new URL('./assets/claw-riders-swarm.jpg', import.meta.url).href;
const FLASK_IMG = new URL('./assets/swarmtrace-flask.webp', import.meta.url).href;
const WARM_BONUS = 5;
const JSON_ = { 'content-type': 'application/json' };
const b64u = (b) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const sha256 = async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));

const CSS = `
.dl-cr-back{
  position:fixed;inset:0;z-index:2147483645;
  display:grid;place-items:center;padding:16px;
  background:rgba(4,2,9,.78);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  color:#fbf6ea;font:400 13px/1.4 "DM Sans",system-ui,sans-serif;
}
.dl-cr-back[hidden]{display:none!important}
.dl-cr-card{
  position:relative;display:flex;flex-direction:column;
  width:min(610px,94vw);max-height:94svh;overflow-y:auto;
  border-radius:24px;background:#0a0712;
  border:1.5px solid rgba(240,207,116,.64);
  box-shadow:0 36px 110px rgba(0,0,0,.92),0 0 64px rgba(240,207,116,.16);
  scrollbar-width:none;
}
.dl-cr-card::-webkit-scrollbar{display:none}
.dl-cr-hero{
  position:relative;height:242px;flex:none;
  background:#090612 center 16%/cover no-repeat;
}
.dl-cr-hero::after{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(8,5,14,.14) 0%,rgba(10,7,18,.12) 48%,rgba(10,7,18,.82) 84%,#0a0712 100%);
}
button.dl-cr-close{
  position:absolute;top:14px;right:14px;z-index:4;
  width:34px;height:34px;border-radius:50%;cursor:pointer;
  border:1.5px solid rgba(240,207,116,.55);background:rgba(10,7,18,.88)!important;color:#fbf6ea;
  font:600 19px/1 system-ui,sans-serif;display:grid;place-items:center;
  box-shadow:0 6px 20px rgba(0,0,0,.68);transition:border-color .15s,background .15s,transform .15s;
}
button.dl-cr-close:hover{border-color:#fff3c4;background:rgba(28,18,40,.96)!important;transform:scale(1.06)}
.dl-cr-body{
  position:relative;z-index:2;
  display:grid;gap:18px;padding:0 24px 22px;margin-top:-36px;
}
.dl-cr-id{
  display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:14px;
}
.dl-cr-hexbox{
  width:76px;height:84px;display:grid;place-items:center;flex:none;
  filter:drop-shadow(0 10px 24px rgba(0,0,0,.85)) drop-shadow(0 0 18px rgba(240,207,116,.44));
}
.dl-cr-hexbox canvas{width:76px;height:84px;display:block}
.dl-cr-head{display:grid;gap:6px;min-width:0}
.dl-cr-title{
  margin:0;font:italic 700 clamp(21px,3.1vw,27px)/1.05 "Gelasio",Georgia,serif;
  color:#fbf6ea;letter-spacing:-.01em;text-shadow:0 2px 16px rgba(0,0,0,.9);white-space:nowrap;
}
.dl-cr-seat{
  display:inline-flex;align-items:center;width:fit-content;padding:4px 11px;border-radius:999px;
  background:rgba(18,13,26,.94);border:1px solid rgba(240,207,116,.44);
  color:#f2d487;font:700 10.5px/1 ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;
}
button.dl-cr-x{
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  min-height:36px;padding:0 14px;border-radius:999px;cursor:pointer;white-space:nowrap;
  border:1px solid rgba(240,207,116,.38);background:rgba(16,11,24,.94)!important;color:#f7ead0;
  font:700 12px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.02em;
  transition:border-color .15s,background .15s;
}
button.dl-cr-x:hover{border-color:#f0cf74;background:rgba(30,20,42,.96)!important}
button.dl-cr-x.done{border-color:rgba(134,239,172,.58);color:#86efac;cursor:default}

.dl-cr-deck{
  display:grid;grid-template-columns:1fr 1px 1fr;align-items:center;
  padding:20px 14px;border-radius:18px;
  background:linear-gradient(180deg,rgba(24,18,36,.84),rgba(13,9,22,.96));
  border:1px solid rgba(240,207,116,.32);
  box-shadow:inset 0 1px 0 rgba(255,244,196,.1),0 12px 30px rgba(0,0,0,.45);
}
.dl-cr-divider{width:1px;height:74px;background:linear-gradient(180deg,transparent,rgba(240,207,116,.42),transparent)}
.dl-cr-col{
  display:grid;justify-items:center;align-content:center;gap:5px;padding:0 10px;text-align:center;
}
.dl-cr-big{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;
  font:800 clamp(24px,3.6vw,33px)/1 "DM Sans",system-ui,sans-serif;letter-spacing:-.02em;
  color:#fffdf6;font-variant-numeric:tabular-nums;
}
.dl-cr-big.gold{
  color:#f5cf6e;text-shadow:0 0 24px rgba(245,207,110,.34);
}
.dl-cr-flask{
  width:34px;height:34px;object-fit:contain;border-radius:50%;flex:none;
  filter:drop-shadow(0 0 12px rgba(244,186,62,.62));
}
.dl-cr-sub{
  margin-top:3px;color:#fbf6ea;font:700 14px/1.2 "DM Sans",system-ui,sans-serif;
}
.dl-cr-hint{
  color:rgba(232,216,184,.72);font:500 12px/1.25 "DM Sans",system-ui,sans-serif;
}

.dl-cr-actions{
  display:grid;grid-template-columns:1.65fr 1fr;gap:12px;align-items:stretch;
}
button.dl-cr-cta{
  min-height:52px;padding:0 20px;border-radius:999px;border:0;cursor:pointer;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  background:linear-gradient(90deg,#b81d34 0%,#db5432 42%,#eb9c38 76%,#f5d16c 100%)!important;
  color:#fffdf6;font:800 15px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.01em;
  box-shadow:0 12px 34px rgba(207,35,56,.42),inset 0 1px 0 rgba(255,250,220,.45);
  transition:transform .14s,filter .14s;
}
button.dl-cr-cta:hover{transform:translateY(-1px);filter:brightness(1.06)}
button.dl-cr-cta:disabled{opacity:.55;cursor:wait;transform:none}
button.dl-cr-cta.is-paused{background:rgba(240,207,116,.10)!important;border:1px solid rgba(240,207,116,.38);color:#e9d59c;box-shadow:none;opacity:.92;cursor:not-allowed;transform:none}
button.dl-cr-usdc:disabled{opacity:.52;cursor:not-allowed;transform:none}
button.dl-cr-usdc{
  min-height:52px;padding:0 16px;border-radius:999px;cursor:pointer;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  border:1.5px solid rgba(240,207,116,.56);background:rgba(16,11,24,.94)!important;color:#fbf6ea;
  font:800 15px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.02em;
  transition:border-color .15s,background .15s,transform .14s;
}
button.dl-cr-usdc:hover,button.dl-cr-usdc[aria-expanded="true"]{
  border-color:#fff2b8;background:rgba(28,19,42,.98)!important;transform:translateY(-1px);
}
.dl-cr-sol-ico{width:18px;height:18px;display:block;flex:none}

.dl-cr-usdc-tray{
  display:grid;grid-template-columns:auto 1fr;align-items:center;gap:14px;
  padding:14px;border-radius:16px;
  background:rgba(16,12,24,.96);border:1px solid rgba(240,207,116,.38);
}
.dl-cr-usdc-tray[hidden]{display:none!important}
.dl-cr-qr{
  width:108px;height:108px;padding:6px;border-radius:12px;background:#fff;
  display:grid;place-items:center;box-sizing:border-box;
}
.dl-cr-qr canvas{width:96px;height:96px;display:block;image-rendering:pixelated}
.dl-cr-usdc-info{display:grid;gap:8px;min-width:0}
.dl-cr-usdc-label{
  color:#f5da88;font:700 11px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.1em;text-transform:uppercase;
}
button.dl-cr-addr{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  padding:8px 12px;border-radius:10px;cursor:pointer;
  border:1px solid rgba(240,207,116,.34);background:rgba(8,6,14,.92)!important;color:#fbf6ea;
  font:600 12px/1 ui-monospace,Menlo,monospace;
}
button.dl-cr-addr b{
  padding:4px 8px;border-radius:999px;background:rgba(240,207,116,.2);color:#f7e2a4;
  font:700 10px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.08em;
}
.dl-cr-watch{
  display:inline-flex;align-items:center;gap:7px;
  color:rgba(240,224,186,.86);font:500 12px/1.2 "DM Sans",system-ui,sans-serif;
}
.dl-cr-dot{width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 10px #4ade80}

.dl-cr-foot{
  margin:0;text-align:center;color:rgba(236,216,172,.78);
  font:500 12px/1.3 "DM Sans",system-ui,sans-serif;
}
.dl-cr-say{
  min-height:0;margin:0;text-align:center;color:#f5d57e;
  font:600 12px/1.3 "DM Sans",system-ui,sans-serif;
}
.dl-cr-say:empty{display:none}

@media(max-width:560px){
  .dl-cr-hero{height:184px}
  .dl-cr-body{padding:0 16px 18px;gap:14px}
  .dl-cr-id{grid-template-columns:auto 1fr;gap:10px}
  button.dl-cr-x{grid-column:1 / -1;justify-self:start}
  .dl-cr-deck{grid-template-columns:1fr;gap:14px;padding:16px 12px}
  .dl-cr-divider{width:80%;height:1px;justify-self:center;background:linear-gradient(90deg,transparent,rgba(240,207,116,.42),transparent)}
  .dl-cr-actions{grid-template-columns:1fr}
}
`;

function ensureStyles(doc) {
  let st = doc.getElementById('dl-claw-rider-css');
  if (!st) {
    st = doc.createElement('style');
    st.id = 'dl-claw-rider-css';
    doc.head.append(st);
  }
  st.textContent = CSS;
}

// Reuse exact same IndexedDB flask wallet ('dl-tank') as dl-kit-deposit.js so Space Router grants & seats unify seamlessly
function store(win, mode, fn) {
  return new Promise((ok, no) => {
    const r = win.indexedDB.open('dl-tank', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('k');
    r.onerror = () => no(r.error);
    r.onsuccess = () => {
      const db = r.result;
      const q = fn(db.transaction('k', mode).objectStore('k'));
      q.onsuccess = () => { db.close(); ok(q.result); };
      q.onerror = () => { db.close(); no(q.error); };
    };
  });
}

async function flaskOf(win) {
  let pair = await store(win, 'readonly', (s) => s.get('pair')).catch(() => null);
  if (!pair?.privateKey) {
    pair = await win.crypto.subtle.generateKey('Ed25519', false, ['sign', 'verify']); // classical: Solana L1 flask wallet requires Ed25519
    await store(win, 'readwrite', (s) => s.put(pair, 'pair')).catch(() => 0);
  }
  const pub = new Uint8Array(await win.crypto.subtle.exportKey('raw', pair.publicKey));
  return { pair, address: encode58(pub) };
}

async function proofOf(win, flask) {
  const text = seatSignIn({ host: win.location.host, origin: win.location.origin, address: flask.address, at: Date.now() });
  const sig = new Uint8Array(await win.crypto.subtle.sign('Ed25519', flask.pair.privateKey, new TextEncoder().encode(text))); // classical: Solana L1 seat proof requires Ed25519
  return sealSeatProof(text, sig);
}

function drawHexCanvas(cv, faceImg) {
  if (!cv) return;
  const g = cv.getContext('2d');
  const w = cv.width, h = cv.height, cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.44;
  g.clearRect(0, 0, w, h);
  const path = (rad) => {
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i * (Math.PI / 3) - Math.PI / 2;
      if (i) g.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      else g.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
    }
    g.closePath();
  };
  path(r);
  g.fillStyle = '#140c24';
  g.fill();
  if (faceImg) {
    g.save(); path(r * 0.92); g.clip();
    const sw = faceImg.width || 512, sh = faceImg.height || 512;
    g.drawImage(faceImg, 0, 0, sw, sh, cx - r, cy - r, r * 2, r * 2);
    g.restore();
  }
  const rim = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  rim.addColorStop(0, '#fff7cf'); rim.addColorStop(0.5, '#e8b648'); rim.addColorStop(1, '#fff3bf');
  path(r); g.lineWidth = Math.max(3, r * 0.09); g.strokeStyle = rim; g.stroke();
}

async function drawRealQrCanvas(cv, text) {
  await loadMint();
  const qr = mint.encodeQr(text, 'M');
  const quiet = 2, total = qr.n + quiet * 2;
  cv.width = cv.height = total * 4;
  const g = cv.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = '#09060d';
  for (let r = 0; r < qr.n; r++) {
    for (let c = 0; c < qr.n; c++) {
      if (qr.isDark(r, c)) g.fillRect((c + quiet) * 4, (r + quiet) * 4, 4, 4);
    }
  }
}

export function mountClawRiderModal({ win = window, doc = document, host = doc.body } = {}) {
  ensureStyles(doc);
  let el = null, watchId = 0, busy = false, flask = null, terms = null, cardInfo = null, xHandle = null;
  let onMintedCb = null;

  function stopWatch() {
    if (watchId) { win.clearInterval(watchId); watchId = 0; }
  }

  function close() {
    stopWatch();
    if (el) el.hidden = true;
  }

  function build() {
    if (el) return el;
    el = doc.createElement('div');
    el.className = 'dl-cr-back';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Become a Claw Rider');
    el.hidden = true;
    el.innerHTML = `
      <div class="dl-cr-card">
        <div class="dl-cr-hero" style="background-image:url('${HERO_IMG}')">
          <button type="button" class="dl-cr-close" aria-label="Close">×</button>
        </div>
        <div class="dl-cr-body">
          <div class="dl-cr-id">
            <div class="dl-cr-hexbox"><canvas data-cr-hex width="152" height="168"></canvas></div>
            <div class="dl-cr-head">
              <h2 class="dl-cr-title">Become a Claw Rider</h2>
              <span class="dl-cr-seat" data-cr-seat>SEAT #9 · SOLANA</span>
            </div>
            <button type="button" class="dl-cr-x" data-cr-x>𝕏 Link @handle</button>
          </div>
          <div class="dl-cr-deck">
            <div class="dl-cr-col">
              <div class="dl-cr-big">$${MIN_USD}</div>
              <div class="dl-cr-sub">AI Credits</div>
              <div class="dl-cr-hint">Run Claude, GPT &amp; Gemini</div>
            </div>
            <div class="dl-cr-divider" aria-hidden="true"></div>
            <div class="dl-cr-col">
              <div class="dl-cr-big gold">+ ${WARM_BONUS} $WARM <img class="dl-cr-flask" src="${FLASK_IMG}" alt=""></div>
              <div class="dl-cr-sub">Prompt-to-Mine</div>
              <div class="dl-cr-hint">Earn as you spend $${MIN_USD}</div>
            </div>
          </div>
          <div class="dl-cr-actions">
            <button type="button" class="dl-cr-cta" data-cr-pay>Pay $${MIN_USD} · Pay / Card</button>
            <button type="button" class="dl-cr-usdc" data-cr-usdc-btn aria-expanded="false">
              <svg class="dl-cr-sol-ico" viewBox="0 0 24 24" aria-hidden="true">
                <defs><linearGradient id="crsol" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00FFA3"/><stop offset="100%" stop-color="#DC1FFF"/></linearGradient></defs>
                <path d="M5 16.5L7.6 14H19L16.4 16.5H5Z" fill="url(#crsol)"/>
                <path d="M5 7.5L7.6 5H19L16.4 7.5H5Z" fill="url(#crsol)"/>
                <path d="M19 12L16.4 9.5H5L7.6 12H19Z" fill="url(#crsol)"/>
              </svg>
              <span>${MIN_USD} USDC</span>
            </button>
          </div>
          <div class="dl-cr-usdc-tray" data-cr-usdc-tray hidden>
            <div class="dl-cr-qr"><canvas data-cr-qr></canvas></div>
            <div class="dl-cr-usdc-info">
              <span class="dl-cr-usdc-label">Send ${MIN_USD} USDC · Solana Pay</span>
              <button type="button" class="dl-cr-addr" data-cr-addr><span>…</span><b>COPY</b></button>
              <span class="dl-cr-watch"><i class="dl-cr-dot"></i><span data-cr-watch-txt>Watching Solana mainnet…</span></span>
            </div>
          </div>
          <p class="dl-cr-say" data-cr-say role="status"></p>
          <p class="dl-cr-foot">100% of your $${MIN_USD} loads straight into your AI credits — zero mint fee.</p>
        </div>
      </div>
    `;
    host.append(el);
    el.querySelector('.dl-cr-close').addEventListener('click', close);
    el.addEventListener('click', (e) => { if (e.target === el) close(); });

    const xBtn = el.querySelector('[data-cr-x]');
    const payBtn = el.querySelector('[data-cr-pay]');
    const usdcBtn = el.querySelector('[data-cr-usdc-btn]');
    const usdcTray = el.querySelector('[data-cr-usdc-tray]');
    const addrBtn = el.querySelector('[data-cr-addr]');
    const sayEl = el.querySelector('[data-cr-say]');

    const say = (t) => { if (sayEl) sayEl.textContent = t || ''; };

    xBtn.addEventListener('click', async () => {
      if (xHandle) return;
      try {
        const verifier = b64u(win.crypto.getRandomValues(new Uint8Array(32)));
        const state = b64u(win.crypto.getRandomValues(new Uint8Array(16)));
        win.sessionStorage?.setItem('dl-x', JSON.stringify({ state, verifier }));
        win.sessionStorage?.setItem('dl-ride-x-back', '1');
        const u = new URL(X_AUTHORIZE);
        for (const [k, v] of Object.entries({
          response_type: 'code',
          client_id: X_CLIENT_ID,
          redirect_uri: win.location.origin + X_BACK,
          scope: X_SCOPES,
          state,
          code_challenge: b64u(await sha256(verifier)),
          code_challenge_method: 'S256',
        })) u.searchParams.set(k, v);
        win.location.assign(u.href);
      } catch {
        say('Could not start X sign-in.');
      }
    });

    payBtn.addEventListener('click', async () => {
      if (busy) return;
      if (!xHandle) {
        say('Link your X @handle first so your seat binds to your identity.');
        xBtn.focus?.();
        return;
      }
      busy = true;
      payBtn.disabled = true;
      say('Opening Stripe checkout…');
      try {
        flask ||= await flaskOf(win);
        const r = await win.fetch(CARD_PATH, {
          method: 'POST',
          headers: { ...JSON_, 'x-seat': await proofOf(win, flask) },
          body: JSON.stringify({ back: `${win.location.origin}/app/warm.html?ride&claw=1` }),
          cache: 'no-store',
        });
        const j = await r.json().catch(() => null);
        if (j?.her) {
          await store(win, 'readwrite', (s) => s.put(j.her.signature, 'paid')).catch(() => 0);
          close();
          onMintedCb?.({ signature: j.her.signature, n: j.her.n || 1, x: xHandle });
          return;
        }
        if (typeof j?.url === 'string') {
          win.location.assign(j.url);
          return;
        }
        say(j?.error?.message || 'Card checkout unavailable — try 10 USDC on Solana.');
      } catch {
        say('Network error — try again.');
      } finally {
        busy = false;
        payBtn.disabled = false;
      }
    });

    usdcBtn.addEventListener('click', async () => {
      const opening = usdcTray.hidden;
      usdcTray.hidden = !opening;
      usdcBtn.setAttribute('aria-expanded', String(opening));
      if (!opening) { stopWatch(); return; }
      try {
        flask ||= await flaskOf(win);
        if (!terms) {
          const r = await win.fetch(DEPOSIT_PATH, { cache: 'no-store' });
          terms = termsOf(r.status, await r.json().catch(() => null));
        }
        if (!terms?.mint) { say('Solana deposit paused.'); return; }
        const uri = `solana:${flask.address}?amount=${MIN_USD}&spl-token=${terms.mint}`;
        await drawRealQrCanvas(el.querySelector('[data-cr-qr]'), uri);
        addrBtn.querySelector('span').textContent = `${flask.address.slice(0, 6)}…${flask.address.slice(-6)}`;
        addrBtn.dataset.full = flask.address;
        startSolanaWatch(say);
      } catch {
        say('Could not load Solana Pay QR.');
      }
    });

    addrBtn.addEventListener('click', async () => {
      const full = addrBtn.dataset.full || flask?.address;
      if (!full) return;
      try { await win.navigator?.clipboard?.writeText?.(full); } catch { /* ignore */ }
      addrBtn.querySelector('b').textContent = '✓ COPIED';
      win.setTimeout(() => { addrBtn.querySelector('b').textContent = 'COPY'; }, 2000);
    });

    return el;
  }

  function startSolanaWatch(say) {
    stopWatch();
    const watchTxt = el?.querySelector('[data-cr-watch-txt]');
    let relaying = false;
    const poll = async () => {
      if (relaying || !flask || !terms || doc.hidden) return;
      try {
        const held = await win.fetch(`${DEPOSIT_PATH}?flask=${flask.address}`, { cache: 'no-store' }).then((r) => r.json(), () => null);
        const usd = Number(held?.amount) / 1e6;
        if (!(usd >= MIN_USD) || !held?.blockhash) return;
        relaying = true;
        if (watchTxt) watchTxt.textContent = 'Confirming on Solana…';
        const mine = { owner: flask.address, source: held.source, amount: held.amount, blockhash: held.blockhash, ...(held.price == null ? {} : { price: held.price }) };
        const msg = held.message
          ? Uint8Array.from(atob(held.message), (c) => c.charCodeAt(0))
          : depositMessage({ payer: flask.address, fee: terms.fee, source: held.source, treasury: terms.treasury, mint: terms.mint, amount: held.amount, blockhash: held.blockhash, price: held.price });
        const sig = encode58(new Uint8Array(await win.crypto.subtle.sign('Ed25519', flask.pair.privateKey, msg))); // classical: Solana L1 deposit tx requires Ed25519
        const sent = (await (await win.fetch(DEPOSIT_PATH, { method: 'POST', headers: JSON_, body: JSON.stringify({ relay: { ...mine, signature: sig } }), cache: 'no-store' })).json())?.signature;
        if (typeof sent !== 'string') throw new Error('relay failed');
        for (let i = 0; i < 30; i++) {
          const r = await win.fetch(DEPOSIT_PATH, { method: 'POST', headers: JSON_, body: JSON.stringify({ signature: sent }), cache: 'no-store' });
          const b = await r.json().catch(() => null);
          const a = answerOf(r.status === 409 ? 200 : r.status, b);
          if (a.ok) {
            stopWatch();
            const finalSig = b?.hexagon || sent;
            await store(win, 'readwrite', (s) => s.put(finalSig, 'paid')).catch(() => 0);
            close();
            onMintedCb?.({ signature: finalSig, n: b?.n || 1, x: xHandle });
            return;
          }
          if (!a.again) break;
          await new Promise((ok) => win.setTimeout(ok, 3000));
        }
        relaying = false;
      } catch {
        relaying = false;
        say('Waiting for Solana confirmation…');
      }
    };
    watchId = win.setInterval(poll, 3200);
    void poll();
  }

  async function exchangeXIfReturned(say) {
    const back = xBackOf(win.location.hash);
    if (!back) return null;
    try { win.history?.replaceState?.(null, '', win.location.pathname + win.location.search); } catch { /* ignore */ }
    const asked = (() => { try { return JSON.parse(win.sessionStorage?.getItem('dl-x') || 'null'); } catch { return null; } })();
    try { win.sessionStorage?.removeItem('dl-x'); win.sessionStorage?.removeItem('dl-ride-x-back'); } catch { /* ignore */ }
    if (back === 'no' || asked?.state !== back.state) { say('X sign-in cancelled — try again.'); return null; }
    try {
      const hashHex = [...await sha256(asked.verifier)].map((b) => b.toString(16).padStart(2, '0')).join('');
      const text = grantSignIn({ host: win.location.host, origin: win.location.origin, address: flask.address, x: true, key: hashHex });
      const proof = sealGrantProof(text, new Uint8Array(await win.crypto.subtle.sign('Ed25519', flask.pair.privateKey, new TextEncoder().encode(text)))); // classical: Solana L1 grant proof requires Ed25519
      const r = await win.fetch(X_PATH, { method: 'POST', headers: JSON_, body: JSON.stringify({ code: back.code, verifier: asked.verifier, proof }), cache: 'no-store' });
      const j = await r.json().catch(() => null);
      if (r.ok && typeof j?.handle === 'string') {
        await store(win, 'readwrite', (s) => s.put(j.handle, 'x')).catch(() => 0);
        return j.handle;
      }
      say(j?.error?.message || 'X sign-in failed — try again.');
    } catch {
      say('X sign-in failed — try again.');
    }
    return null;
  }

  async function pollStripeSession(sessionId, say) {
    say('Confirming your $10 Stripe deposit…');
    for (let i = 0; i < 25; i++) {
      const j = await win.fetch(`${CARD_PATH}?session=${encodeURIComponent(sessionId)}`, { cache: 'no-store' }).then((r) => r.json(), () => null);
      if (j?.paid && j?.signature) {
        await store(win, 'readwrite', (s) => s.put(j.signature, 'paid')).catch(() => 0);
        close();
        onMintedCb?.({ signature: j.signature, n: j.n || 1, x: xHandle });
        return true;
      }
      await new Promise((ok) => win.setTimeout(ok, 2000));
    }
    say('Paid on Stripe — refreshing your credits shortly.');
    return false;
  }

  async function open({ faceImg = null, seatNum = null, onMinted = null } = {}) {
    build();
    onMintedCb = onMinted;
    el.hidden = false;
    drawHexCanvas(el.querySelector('[data-cr-hex]'), faceImg);
    const seatEl = el.querySelector('[data-cr-seat]');
    if (seatEl && seatNum) seatEl.textContent = `SEAT #${seatNum} · SOLANA`;

    const xBtn = el.querySelector('[data-cr-x]');
    const sayEl = el.querySelector('[data-cr-say]');
    const say = (t) => { if (sayEl) sayEl.textContent = t || ''; };
    say('');

    const setHandle = (h) => {
      xHandle = h || null;
      if (xHandle) {
        xBtn.textContent = `✓ ${xHandle}`;
        xBtn.classList.add('done');
        xBtn.disabled = true;
      } else {
        xBtn.textContent = '𝕏 Link @handle';
        xBtn.classList.remove('done');
        xBtn.disabled = false;
      }
    };

    try {
      flask ||= await flaskOf(win);
      const returnedX = await exchangeXIfReturned(say);
      if (returnedX) setHandle(returnedX);
      void loadMint().catch(() => {});

      const q = new URLSearchParams(win.location.search);
      const cardSess = /^cs_(test|live)_[A-Za-z0-9]{10,200}$/.exec(q.get('card') || '')?.[0] || null;
      if (cardSess) {
        void pollStripeSession(cardSess, say);
        return;
      }

      const r = await win.fetch(CARD_PATH, { headers: { 'x-seat': await proofOf(win, flask) }, cache: 'no-store' }).catch(() => null);
      cardInfo = r?.ok ? await r.json().catch(() => null) : null;
      const payBtn = el.querySelector('[data-cr-pay]');
      const usdcBtn = el.querySelector('[data-cr-usdc-btn]');
      const footEl = el.querySelector('.dl-cr-foot');
      const isPaused = Boolean(cardInfo?.paused || cardInfo?.card === false);
      if (payBtn) {
        payBtn.disabled = isPaused;
        payBtn.classList.toggle('is-paused', isPaused);
        payBtn.textContent = isPaused ? 'Payments Paused · Devnet' : `Pay $${MIN_USD} · Pay / Card`;
      }
      if (usdcBtn) {
        usdcBtn.disabled = isPaused;
        const lbl = usdcBtn.querySelector('span');
        if (lbl) lbl.textContent = isPaused ? 'Mainnet Soon' : `${MIN_USD} USDC`;
      }
      if (footEl) {
        footEl.textContent = isPaused
          ? `Currently on Solana Devnet — $${MIN_USD} Card & USDC payments open at mainnet launch.`
          : `100% of your $${MIN_USD} loads straight into your AI credits — zero mint fee.`;
      }
      if (cardInfo?.x) setHandle(cardInfo.x);
      else if (!returnedX) {
        const keptX = await store(win, 'readonly', (s) => s.get('x')).catch(() => null);
        if (keptX) setHandle(keptX);
      }
      if (cardInfo?.her?.signature) {
        await store(win, 'readwrite', (s) => s.put(cardInfo.her.signature, 'paid')).catch(() => 0);
        close();
        onMintedCb?.({ signature: cardInfo.her.signature, n: cardInfo.her.n || 1, x: xHandle });
      }
    } catch {
      /* keep modal interactive */
    }
  }

  return { open, close };
}
