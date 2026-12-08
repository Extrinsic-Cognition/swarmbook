// dl-warm-molecule.mjs: PROMPT-2-MINE — Grandiose Dyson-Scale Cosmic Molecular Arena + Fantasia Cinema + Ride Symmetry
// - Full-bleed feathered Dyson galaxy depth field (galaxy-desktop-still.jpg) + 120-cell additive hex resonance lattice
// - Outward crimson-gold $WARM wavefronts (exact red-side inverse of Stake's inward blue $POOL waves in pantheon.mjs)
// - 6 REAL live spinning 3D Solana Goldberg polyhedra (SwarmGovEngine canvases) orbiting on an elliptical 3D cosmic plane
// - Curved additive Bezier plasma conduits, cyan Snowtrace IP shockwaves, MMO radial $WARM XP circumference ring & subtle rising +$WARM sparks
// - Clickable Fantasia / Mothership cinema theater (real galaxy-desktop.mp4 + fantasia-soundtrack.m4a)

import { load as loadMintWasm, mint } from './mint-wasm.mjs';
const RIDE_COOKIE = 'am-ride=1';
const SIGNS = ['♈\uFE0E', '♉\uFE0E', '♊\uFE0E', '♋\uFE0E', '♌\uFE0E', '♍\uFE0E', '♎\uFE0E', '♏\uFE0E', '♐\uFE0E', '♑\uFE0E', '♒\uFE0E', '♓\uFE0E'];
const GALAXY_STILL = new URL('./warm-media/film-mothership-1/galaxy-desktop-still.jpg', import.meta.url).href;
const FANTASIA_VIDEO_DESKTOP = new URL('./warm-media/film-mothership-1/galaxy-desktop.mp4?v=film-mothership-1', import.meta.url).href;
const FANTASIA_VIDEO_MOBILE = new URL('./warm-media/film-mothership-1/galaxy-mobile.mp4?v=film-mothership-1', import.meta.url).href;
const FANTASIA_AUDIO = new URL('./warm-media/fantasia-1/fantasia-soundtrack.m4a?v=audio-carry-1', import.meta.url).href;

export function hasSeenRide(doc = document) {
  try {
    return /(?:^|;\s*)am-ride=1(?:;|$)/.test(String(doc?.cookie ?? ''));
  } catch {
    return false;
  }
}

export function markRideSeen(doc = document) {
  try {
    doc.cookie = `${RIDE_COOKIE}; max-age=31536000; path=/; samesite=lax`;
  } catch { /* stand-in document */ }
}

const CSS = `
/* Silky-smooth native scrolling on settled Ride (beats warm-layout.css scroll-snap-type:y mandatory,
   warm.css 1020px min-height, and dl-space-router.js html[data-on-track] overflow:hidden!important) */
html[data-ride-settled][data-hexagon],
html[data-ride-settled][data-on-track]{
  scroll-snap-type:none!important;
  scroll-behavior:smooth;
  overflow-x:hidden!important;
  overflow-y:auto!important;
  overscroll-behavior:auto!important;
  height:auto!important;
  min-height:100svh!important;
  background:#0e0811!important;
}
html[data-ride-settled][data-hexagon] body,
html[data-ride-settled][data-on-track] body{
  overflow-x:hidden!important;
  overflow-y:visible!important;
  overscroll-behavior:auto!important;
  height:auto!important;
  min-height:100svh!important;
  background:#0e0811!important;
}
html[data-ride-settled][data-ride-locked],
html[data-ride-settled][data-ride-locked] body{
  overflow:hidden!important;
  height:100svh!important;
  max-height:100svh!important;
}
html[data-ride-settled][data-ride-locked] #genesis{display:none!important}
html[data-ride-painting],html[data-ride-painting] body{overflow:hidden!important}
html[data-ride-painting] .mint-site-bar{opacity:0!important;visibility:hidden!important;pointer-events:none!important}
html[data-ride-settled] main{display:block!important;position:relative!important;z-index:2!important}
html[data-ride-settled] #genesis{
  min-height:100svh!important;
  height:100svh!important;
  position:relative!important;
  overflow:hidden!important;
  background:transparent!important;
}
html[data-ride-settled][data-ride-top] #genesis{
  border-top:1px solid rgba(240,207,116,.14);
  scroll-margin-top:0;
}
html[data-ride-settled] #oath-sphere{position:relative!important;height:100%!important}
html[data-ride-settled] #genesis .hero-copy{scroll-snap-align:none!important;scroll-snap-stop:normal!important}
html[data-ride-settled] #genesis-sphere{touch-action:pan-y!important}
html[data-ride-settled] .mint-site-bar{position:absolute!important;top:20px!important}

/* Cinema Skip › pill during painter */
button.dl-ride-skip{
  position:fixed;right:20px;top:18px;z-index:2147483647;
  min-height:40px;padding:0 16px;
  border:1px solid rgba(240,207,116,.72);border-radius:999px;
  background:rgba(14,10,16,.92)!important;color:#f0cf74;
  font:600 12px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;
  cursor:pointer;transition:opacity .25s,transform .2s;
}
button.dl-ride-skip:hover{background:rgba(240,207,116,.2)!important;color:#fff5c8}
button.dl-ride-skip[hidden]{display:none!important}

/* PROMPT-2-MINE — Grandiose cosmic Dyson expanse */
.dl-warm-mol{
  position:relative;z-index:8;
  width:100%;margin:0 auto;
  padding:56px 0 68px;
  scroll-margin-top:20px;
  color:#eef6fa;
  font:400 14px/1.5 "DM Sans",system-ui,sans-serif;
  display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;gap:10px;
  background:transparent;
  overflow:hidden;
}
.dl-warm-mol.is-top{padding-top:70px;padding-bottom:16px;min-height:100svh;align-content:center}

/* Full-bleed feathered Dyson galaxy depth backdrop (real galaxy-desktop-still.jpg) */
.dl-mol-backdrop{
  position:absolute;inset:0;height:min(860px,100%);pointer-events:none;z-index:-1;
  background:
    radial-gradient(ellipse 72% 52% at 50% 42%,rgba(240,207,116,.12),rgba(140,14,30,.12) 44%,transparent 78%),
    url("${GALAXY_STILL}") center 62% / cover no-repeat;
  opacity:.42;
  mix-blend-mode:lighten;
  -webkit-mask-image:linear-gradient(to bottom,rgba(0,0,0,.35) 0%,#000 22%,#000 68%,transparent 100%);
  mask-image:linear-gradient(to bottom,rgba(0,0,0,.35) 0%,#000 22%,#000 68%,transparent 100%);
}
.dl-warm-mol:not(.is-top){border-top:1px solid rgba(240,207,116,.16)}

/* Brand plate — exact crimson-gold mirror of Stake's blue SWARMBOOK plate */
.dl-mol-brand{position:relative;z-index:2;display:grid;justify-items:center;gap:8px;text-align:center;padding:0 16px}
.dl-mol-soc{margin:0;color:#c4a365;font:600 11.5px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.42em;text-indent:.42em;text-transform:uppercase}
.dl-mol-plate{position:relative;isolation:isolate;display:grid;justify-items:center;margin:0;font-size:clamp(34px,5.8vw,64px);line-height:1}
.dl-mol-name{
  position:relative;display:inline-block;
  font:italic 700 1em/.92 "Gelasio",Georgia,serif;letter-spacing:.02em;text-transform:uppercase;white-space:nowrap;
  color:#fbf6ea;-webkit-text-stroke:1.8px #0b0709;paint-order:stroke fill;
  text-shadow:-1px 0 rgba(255,36,56,.35),1px 0 rgba(80,220,255,.3),0 6px 28px rgba(0,0,0,.85);
  transform:skewX(-10deg);
}
.dl-mol-slash{
  position:absolute;z-index:-1;left:-.42em;right:-.42em;top:.52em;height:.58em;
  transform:translateY(-50%) skewY(-4deg);
  background:linear-gradient(90deg,transparent,rgba(140,14,30,.92) 14%,rgba(201,161,74,.92) 50%,rgba(140,14,30,.92) 86%,transparent);
}
.dl-mol-stamp{
  margin-top:.38em;color:#f0cf74;
  font:700 12px/1.2 "Gelasio",Georgia,serif;letter-spacing:.34em;text-indent:.34em;text-transform:uppercase;
  text-shadow:0 1px 4px #000;
}

/* Expansive full-stage cosmic Dyson arena */
.dl-mol-stage{
  position:relative;z-index:2;
  width:min(1160px,100%);
  height:min(500px,calc(100svh - 292px));
  min-height:360px;
}
.dl-mol-stage canvas{width:100%;height:100%;display:block;cursor:pointer;touch-action:pan-y}

/* Clean action dock directly under the flask — CTA visible cleanly inside 100svh */
.dl-mol-dock{
  position:relative;z-index:3;
  display:grid;justify-items:center;gap:10px;
  width:min(680px,100%);
  margin-top:-12px;padding:0 16px;
}
.dl-mol-stage-bar{
  display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 16px;
}
button.dl-mol-film-btn{
  display:inline-flex;align-items:center;gap:8px;
  min-height:34px;padding:0 15px;border-radius:999px;cursor:pointer;
  border:1px solid rgba(240,207,116,.44);
  background:rgba(14,8,17,.92)!important;color:#f0cf74;
  font:600 11px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;
  transition:border-color .16s,background .16s,transform .16s;
}
button.dl-mol-film-btn:hover{border-color:#fff3c4;background:rgba(240,207,116,.16)!important;color:#fff6d6;transform:translateY(-1px)}
.dl-mol-stage-note{
  color:rgba(184,198,212,.74);
  font:600 10.5px/1.2 "DM Sans",system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;
  text-align:center;
}
button.dl-mol-cta-primary{
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  width:min(420px,100%);min-height:52px;padding:0 28px;border-radius:999px;cursor:pointer;
  border:0;
  background:linear-gradient(135deg,#cf2338 0%,#e58b28 62%,#f3cf72 100%)!important;
  color:#fbf6ea;
  font:700 15.5px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.04em;
  box-shadow:0 12px 32px rgba(207,35,56,.34);
  transition:transform .16s ease,filter .16s ease;
}
button.dl-mol-cta-primary:hover,button.dl-mol-cta-primary:focus-visible{filter:brightness(1.07);transform:translateY(-1px);outline:0}

/* Fantasia Cinema Theater Modal */
.dl-fantasia-modal{
  position:fixed;inset:0;z-index:2147483645;
  display:grid;place-items:center;padding:20px;
  background:rgba(4,2,7,.9);backdrop-filter:blur(10px);
}
.dl-fantasia-modal[hidden]{display:none!important}
.dl-fantasia-box{
  position:relative;display:grid;justify-items:center;gap:12px;
  width:min(1160px,94vw);
}
.dl-fantasia-frame{
  position:relative;width:100%;max-height:calc(100svh - 110px);aspect-ratio:16/9;
  border-radius:12px;overflow:hidden;
  border:1px solid rgba(240,207,116,.55);background:#07040a;
  box-shadow:0 32px 96px rgba(0,0,0,.85);
}
.dl-fantasia-frame video{width:100%;height:100%;display:block;object-fit:contain}
.dl-fantasia-bar{display:flex;align-items:center;gap:10px}
button.dl-fantasia-ctrl{
  min-height:36px;padding:0 16px;border-radius:999px;cursor:pointer;
  border:1px solid rgba(240,207,116,.52);background:rgba(16,10,20,.9)!important;color:#f0cf74;
  font:600 11.5px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;
}
button.dl-fantasia-ctrl:hover{background:rgba(240,207,116,.18)!important;color:#fff6d6}

@media (max-width:600px){
  .dl-warm-mol{padding:32px 0 36px;gap:8px}
  .dl-warm-mol.is-top{padding-top:76px;padding-bottom:28px}
  .dl-mol-plate{font-size:min(34px,calc((100vw - 44px) / 10.6))}
  .dl-mol-stamp{font-size:10px;letter-spacing:.26em}
  .dl-mol-stage{height:385px;min-height:365px}
  .dl-mol-dock{margin-top:-4px;gap:10px}
}
`;

function ensureStyles(doc) {
  let st = doc.getElementById('dl-warm-mol-css');
  if (!st) {
    st = doc.createElement('style');
    st.id = 'dl-warm-mol-css';
    st.textContent = CSS;
  }
  doc.head.append(st);
}

export function mountRideSkip({ doc = document, onSkip } = {}) {
  if (!doc?.head || !doc?.body) return { show() {}, hide() {}, remove() {} };
  ensureStyles(doc);
  doc.documentElement.dataset.ridePainting = '';
  doc.querySelector('.dl-ride-skip')?.remove();
  const btn = doc.createElement('button');
  btn.type = 'button';
  btn.className = 'dl-ride-skip';
  btn.textContent = 'Skip ›';
  btn.setAttribute('aria-label', 'Skip painting and view Unit 0');
  btn.addEventListener('click', () => {
    btn.hidden = true;
    delete doc.documentElement.dataset.ridePainting;
    markRideSeen(doc);
    onSkip?.();
  });
  doc.body.append(btn);
  return {
    show() { btn.hidden = false; doc.documentElement.dataset.ridePainting = ''; },
    hide() { btn.hidden = true; delete doc.documentElement.dataset.ridePainting; },
    remove() { btn.remove(); delete doc.documentElement.dataset.ridePainting; },
  };
}

const DEFAULT_WISHES = [
  { id: 'w1', name: 'Unit 0 · Genesis', bonded: true, sign: SIGNS[0], seats: 0, rung: 0, canvas: null },
];

// Deterministic distant micro-swarms (Dyson galaxy parallax)
const STARS = Array.from({ length: 78 }, (_, i) => {
  const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
  const s3 = Math.sin(i * 419.2 + 97.1) * 43758.5453;
  const f = (x) => x - Math.floor(x);
  return {
    nx: f(s1),
    ny: f(s2),
    sz: 0.8 + f(s3) * 2.1,
    phase: f(s1 + s2) * Math.PI * 2,
    warm: i % 3 === 0,
    cyan: i % 5 === 0,
  };
});

function hexPath(c, x, y, r, rot = 0) {
  c.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = rot + i * Math.PI / 3 - Math.PI / 2;
    if (i) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    else c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  c.closePath();
}

function pentPath(c, x, y, r, rot = 0) {
  c.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = rot + i * (Math.PI * 2 / 5) - Math.PI / 2;
    if (i) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    else c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  c.closePath();
}

function drawLyssaHex(c, cx, cy, r, col, glow, fuelLevel, faceImg) {
  c.save();
  hexPath(c, cx, cy, r, 0);
  c.fillStyle = col || '#44c77b';
  c.fill();

  if (faceImg) {
    c.save();
    hexPath(c, cx, cy, r * 0.94, 0);
    c.clip();
    try { c.drawImage(faceImg, cx - r, cy - r, r * 2, r * 2); } catch { /* ignore */ }
    c.restore();
  }

  if (fuelLevel !== null) {
    c.save();
    hexPath(c, cx, cy, r * 0.94, 0);
    c.clip();
    const fillH = r * 2 * Math.max(0.14, Math.min(0.86, fuelLevel));
    const ly = cy + r - fillH;
    const lg = c.createLinearGradient(cx, ly, cx, cy + r);
    lg.addColorStop(0, 'rgba(255, 224, 118, .36)');
    lg.addColorStop(1, 'rgba(217, 107, 39, .54)');
    c.fillStyle = lg;
    c.fillRect(cx - r, ly, r * 2, fillH + 4);
    c.strokeStyle = 'rgba(255, 245, 198, .85)';
    c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(cx - r, ly); c.lineTo(cx + r, ly); c.stroke();
    c.restore();
  }

  if (!faceImg) {
    for (const s of [-1, 1]) {
      c.beginPath(); c.ellipse(cx + s * r * 0.31, cy - r * 0.18, r * 0.2, r * 0.095, 0, 0, Math.PI * 2);
      c.fillStyle = '#eefaff'; c.fill();
      c.beginPath(); c.arc(cx + s * r * 0.31, cy - r * 0.18, r * 0.065, 0, Math.PI * 2);
      c.fillStyle = '#46e6ff'; c.fill();
    }
    c.beginPath(); c.arc(cx, cy + r * 0.06, r * 0.27, 0, Math.PI * 2);
    c.fillStyle = '#191024'; c.fill();
    c.strokeStyle = '#c855ff'; c.lineWidth = Math.max(1.4, r * 0.045); c.stroke();
    c.beginPath(); c.arc(cx, cy + r * 0.06, r * 0.165, 0, Math.PI * 2);
    c.fillStyle = '#5ce8ff'; c.fill();
    c.beginPath(); c.arc(cx, cy + r * 0.06, r * 0.075, 0, Math.PI * 2);
    c.fillStyle = '#ffffff'; c.fill();
  }

  hexPath(c, cx, cy, r, 0);
  if (glow > 0) {
    c.lineWidth = Math.max(4.5, r * 0.16);
    c.strokeStyle = `rgba(240,207,116,${(0.28 * Math.min(1, glow)).toFixed(2)})`;
    c.stroke();
  }
  c.lineWidth = Math.max(1.8, r * 0.055);
  c.strokeStyle = glow > 0 ? '#fff5c8' : '#f0cf74';
  c.stroke();
  c.restore();
}

// Pre-rendered radial glow sprites (created ONCE per mount -> replaces 25+ createRadialGradient & 22 shadowBlur passes per frame!)
function makeGlowSprites(doc) {
  const mk = (w, h, drawFn) => {
    const cv = doc.createElement('canvas');
    cv.width = w; cv.height = h;
    const g = cv.getContext?.('2d');
    if (g && typeof g.createRadialGradient === 'function') drawFn(g, w, h);
    return cv;
  };
  return {
    goldOrb: mk(32, 32, (g) => {
      const rg = g.createRadialGradient(16, 16, 0.5, 16, 16, 15);
      rg.addColorStop(0, 'rgba(255,250,220,.98)');
      rg.addColorStop(0.42, 'rgba(240,207,116,.62)');
      rg.addColorStop(1, 'rgba(240,207,116,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 32, 32);
    }),
    cyanOrb: mk(32, 32, (g) => {
      const rg = g.createRadialGradient(16, 16, 0.5, 16, 16, 15);
      rg.addColorStop(0, 'rgba(210,248,255,.95)');
      rg.addColorStop(0.4, 'rgba(92,232,255,.55)');
      rg.addColorStop(1, 'rgba(92,232,255,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 32, 32);
    }),
    worldHalo: mk(128, 128, (g) => {
      const rg = g.createRadialGradient(64, 64, 14, 64, 64, 64);
      rg.addColorStop(0, 'rgba(64,128,236,.42)');
      rg.addColorStop(0.55, 'rgba(240,207,116,.14)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 128, 128);
    }),
    corona: mk(160, 160, (g) => {
      const rg = g.createRadialGradient(80, 80, 12, 80, 80, 80);
      rg.addColorStop(0, 'rgba(255,216,120,.72)');
      rg.addColorStop(0.48, 'rgba(207,35,56,.32)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 160, 160);
    }),
    caustic: mk(128, 64, (g) => {
      g.save(); g.scale(1, 0.5);
      const rg = g.createRadialGradient(64, 64, 2, 64, 64, 62);
      rg.addColorStop(0, 'rgba(255,224,128,.85)');
      rg.addColorStop(0.55, 'rgba(230,148,42,.36)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 128, 128);
      g.restore();
    }),
    bottomGlow: mk(96, 96, (g) => {
      const rg = g.createRadialGradient(48, 48, 2, 48, 48, 48);
      rg.addColorStop(0, 'rgba(255,244,186,.64)');
      rg.addColorStop(0.55, 'rgba(244,174,52,.24)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 96, 96);
    }),
  };
}

// Round-bottom blown-glass alchemical flask silhouette (bulb + tapered neck)
function flaskPath(c, cx, cy, r) {
  const nw = r * 0.25;
  const neckTop = cy - r * 1.54;
  const neckBase = cy - r * 1.06;
  const joinAng = 0.40; // ~23 deg each side of 12 o'clock where bulb curves into neck
  const rxJoin = cx + Math.sin(joinAng) * r;
  const lxJoin = cx - Math.sin(joinAng) * r;
  const yJoin = cy - Math.cos(joinAng) * r;

  c.beginPath();
  c.moveTo(cx - nw, neckTop);
  c.lineTo(cx + nw, neckTop);
  c.lineTo(cx + nw, neckBase);
  c.quadraticCurveTo(cx + nw, yJoin - r * 0.02, rxJoin, yJoin);
  c.arc(cx, cy, r, -Math.PI / 2 + joinAng, Math.PI * 1.5 - joinAng, false);
  c.quadraticCurveTo(cx - nw, yJoin - r * 0.02, cx - nw, neckBase);
  c.closePath();
}

const FLASK_BUBBLES = Array.from({ length: 9 }, (_, i) => ({
  ox: Math.sin(i * 4.1 + 0.7) * 0.56,
  phase: (i * 0.37) % 1,
  speed: 0.24 + (i % 3) * 0.09,
  sz: 1.3 + (i % 3) * 0.75,
}));

function drawWarmFlaskAndXp(c, cx, bulbY, r, t, xpProg, xpLevel, litCount, flaskFuel, sloshAmp, lvlFlash, bondedCount, col, faceImg, compact, pulse, sprites, badgeCache) {
  const nw = r * 0.25;
  const neckTop = bulbY - r * 1.54;
  const lipRx = nw * 1.38;
  const lipRy = r * 0.095;
  const xpR = r + (compact ? 17 : 23);
  const trackW = compact ? 7.5 : 10.5;
  const gapHalf = 0.36; // open crown around glass neck at 12 o'clock
  const startA = -Math.PI / 2 + gapHalf;
  const totalSpan = Math.PI * 2 - gapHalf * 2;
  const clampedXp = Math.max(0, Math.min(1, xpProg));
  const clampedFuel = Math.max(0, Math.min(1, flaskFuel));
  const endA = startA + totalSpan * clampedXp;

  // 1. Warm solar corona, level-up shockwave ring & under-flask golden caustic light pool (pre-rendered sprites, 0 gradients/frame)
  c.save();
  const levelHeat = Math.min(1, (xpLevel - 1) * 0.25);
  const corR = xpR * (1.95 + levelHeat * 0.25);
  c.globalAlpha = Math.min(1, 0.48 + pulse * 0.25 + lvlFlash * 0.4 + levelHeat * 0.12);
  c.drawImage(sprites.corona, cx - corR, bulbY - corR, corR * 2, corR * 2);
  c.globalAlpha = 1;

  // Level-up expanding golden shockwave ring (double-stroke halo, zero shadowBlur)
  if (lvlFlash > 0.01) {
    const waveR = xpR + (1 - lvlFlash) * (compact ? 42 : 68);
    c.beginPath();
    c.arc(cx, bulbY, waveR, 0, Math.PI * 2);
    c.strokeStyle = `rgba(240,207,116,${(lvlFlash * 0.35).toFixed(2)})`;
    c.lineWidth = 8 + lvlFlash * 6;
    c.stroke();
    c.strokeStyle = `rgba(255,246,198,${(lvlFlash * 0.9).toFixed(2)})`;
    c.lineWidth = 2 + lvlFlash * 3.5;
    c.stroke();
  }

  // Subtle rotating mastery halo once leveled up (LVL 2+)
  if (xpLevel > 1) {
    c.save();
    c.translate(cx, bulbY);
    c.rotate(t * 0.22);
    c.setLineDash([4, 10]);
    c.beginPath();
    c.arc(0, 0, xpR + (compact ? 17 : 23), 0, Math.PI * 2);
    c.strokeStyle = `rgba(255,232,148,${Math.min(0.42, 0.16 + (xpLevel - 1) * 0.07).toFixed(2)})`;
    c.lineWidth = 1.2;
    c.stroke();
    c.setLineDash([]);
    c.restore();
  }

  const cauRx = r * (0.95 + clampedFuel * 0.3);
  const cauRy = r * 0.26;
  c.globalAlpha = Math.min(1, 0.42 + clampedFuel * 0.45);
  c.drawImage(sprites.caustic, cx - cauRx, bulbY + r * 0.96 - cauRy, cauRx * 2, cauRy * 2);
  c.restore();

  // 2. MMO GOLDEN RADIAL $WARM XP BAR (evolves continuously as flask fuel burns -> LEVEL UP at 100%!)
  c.save();
  // Outer recessed dark bronze bezel
  c.beginPath();
  c.arc(cx, bulbY, xpR, startA, startA + totalSpan);
  c.strokeStyle = 'rgba(8,5,13,.92)';
  c.lineWidth = trackW + 5;
  c.lineCap = 'round';
  c.stroke();

  // Recessed inner XP track trough
  c.beginPath();
  c.arc(cx, bulbY, xpR, startA, startA + totalSpan);
  c.strokeStyle = 'rgba(34,22,32,.92)';
  c.lineWidth = trackW;
  c.lineCap = 'round';
  c.stroke();

  // Fine gold outer & inner bezel hairlines
  c.lineWidth = 1;
  c.strokeStyle = `rgba(240,207,116,${(0.34 + lvlFlash * 0.5).toFixed(2)})`;
  c.beginPath(); c.arc(cx, bulbY, xpR + trackW * 0.5 + 1.4, startA, startA + totalSpan); c.stroke();
  c.strokeStyle = 'rgba(240,207,116,.20)';
  c.beginPath(); c.arc(cx, bulbY, xpR - trackW * 0.5 - 1.4, startA, startA + totalSpan); c.stroke();

  // Filled molten gold XP progress arc (soft outer halo stroke instead of shadowBlur)
  if (clampedXp > 0.005) {
    const xg = c.createLinearGradient(cx - xpR, bulbY - xpR, cx + xpR, bulbY + xpR);
    xg.addColorStop(0, xpLevel >= 3 ? '#e8901c' : '#c9741a');
    xg.addColorStop(0.45, '#f0cf74');
    xg.addColorStop(1, '#fff6cc');
    c.beginPath();
    c.arc(cx, bulbY, xpR, startA, endA);
    c.strokeStyle = `rgba(240,207,116,${(0.24 + pulse * 0.16 + lvlFlash * 0.25).toFixed(2)})`;
    c.lineWidth = trackW + 5;
    c.lineCap = 'round';
    c.stroke();
    c.strokeStyle = xg;
    c.lineWidth = trackW - 2.4;
    c.stroke();

    // Specular centerline along gold fill
    c.beginPath();
    c.arc(cx, bulbY, xpR - 1.1, startA, endA);
    c.strokeStyle = 'rgba(255,252,232,.48)';
    c.lineWidth = compact ? 1.2 : 1.6;
    c.lineCap = 'round';
    c.stroke();

    // Flowing charging sheen gliding along the filled bar as fuel burns
    if (bondedCount > 0) {
      const shimmerU = (t * 0.55) % 1;
      const shSpan = Math.min(0.22, clampedXp * 0.42);
      const shA0 = startA + totalSpan * Math.max(0, clampedXp * shimmerU - shSpan * 0.5);
      const shA1 = startA + totalSpan * Math.min(clampedXp, clampedXp * shimmerU + shSpan * 0.5);
      if (shA1 > shA0 + 0.01) {
        c.beginPath();
        c.arc(cx, bulbY, xpR, shA0, shA1);
        c.strokeStyle = 'rgba(255,255,244,.75)';
        c.lineWidth = trackW - 3.0;
        c.lineCap = 'round';
        c.stroke();
      }
    }

    // Blazing leading-edge XP comet gem (pre-rendered goldOrb sprite!)
    const tx = cx + Math.cos(endA) * xpR;
    const ty = bulbY + Math.sin(endA) * xpR;
    const tipR = (compact ? 8.5 : 11.5) * (1 + 0.14 * Math.sin(t * 6.5));
    c.drawImage(sprites.goldOrb, tx - tipR, ty - tipR, tipR * 2, tipR * 2);
  }

  // 11 crisp radial segment divider notches inside the XP track (12 MMO segments, single batched stroke)
  c.strokeStyle = 'rgba(10,6,14,.78)';
  c.lineWidth = compact ? 1.3 : 1.7;
  c.beginPath();
  for (let k = 1; k < 12; k++) {
    const a = startA + (totalSpan * k) / 12;
    const ca = Math.cos(a), sa = Math.sin(a);
    c.moveTo(cx + ca * (xpR - trackW * 0.52), bulbY + sa * (xpR - trackW * 0.52));
    c.lineTo(cx + ca * (xpR + trackW * 0.52), bulbY + sa * (xpR + trackW * 0.52));
  }
  c.stroke();

  // 12 crisp mini-pentagon level sockets orbiting outside the XP ring (zero shadowBlur: stamp goldOrb glow sprite behind lit ones!)
  const sockR = xpR + (compact ? 11 : 14.5);
  const pentR = compact ? 3.8 : 5.1;
  const glowSz = pentR * (2.6 + lvlFlash * 0.8);
  for (let k = 0; k < 12; k++) {
    const a = startA + (totalSpan * (k + 0.5)) / 12;
    const sx = cx + Math.cos(a) * sockR;
    const sy = bulbY + Math.sin(a) * sockR;
    const lit = k < litCount || lvlFlash > 0.25;
    const isNext = k === litCount && litCount < 12 && lvlFlash <= 0.25;
    if (lit) {
      c.globalAlpha = 0.55 + lvlFlash * 0.35;
      c.drawImage(sprites.goldOrb, sx - glowSz, sy - glowSz, glowSz * 2, glowSz * 2);
      c.globalAlpha = 1;
      pentPath(c, sx, sy, pentR * (1 + lvlFlash * 0.22), a + Math.PI / 2);
      c.fillStyle = lvlFlash > 0.25 ? '#fff8d6' : '#f3d277';
      c.fill();
      c.strokeStyle = '#fff6d4';
      c.lineWidth = 1;
      c.stroke();
    } else if (isNext) {
      const pGlow = 0.5 + 0.5 * Math.sin(t * 4.4);
      pentPath(c, sx, sy, pentR * 0.88, a + Math.PI / 2);
      c.fillStyle = 'rgba(24,38,72,.88)';
      c.fill();
      c.strokeStyle = `rgba(240,207,116,${(0.55 + pGlow * 0.45).toFixed(2)})`;
      c.lineWidth = 1.4;
      c.stroke();
    } else {
      pentPath(c, sx, sy, pentR * 0.88, a + Math.PI / 2);
      c.fillStyle = 'rgba(16,12,24,.78)';
      c.fill();
      c.strokeStyle = 'rgba(147,167,179,.36)';
      c.lineWidth = 0.9;
      c.stroke();
    }
  }
  c.restore();

  // 3. BLOWN-GLASS $WARM ALCHEMICAL FLASK (oscillating sloshing fuel + Lyssajudron inside)
  // 3a. Dark glass vessel backdrop
  c.save();
  flaskPath(c, cx, bulbY, r);
  const bgGlass = c.createRadialGradient(cx - r * 0.25, bulbY - r * 0.32, r * 0.08, cx, bulbY, r * 1.15);
  bgGlass.addColorStop(0, 'rgba(42,30,44,.72)');
  bgGlass.addColorStop(0.65, 'rgba(18,10,20,.88)');
  bgGlass.addColorStop(1, 'rgba(12,6,14,.94)');
  c.fillStyle = bgGlass;
  c.fill();
  c.restore();

  // Dynamic liquid surface height & multi-harmonic slosh oscillation (drains as XP builds, splashes up on refill!)
  const liqY = bulbY + r - r * 2 * clampedFuel;
  const tiltPx = Math.sin(t * 2.35) * (compact ? 2.4 : 3.8) * (0.75 + sloshAmp * 0.22);
  const waveAmp = (compact ? 2.0 : 3.1) + sloshAmp * (compact ? 0.38 : 0.55);
  const dy = liqY - bulbY;
  const halfW = Math.sqrt(Math.max(9, r * r - dy * dy)) * 0.985;
  const menRy = Math.max(4, Math.min(r * 0.17, halfW * 0.175));
  const tiltAng = Math.atan2(tiltPx * 1.5, Math.max(12, halfW));
  const waveY = (u, phaseShift = 0, ampScale = 1) => {
    const s = u * 2 - 1; // -1..1 across bulb
    return liqY
      + s * tiltPx
      + Math.sin(u * Math.PI * 3.0 - t * 4.6 + phaseShift) * waveAmp * ampScale
      + Math.cos(u * Math.PI * 5.2 + t * 3.3 - phaseShift) * (waveAmp * 0.38 * ampScale);
  };

  // 3b. Back wave crest + glowing golden-amber $WARM fuel liquid inside the flask
  if (clampedFuel > 0.005) {
  c.save();
  flaskPath(c, cx, bulbY, r * 0.965);
  c.clip();

  // Back counter-phase liquid wave crest (creates real 3D liquid depth!)
  c.fillStyle = 'rgba(255,214,104,.42)';
  c.beginPath();
  c.moveTo(cx - r * 1.1, waveY(0, Math.PI, 0.85) - menRy * 0.45);
  for (let i = 0; i <= 20; i++) {
    const u = i / 20;
    c.lineTo(cx - r * 1.1 + u * r * 2.2, waveY(u, Math.PI, 0.85) - menRy * 0.45);
  }
  c.lineTo(cx + r * 1.1, bulbY + r * 1.2);
  c.lineTo(cx - r * 1.1, bulbY + r * 1.2);
  c.closePath();
  c.fill();

  // Main rich golden-honey liquid body
  const liqGrad = c.createLinearGradient(cx, liqY - menRy, cx, bulbY + r);
  liqGrad.addColorStop(0, 'rgba(255,222,118,.84)');
  liqGrad.addColorStop(0.35, 'rgba(232,150,36,.90)');
  liqGrad.addColorStop(0.8, 'rgba(176,78,16,.93)');
  liqGrad.addColorStop(1, 'rgba(116,38,10,.96)');
  c.fillStyle = liqGrad;
  c.beginPath();
  c.moveTo(cx - r * 1.1, waveY(0));
  for (let i = 0; i <= 22; i++) {
    const u = i / 22;
    c.lineTo(cx - r * 1.1 + u * r * 2.2, waveY(u));
  }
  c.lineTo(cx + r * 1.1, bulbY + r * 1.2);
  c.lineTo(cx - r * 1.1, bulbY + r * 1.2);
  c.closePath();
  c.fill();

  // Incandescent molten core pool at bottom of flask (pre-rendered sprite)
  const bgR = r * 0.76;
  c.drawImage(sprites.bottomGlow, cx - bgR, bulbY + r * 0.56 - bgR, bgR * 2, bgR * 2);
  c.restore();
  }

  // 3c. Your painted Lyssajudron hexagon floating luminously INSIDE the glass flask (subtle buoyancy bob!)
  const hexR = r * 0.60;
  const bobY = Math.sin(t * 2.1) * (compact ? 1.3 : 2.1);
  drawLyssaHex(c, cx, bulbY + r * 0.04 + bobY, hexR, col, bondedCount > 0 ? 0.45 : 0.15, null, faceImg);

  // 3d. Front sloshing glaze + tilted 3D glowing meniscus + rising golden bubbles + graduation ticks
  c.save();
  flaskPath(c, cx, bulbY, r * 0.965);
  c.clip();

  // Front wave translucent glaze over submerged portion of Lyssajudron
  if (clampedFuel > 0.005) {
  const frontGlaze = c.createLinearGradient(cx, liqY, cx, bulbY + r);
  frontGlaze.addColorStop(0, 'rgba(255,220,108,.26)');
  frontGlaze.addColorStop(0.55, 'rgba(222,126,28,.40)');
  frontGlaze.addColorStop(1, 'rgba(148,54,12,.54)');
  c.fillStyle = frontGlaze;
  c.beginPath();
  c.moveTo(cx - r * 1.1, waveY(0));
  for (let i = 0; i <= 22; i++) {
    const u = i / 22;
    c.lineTo(cx - r * 1.1 + u * r * 2.2, waveY(u));
  }
  c.lineTo(cx + r * 1.1, bulbY + r * 1.2);
  c.lineTo(cx - r * 1.1, bulbY + r * 1.2);
  c.closePath();
  c.fill();

  // Tilted 3D Glowing Meniscus Ellipse + living concentric ripple
  c.save();
  c.translate(cx, liqY);
  c.rotate(tiltAng);
  const menGrad = c.createRadialGradient(0, 0, 2, 0, 0, halfW);
  menGrad.addColorStop(0, 'rgba(255,252,226,.72)');
  menGrad.addColorStop(0.55, 'rgba(248,204,96,.38)');
  menGrad.addColorStop(1, 'rgba(232,164,56,.18)');
  c.fillStyle = menGrad;
  c.beginPath(); c.ellipse(0, 0, halfW, menRy, 0, 0, Math.PI * 2); c.fill();

  const ripScale = 0.25 + 0.38 * ((t * 0.7) % 1);
  c.strokeStyle = `rgba(255,252,232,${(0.62 * (1 - (t * 0.7) % 1)).toFixed(2)})`;
  c.lineWidth = 1.1;
  c.beginPath(); c.ellipse(0, 0, halfW * ripScale, menRy * ripScale, 0, 0, Math.PI * 2); c.stroke();
  c.restore();

  // Crisp bright oscillating front liquid surface highlight wave
  c.strokeStyle = 'rgba(255,250,220,.95)';
  c.lineWidth = compact ? 1.4 : 1.9;
  c.beginPath();
  for (let i = 0; i <= 22; i++) {
    const u = i / 22;
    const wx = cx - r * 1.05 + u * r * 2.1;
    const wy = waveY(u);
    if (i) c.lineTo(wx, wy); else c.moveTo(wx, wy);
  }
  c.stroke();

  // Rising golden $WARM effervescence bubbles (faster when burning fuel!)
  const liqDepth = Math.max(8, bulbY + r * 0.9 - liqY);
  const bubRate = bondedCount > 0 ? 1.45 : 0.6;
  for (let i = 0; i < FLASK_BUBBLES.length; i++) {
    const b = FLASK_BUBBLES[i];
    const u = (b.phase + t * b.speed * bubRate) % 1;
    const bx = cx + b.ox * r + Math.sin(t * 3.4 + i) * 2.8;
    const by = bulbY + r * 0.88 - u * liqDepth;
    const alpha = Math.sin(u * Math.PI) * 0.84;
    c.beginPath();
    c.arc(bx, by, b.sz * (compact ? 0.75 : 1), 0, Math.PI * 2);
    c.fillStyle = `rgba(255,248,210,${alpha.toFixed(2)})`;
    c.fill();
  }
  }

  // Subtle graduated laboratory flask measurement ticks along right glass edge
  c.strokeStyle = 'rgba(255,246,222,.32)';
  c.lineWidth = 1;
  for (let k = 0; k < 4; k++) {
    const ty = bulbY + r * (0.56 - k * 0.34);
    const dyT = ty - bulbY;
    if (Math.abs(dyT) >= r * 0.9) continue;
    const edgeX = cx + Math.sqrt(r * r - dyT * dyT) * 0.92;
    const len = k % 2 === 0 ? (compact ? 5.5 : 7.5) : (compact ? 3.5 : 5);
    c.beginPath(); c.moveTo(edgeX - len, ty); c.lineTo(edgeX, ty); c.stroke();
  }
  c.restore();

  // 3e. Front Blown-Glass Wall Specular Highlights, Tapered Neck Shine & Flared Lip Rim (zero shadowBlur!)
  c.save();
  flaskPath(c, cx, bulbY, r);
  c.strokeStyle = 'rgba(255,232,168,.18)';
  c.lineWidth = compact ? 4.5 : 6;
  c.stroke();
  c.strokeStyle = 'rgba(255,246,224,.64)';
  c.lineWidth = compact ? 1.5 : 2.1;
  c.stroke();

  flaskPath(c, cx, bulbY, r * 0.94);
  c.strokeStyle = 'rgba(255,242,208,.16)';
  c.lineWidth = 1;
  c.stroke();

  c.strokeStyle = 'rgba(255,252,244,.52)';
  c.lineWidth = compact ? 2.4 : 3.4;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(cx, bulbY, r * 0.85, Math.PI * 0.92, Math.PI * 1.28);
  c.stroke();
  c.strokeStyle = 'rgba(255,252,244,.22)';
  c.lineWidth = compact ? 1.2 : 1.6;
  c.beginPath();
  c.arc(cx, bulbY, r * 0.77, Math.PI * 0.98, Math.PI * 1.22);
  c.stroke();

  c.strokeStyle = 'rgba(255,234,174,.38)';
  c.lineWidth = compact ? 1.6 : 2.2;
  c.beginPath();
  c.arc(cx, bulbY, r * 0.87, 0.14, 0.72);
  c.stroke();

  c.strokeStyle = 'rgba(255,252,244,.48)';
  c.lineWidth = compact ? 1.5 : 2.2;
  c.beginPath();
  c.moveTo(cx - nw * 0.62, neckTop + lipRy * 1.1);
  c.lineTo(cx - nw * 0.62, bulbY - r * 1.02);
  c.stroke();
  c.strokeStyle = 'rgba(255,238,196,.26)';
  c.lineWidth = 1.2;
  c.beginPath();
  c.moveTo(cx + nw * 0.62, neckTop + lipRy * 1.1);
  c.lineTo(cx + nw * 0.62, bulbY - r * 1.02);
  c.stroke();

  const neckGlow = c.createLinearGradient(cx, bulbY - r * 0.95, cx, neckTop);
  neckGlow.addColorStop(0, `rgba(255,220,124,${(0.06 + clampedFuel * 0.42).toFixed(2)})`);
  neckGlow.addColorStop(1, 'rgba(255,220,124,0)');
  c.fillStyle = neckGlow;
  c.fillRect(cx - nw * 0.86, neckTop, nw * 1.72, r * 0.56);

  // Flared Rolled Glass Lip Rim at top of flask neck
  c.beginPath();
  c.ellipse(cx, neckTop, lipRx, lipRy, 0, 0, Math.PI * 2);
  c.fillStyle = 'rgba(14,9,18,.88)';
  c.fill();
  c.strokeStyle = 'rgba(255,248,228,.86)';
  c.lineWidth = compact ? 1.6 : 2.2;
  c.stroke();
  c.beginPath();
  c.ellipse(cx, neckTop + 0.5, lipRx * 0.72, lipRy * 0.62, 0, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(255,236,184,.42)';
  c.lineWidth = 1;
  c.stroke();
  c.restore();

  // 4. Clean Diegetic Pill Badge seated clearly below the XP Ring & 6-o'clock pentagon sockets
  c.save();
  const pct = Math.round(clampedXp * 100);
  const fuelPct = Math.round(clampedFuel * 100);
  const badgeText = compact
    ? `LVL ${xpLevel} · FLASK ${fuelPct}% · XP ${pct}%`
    : `$WARM FLASK ${fuelPct}% · LVL ${xpLevel} XP (${pct}%)`;
  const badgeFont = compact ? '600 8.5px "DM Sans",system-ui,sans-serif' : '600 10.5px "DM Sans",system-ui,sans-serif';
  c.font = badgeFont;
  if (badgeCache.text !== badgeText || badgeCache.font !== badgeFont) {
    badgeCache.text = badgeText;
    badgeCache.font = badgeFont;
    badgeCache.tw = c.measureText(badgeText).width;
  }
  const tw = badgeCache.tw;
  const bw = tw + (compact ? 16 : 24);
  const bh = compact ? 19 : 23;
  const bx = cx - bw * 0.5;
  const by = bulbY + xpR + (compact ? 25 : 33) - bh * 0.5;
  const br = bh * 0.5;

  c.beginPath();
  c.moveTo(bx + br, by);
  c.arcTo(bx + bw, by, bx + bw, by + bh, br);
  c.arcTo(bx + bw, by + bh, bx, by + bh, br);
  c.arcTo(bx, by + bh, bx, by, br);
  c.arcTo(bx, by, bx + bw, by, br);
  c.closePath();
  c.fillStyle = lvlFlash > 0.2 ? 'rgba(42,26,10,.94)' : 'rgba(12,7,16,.9)';
  c.fill();
  c.strokeStyle = lvlFlash > 0.2 ? '#fff4b8' : 'rgba(240,207,116,.52)';
  c.lineWidth = lvlFlash > 0.2 ? 1.6 : 1.1;
  c.stroke();

  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = lvlFlash > 0.2 ? '#fff9d6' : '#f5dfa0';
  c.fillText(badgeText, cx, by + bh * 0.5 + 0.5);
  c.restore();
}

function quadPoint(x0, y0, cx, cy, x1, y1, u) {
  const m = 1 - u;
  return [m * m * x0 + 2 * m * u * cx + u * u * x1, m * m * y0 + 2 * m * u * cy + u * u * y1];
}

export function mountWarmMolecule({
  win = window, doc = document, societies = [], face = null, color = '#44c77b', seat = null,
  painted = false, locked = false, position = 'top', onPaint = null, onVisibility = null, mine = null, tank = null,
} = {}) {
  if (!doc?.head || !doc?.body) return { update() {}, scrollTo() {}, scrollToUnit0() {}, destroy() {} };
  ensureStyles(doc);
  doc.getElementById('warm-molecule')?.remove();
  doc.querySelector('.dl-fantasia-modal')?.remove();
  doc.documentElement.dataset.rideSettled = '';
  if (position === 'top') doc.documentElement.dataset.rideTop = '';
  else delete doc.documentElement.dataset.rideTop;
  if (position === 'top' && locked) {
    doc.documentElement.dataset.rideLocked = '';
    win.scrollTo?.(0, 0);
    win.genesisSphere?.setPaused?.(true);
  } else {
    delete doc.documentElement.dataset.rideLocked;
  }

  const isTop = position === 'top';
  const headingTag = isTop ? 'h1' : 'h2';
  const ctaLabel = (isPainted) => (isPainted ? 'Customize Your Flask →' : 'Unlock Your $WARM Flask →');
  const section = doc.createElement('section');
  section.id = 'warm-molecule';
  section.className = `dl-warm-mol${isTop ? ' is-top' : ''}`;
  section.setAttribute('aria-label', 'Prompt-2-mine — Ride the Swarm, Earn $WARM');
  section.innerHTML = `
    <div class="dl-mol-backdrop" aria-hidden="true"></div>
    <header class="dl-mol-brand">
      <p class="dl-mol-soc">The Dyson Society</p>
      <${headingTag} class="dl-mol-plate">
        <span class="dl-mol-name"><span class="dl-mol-slash" aria-hidden="true"></span>Prompt-2-mine</span>
        <span class="dl-mol-stamp">Ride the Swarm · Earn $WARM</span>
      </${headingTag}>
    </header>

    <div class="dl-mol-stage">
      <canvas aria-label="Interactive cosmic Dyson swarm: live 3D Solana societies bonding to your Posiverse Claw Rider core"></canvas>
    </div>

    <div class="dl-mol-dock">
      ${isTop ? `<button type="button" class="dl-mol-cta-primary" data-mol-paint>${ctaLabel(painted)}</button>` : ''}
      <div class="dl-mol-stage-bar">
        <button type="button" class="dl-mol-film-btn" data-fantasia-play>▶ Watch the Fantasia Film</button>
        <span class="dl-mol-stage-note" data-mol-caption>LOADING SOLANA WORLDS · CLICK ANY POLYHEDRON</span>
      </div>
    </div>
  `;

  // Fantasia Cinema Modal (real galaxy-desktop.mp4 + fantasia-soundtrack.m4a on demand)
  const modal = doc.createElement('div');
  modal.className = 'dl-fantasia-modal';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'The Dyson Society Fantasia Film');
  modal.innerHTML = `
    <div class="dl-fantasia-box">
      <div class="dl-fantasia-frame">
        <video playsinline muted preload="none"></video>
      </div>
      <div class="dl-fantasia-bar">
        <button type="button" class="dl-fantasia-ctrl" data-f-toggle>Pause</button>
        <button type="button" class="dl-fantasia-ctrl" data-f-sound>Sound on</button>
        <button type="button" class="dl-fantasia-ctrl" data-f-close>Close ×</button>
      </div>
    </div>
  `;
  doc.body.append(modal);
  const fVideo = modal.querySelector('video');
  const fAudio = typeof win.Audio === 'function' ? new win.Audio() : null;
  if (fAudio) { fAudio.preload = 'none'; fAudio.volume = 0.65; }
  let fSoundOn = true;

  const closeFantasia = () => {
    modal.hidden = true;
    fVideo?.pause?.();
    fAudio?.pause?.();
  };
  const openFantasia = () => {
    modal.hidden = false;
    const isNarrow = !!win.matchMedia?.('(max-width:700px)')?.matches;
    const wantSrc = isNarrow ? FANTASIA_VIDEO_MOBILE : FANTASIA_VIDEO_DESKTOP;
    if (fVideo.src !== wantSrc) fVideo.src = wantSrc;
    fVideo.currentTime = 0;
    fVideo.play?.().catch(() => {});
    if (fAudio) {
      if (fAudio.src !== FANTASIA_AUDIO) fAudio.src = FANTASIA_AUDIO;
      fAudio.currentTime = 0;
      fAudio.muted = !fSoundOn;
      if (fSoundOn) fAudio.play?.().catch(() => {});
    }
    modal.querySelector('[data-f-toggle]').textContent = 'Pause';
  };
  section.querySelector('[data-fantasia-play]')?.addEventListener('click', openFantasia);
  modal.querySelector('[data-f-close]')?.addEventListener('click', closeFantasia);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeFantasia(); });
  modal.querySelector('[data-f-toggle]')?.addEventListener('click', (e) => {
    if (fVideo.paused) {
      fVideo.play?.().catch(() => {});
      if (fAudio && fSoundOn) { fAudio.currentTime = fVideo.currentTime; fAudio.play?.().catch(() => {}); }
      e.currentTarget.textContent = 'Pause';
    } else {
      fVideo.pause?.(); fAudio?.pause?.();
      e.currentTarget.textContent = 'Play';
    }
  });
  modal.querySelector('[data-f-sound]')?.addEventListener('click', (e) => {
    fSoundOn = !fSoundOn;
    if (fAudio) {
      fAudio.muted = !fSoundOn;
      if (fSoundOn && !fVideo.paused) { fAudio.currentTime = fVideo.currentTime; fAudio.play?.().catch(() => {}); }
    }
    e.currentTarget.textContent = fSoundOn ? 'Sound on' : 'Sound off';
  });

  const host = doc.querySelector('main') || doc.body;
  const genesis = doc.getElementById('genesis');
  if (isTop && genesis && genesis.parentElement === host) host.insertBefore(section, genesis);
  else host.append(section);

  const cv = section.querySelector('canvas');
  const ctx = cv.getContext('2d');
  const elCaption = section.querySelector('[data-mol-caption]');
  const paintBtn = section.querySelector('[data-mol-paint]');

  const scrollToUnit0 = () => doc.getElementById('genesis')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  paintBtn?.addEventListener('click', () => onPaint?.());

  const pops = []; // subtle rising sparks when toggling a world bond
  const spawnPop = (x, y, text, colorHex) => {
    pops.push({ x, y, text, color: colorHex, born: win.performance?.now?.() ?? 0 });
    if (pops.length > 10) pops.shift();
  };

  let state = {
    face,
    color: color || '#44c77b',
    seat,
    painted,
    squadPentagons: 3,
    squadBorn: 0,
    totalWorlds: 0,
    totalSeats: 0,
    riderCount: 0,
    mined: 0,
    totalTraces: 0,
    tankFuel: 0,
    tankPoured: 0,
    lastLevel: 1,
    levelUpAt: -9999,
    riders: [], // REAL registered Claw Riders loaded from /space-router/v1/portrait (empty when none exist)
    pulseAt: 0,
    wishes: DEFAULT_WISHES.map((w) => ({ ...w })),
  };
  const lapNow = () => (mint.loaded
    ? mint.goldLap(state.mined, state.squadPentagons, state.totalTraces, state.totalSeats, state.tankFuel, state.tankPoured)
    : { lit: Math.max(3, Math.min(12, state.squadPentagons | 0)), level: Math.max(1, (state.squadPentagons | 0) - 2), part: 0, fuel: state.tankPoured > 0 ? Math.max(0, Math.min(1, state.tankFuel / state.tankPoured)) : 0 });

  const onSquad = (e) => {
    const p = Number(e?.detail?.pentagons), b = Number(e?.detail?.born);
    if (Number.isInteger(p) && p >= 3) { state.squadPentagons = Math.min(12, p); state.squadBorn = Math.max(0, b || 0); renderUI(); }
  };
  doc.addEventListener?.('dl-ride-squad', onSquad);
  if (typeof win.fetch === 'function') {
    try {
      const f = JSON.parse(win.localStorage?.getItem?.('dl.her.friends') || 'null');
      if (typeof f?.code === 'string' && f.code.length === 10) {
        void win.fetch(`/space-router/v1/ride-invite?code=${encodeURIComponent(f.code)}`, { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            if (d?.ok && Number.isInteger(d.pentagons)) {
              state.squadPentagons = d.pentagons;
              state.squadBorn = Number(d.born) || 0;
              renderUI();
            }
          }).catch(() => {});
      }
    } catch { /* ignore */ }
  }

  // Load REAL registered Claw Riders (real seat #, handle, painted colours & traces) + /space-router/v1/mine — zero fake peers or timer fill!
  const applyMine = (d) => {
    const m = Number(d?.mined);
    if (Number.isFinite(m) && m >= 0) { state.mined = m; renderUI(); }
  };
  const applyTank = (d) => {
    const f = Number(d?.fuel_usd ?? d?.fuel), p = Number(d?.poured_usd ?? d?.poured);
    if (Number.isFinite(p) && p >= 0 && Number.isFinite(f) && f >= 0) { state.tankFuel = f; state.tankPoured = p; }
    const wm = Number(d?.warm_mined);
    if (Number.isFinite(wm) && wm > state.mined) state.mined = wm;
    renderUI();
  };
  const loadMine = () => {
    if (typeof win.fetch !== 'function') return;
    void Promise.resolve(win.fetch('/space-router/v1/mine', { cache: 'no-store' }))
      .then((r) => (r?.ok ? r.json() : null))
      .then((d) => { if (d) applyMine(d); })
      .catch(() => {});
  };
  const loadRealRiders = () => {
    if (typeof win.fetch !== 'function') return;
    void Promise.resolve(win.fetch('/space-router/v1/portrait', { cache: 'no-store' }))
      .then((r) => (r?.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.hexagons)) return;
        state.riderCount = Number.isInteger(data.count) ? data.count : data.hexagons.length;
        state.totalTraces = data.hexagons.reduce((s, h) => s + (Number(h.traces) || 0), 0);
        const picked = data.hexagons.slice(0, 6);
        state.riders = picked.map((h, i) => {
          const tr = Number(h.traces) || 0;
          const rec = {
            n: Number(h.n) || i + 1,
            label: typeof h.handle === 'string' && h.handle ? `@${h.handle}` : `Seat #${Number(h.n) || i + 1}`,
            col: h.colours?.coat || h.colours?.base || '#2a44c8',
            fill: tr > 0 ? Math.max(0.12, Math.min(0.84, tr / (tr + 4))) : null,
            img: null,
          };
          if (typeof h.picture === 'string' && h.picture && typeof win.Image === 'function') {
            const im = new win.Image();
            im.onload = () => { rec.img = im; };
            im.src = h.picture;
          }
          return rec;
        });
        renderUI();
      })
      .catch(() => {});
  };
  loadMine();
  loadRealRiders();

  // Deduplicate live Solana societies by name & keep up to 6 live 3D SwarmGovEngine worlds
  const applySocieties = (list) => {
    if (!Array.isArray(list) || !list.length) return;
    state.totalWorlds = list.length;
    state.totalSeats = list.reduce((sum, s) => sum + (Number(s.seats) || 0), 0);
    const prevBond = new Map(state.wishes.map((w, i) => [i, w.bonded]));
    const seen = new Set();
    const uniq = [];
    for (const s of list) {
      const key = String(s.name || '').trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      uniq.push(s);
      if (uniq.length === 6) break;
    }
    if (!uniq.length) return;
    state.wishes = uniq.map((s, i) => ({
      id: String(s.id ?? i),
      name: String(s.name || `World ${i + 1}`).slice(0, 26),
      seats: Number(s.seats) || 0,
      rung: Number(s.rung) || 0,
      bonded: prevBond.has(i) ? prevBond.get(i) : i < 4,
      sign: SIGNS[i % SIGNS.length],
      canvas: s.canvas || null,
    }));
    renderUI();
  };

  function renderUI() {
    const bonded = state.wishes.filter((w) => w.bonded);
    if (elCaption) {
      const rTxt = state.riderCount === 1 ? '1 RIDER REGISTERED' : `${state.riderCount} RIDERS REGISTERED`;
      const sTxt = state.squadBorn > 0 ? ` · ${state.squadPentagons}/12 SQUAD` : '';
      elCaption.textContent = `${bonded.length} OF ${state.wishes.length} WORLDS BONDED · ${rTxt}${sTxt} · CLICK ANY POLYHEDRON`;
    }
    if (paintBtn) paintBtn.textContent = ctaLabel(state.painted);
  }

  let W = 1100, H = 560, DPR = 1, raf = 0, alive = true, visible = isTop, sphereInView = false;
  let hexLattice = [];
  const sprites = makeGlowSprites(doc);
  const badgeCache = { text: '', font: '', tw: 0 };
  const HEX_COS = Array.from({ length: 6 }, (_, i) => Math.cos(Math.PI / 6 + i * Math.PI / 3 - Math.PI / 2));
  const HEX_SIN = Array.from({ length: 6 }, (_, i) => Math.sin(Math.PI / 6 + i * Math.PI / 3 - Math.PI / 2));

  function buildLattice() {
    const cx = W * 0.5, cy = H * 0.49;
    const minD = Math.min(W, H);
    const rMin = minD * 0.17, rMax = minD * 0.45;
    const cellR = W < 520 ? 11 : 15;
    const stepX = cellR * Math.sqrt(3);
    const stepY = cellR * 1.5;
    const rr = cellR * 0.88;
    const out = [];
    for (let row = -11; row <= 11; row++) {
      for (let col = -16; col <= 16; col++) {
        const x = cx + col * stepX + (row & 1 ? stepX * 0.5 : 0);
        const y = cy + row * stepY;
        const d = Math.hypot((x - cx) * 0.88, y - cy);
        if (d >= rMin && d <= rMax) {
          const pts = new Float32Array(12);
          for (let k = 0; k < 6; k++) { pts[k * 2] = x + HEX_COS[k] * rr; pts[k * 2 + 1] = y + HEX_SIN[k] * rr; }
          out.push({ x, y, d, pts, held: (Math.abs(row * 7 + col * 13) % 5) === 0 });
        }
      }
    }
    hexLattice = out;
  }

  function fit() {
    const r = cv.getBoundingClientRect?.();
    if (!r || !r.width || !r.height) return;
    DPR = Math.min(1.5, win.devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    buildLattice();
  }
  fit();
  const ro = win.ResizeObserver ? new win.ResizeObserver(fit) : null;
  ro?.observe(cv);
  const reportVis = () => onVisibility?.({ mol: visible && !doc.hidden, sphere: sphereInView && !doc.hidden });
  const onDocVis = () => {
    reportVis();
    if (!doc.hidden && visible && alive && !raf) raf = win.requestAnimationFrame(draw);
  };
  doc.addEventListener?.('visibilitychange', onDocVis);
  const io = win.IntersectionObserver ? new win.IntersectionObserver((es) => {
    visible = es.some((e) => e.isIntersecting);
    reportVis();
    if (visible && !doc.hidden && alive && !raf) raf = win.requestAnimationFrame(draw);
  }, { rootMargin: '80px 0px' }) : null;
  if (io) io.observe(section);
  else visible = true;

  const sphereIo = isTop && genesis && win.IntersectionObserver ? new win.IntersectionObserver((es) => {
    if (doc.documentElement.dataset.ridePainting !== undefined || doc.documentElement.dataset.rideLocked !== undefined) return;
    sphereInView = es.some((e) => e.isIntersecting);
    reportVis();
    win.genesisSphere?.setPaused?.(!sphereInView);
  }, { rootMargin: '120px 0px' }) : null;
  sphereIo?.observe(genesis);

  const worldPositions = (t) => {
    const compact = W < 520;
    const cx = W * 0.5, cy = H * 0.49;
    const rx = compact ? W * 0.36 : Math.min(W * 0.40, H * 0.78);
    const ry = compact ? H * 0.35 : H * 0.36;
    const count = compact ? Math.min(4, state.wishes.length) : state.wishes.length;
    const baseRot = t * 0.035; // monumental slow celestial drift
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = -Math.PI * 0.82 + (i * Math.PI * 2) / count + baseRot;
      const x = cx + Math.cos(a) * rx;
      const y = cy + Math.sin(a) * ry;
      const depth = 0.82 + 0.24 * Math.sin(a); // foreground worlds slightly larger & brighter
      pts.push({ i, w: state.wishes[i], x, y, a, depth });
    }
    return { compact, cx, cy, rx, ry, pts };
  };

  cv.addEventListener('click', (e) => {
    const r = cv.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const nowT = (win.performance?.now?.() ?? 0) * 0.001;
    const { compact, cx, cy, pts } = worldPositions(nowT);
    const bulbY = cy + (compact ? 6 : 9);
    const flaskR = compact ? 35 : 52;
    let hitWorld = false;
    for (const p of pts) {
      if (Math.hypot(x - p.x, y - p.y) < (compact ? 36 : 48)) {
        p.w.bonded = !p.w.bonded;
        state.pulseAt = win.performance?.now?.() ?? 0;
        spawnPop(p.x, p.y - 26, p.w.bonded ? 'BONDED' : 'DETACHED', p.w.bonded ? '#fde68a' : '#9fb0c2');
        renderUI();
        hitWorld = true;
        break;
      }
    }
    if (!hitWorld && Math.hypot(x - cx, y - bulbY) < flaskR + (compact ? 24 : 32)) {
      state.pulseAt = win.performance?.now?.() ?? 0;
      loadMine();
      loadRealRiders();
    }
  });

  const reduced = !!win.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  function draw(now) {
    raf = 0;
    if (!alive || !visible || doc.hidden) return;
    const nowMs = now || 0;
    const t = nowMs * 0.001;
    const { compact, cx, cy, rx, ry, pts } = worldPositions(t);
    const minD = Math.min(W, H);
    const bondedCount = state.wishes.filter((w) => w.bonded).length;
    const bulbY = cy + (compact ? 6 : 9);
    const flaskR = compact ? 35 : 52;
    const xpR = flaskR + (compact ? 17 : 23);

    const lap = lapNow();
    if (lap.level > state.lastLevel) {
      if (state.lastLevel > 0) { state.levelUpAt = nowMs; state.pulseAt = nowMs; spawnPop(cx, bulbY - flaskR * 1.62, `LEVEL UP · LVL ${lap.level}`, '#fff6c4'); }
      state.lastLevel = lap.level;
    }
    const pulse = Math.max(0, 1 - (nowMs - state.pulseAt) / 900);
    const lvlFlash = Math.max(0, 1 - (nowMs - state.levelUpAt) / 1100);
    const sloshAmp = Math.max(0, pulse * 4.5 + lvlFlash * 5.0 + (lap.fuel > 0 && bondedCount > 0 ? 1.4 : 0));

    ctx.save();
    ctx.scale(DPR, DPR);
    ctx.clearRect(0, 0, W, H);

    // 1. Distant twinkling Dyson galaxy micro-swarms (zero per-star string allocs!)
    for (let i = 0; i < STARS.length; i++) {
      const s = STARS[i];
      const tw = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.4 + s.phase));
      ctx.globalAlpha = s.cyan || s.warm ? tw : tw * 0.65;
      ctx.fillStyle = s.cyan ? '#79c5ea' : s.warm ? '#f0cf74' : '#fbf6ea';
      ctx.fillRect(s.nx * W - s.sz, s.ny * H - s.sz, s.sz * 2, s.sz * 2);
    }
    ctx.globalAlpha = 1;

    // 2. Monumental Dyson Astrolabe Rings (inclined ellipses + batched zodiac ticks)
    ctx.save();
    ctx.strokeStyle = 'rgba(240,207,116,.11)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(240,207,116,.06)';
    ctx.beginPath(); ctx.ellipse(cx, cy, rx * 1.13, ry * 1.13, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(121,197,234,.11)';
    ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.66, ry * 0.66, 0, 0, Math.PI * 2); ctx.stroke();
    // 12 subtle radial Dyson meridian spokes (single batched path!)
    ctx.strokeStyle = 'rgba(240,207,116,.045)';
    ctx.beginPath();
    for (let k = 0; k < 12; k++) {
      const a = k * Math.PI / 6 + t * 0.015;
      const ca = Math.cos(a), sa = Math.sin(a);
      ctx.moveTo(cx + ca * minD * 0.16, cy + sa * minD * 0.16);
      ctx.lineTo(cx + ca * rx * 1.13, cy + sa * ry * 1.13);
    }
    ctx.stroke();
    ctx.restore();

    // 3. ADDITIVE HEX-LATTICE RESONANCE & OUTWARD $WARM WAVEFRONTS (batched into 4 quantized buckets -> <=8 fills/frame!)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const rIn = minD * 0.15, rOut = minD * 0.46, span = rOut - rIn;
    const waves = [];
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.28 + i / 3) % 1;
      waves.push({ r: rIn + ph * span, env: Math.sin(ph * Math.PI), boost: false });
    }
    if (pulse > 0.01) waves.push({ r: rIn + (1 - pulse) * span, env: pulse, boost: true });

    const goldBuckets = [[], [], [], []];
    const redBuckets = [[], [], [], []];
    for (let i = 0; i < hexLattice.length; i++) {
      const h = hexLattice[i];
      let hit = 0;
      for (let wi = 0; wi < waves.length; wi++) {
        const w = waves[wi];
        const band = w.boost ? 56 : 42;
        const delta = Math.abs(h.d - w.r);
        if (delta < band) {
          const s = 1 - delta / band;
          hit += s * s * w.env * (w.boost ? 0.55 : 0.34);
        }
      }
      if (hit < 0.035) continue;
      const a = Math.min(0.65, hit * (h.held ? 1.35 : 0.65));
      const bi = Math.min(3, (a * 6.1) | 0);
      (h.held ? goldBuckets : redBuckets)[bi].push(h.pts);
    }
    const bucketAlphas = [0.09, 0.22, 0.38, 0.56];
    for (let bi = 0; bi < 4; bi++) {
      const gb = goldBuckets[bi];
      if (gb.length) {
        ctx.beginPath();
        for (let i = 0; i < gb.length; i++) {
          const p = gb[i];
          ctx.moveTo(p[0], p[1]); ctx.lineTo(p[2], p[3]); ctx.lineTo(p[4], p[5]);
          ctx.lineTo(p[6], p[7]); ctx.lineTo(p[8], p[9]); ctx.lineTo(p[10], p[11]); ctx.closePath();
        }
        ctx.fillStyle = `rgba(240,207,116,${bucketAlphas[bi]})`;
        ctx.fill();
      }
      const rb = redBuckets[bi];
      if (rb.length) {
        ctx.beginPath();
        for (let i = 0; i < rb.length; i++) {
          const p = rb[i];
          ctx.moveTo(p[0], p[1]); ctx.lineTo(p[2], p[3]); ctx.lineTo(p[4], p[5]);
          ctx.lineTo(p[6], p[7]); ctx.lineTo(p[8], p[9]); ctx.lineTo(p[10], p[11]); ctx.closePath();
        }
        ctx.fillStyle = `rgba(224,83,60,${(bucketAlphas[bi] * 0.85).toFixed(2)})`;
        ctx.fill();
      }
    }

    for (const w of waves) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, w.r * 1.14, w.r, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(240,207,116,${(w.env * (w.boost ? 0.55 : 0.24)).toFixed(2)})`;
      ctx.lineWidth = w.boost ? 2.4 : 1.2;
      ctx.stroke();
    }

    // 4. Sweeping curved Bezier plasma conduits + golden $WARM comets + cyan Snowtrace IP crystals (zero shadowBlur & zero radial gradients!)
    for (const p of pts) {
      const midX = (p.x + cx) * 0.5 - (p.y - cy) * 0.16;
      const midY = (p.y + cy) * 0.5 + (p.x - cx) * 0.12;
      if (p.w.bonded) {
        // Wide warm outer plasma haze + molten gold core filament
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(midX, midY, cx, cy);
        ctx.strokeStyle = 'rgba(224,83,60,.18)'; ctx.lineWidth = 7; ctx.stroke();
        ctx.strokeStyle = 'rgba(240,207,116,.62)'; ctx.lineWidth = 1.9; ctx.stroke();

        // 3 golden $WARM comet pulses flowing IN -> Posiverse core (pre-rendered goldOrb sprite!)
        for (let k = 0; k < 3; k++) {
          const u = (t * 0.42 + k / 3 + p.i * 0.17) % 1;
          const [qx, qy] = quadPoint(p.x, p.y, midX, midY, cx, cy, u);
          ctx.drawImage(sprites.goldOrb, qx - 11, qy - 11, 22, 22);
        }

        // Cyan Snowtrace IP crystal shard shooting OUT -> Neghiverse world (cyanOrb glow sprite + crisp diamond, zero shadowBlur!)
        const cu = (t * 0.30 + p.i * 0.29) % 1;
        const [sx, sy] = quadPoint(cx, cy, midX, midY, p.x, p.y, cu);
        ctx.drawImage(sprites.cyanOrb, sx - 12, sy - 12, 24, 24);
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(Math.PI / 4 + t * 1.4);
        ctx.fillStyle = '#c8f5ff';
        ctx.fillRect(-3.4, -3.4, 6.8, 6.8);
        ctx.restore();
      } else {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.setLineDash([4, 7]);
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(midX, midY, cx, cy);
        ctx.strokeStyle = 'rgba(147,167,179,.22)'; ctx.lineWidth = 1.1; ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }
    ctx.restore(); // end lighter composite

    // 5. REAL registered Claw Riders on outer bisector orbit (phase-locked 30° between worlds -> 0 collisions at all t!)
    if (!compact && state.riders.length && pts.length) {
      const nR = Math.min(state.riders.length, pts.length);
      for (let i = 0; i < nR; i++) {
        const pr = state.riders[i];
        const wA = pts[i];
        const wB = pts[(i + 1) % pts.length];
        const a = wA.a + Math.PI / pts.length;
        const px = cx + Math.cos(a) * rx * 1.14;
        const py = cy + Math.sin(a) * ry * 1.12;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(wA.x, wA.y);
        ctx.strokeStyle = 'rgba(240,207,116,.18)'; ctx.lineWidth = 1; ctx.stroke();
        if (wB && i % 2 === 0) {
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(wB.x, wB.y);
          ctx.strokeStyle = 'rgba(121,197,234,.14)'; ctx.lineWidth = 1; ctx.stroke();
        }
        drawLyssaHex(ctx, px, py, 16, pr.col, 0.22, pr.fill ?? null, pr.img);
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(10,6,14,.92)'; ctx.lineWidth = 3.2;
        ctx.font = '600 9.5px "DM Sans",system-ui,sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeText(pr.label, px, py + 26);
        ctx.fillStyle = 'rgba(240,207,116,.85)';
        ctx.fillText(pr.label, px, py + 26);
      }
    }

    // 6. Dual inclined orbital rings with 8 glowing micro-agents cleanly OUTSIDE the XP ring & pentagon sockets
    const agentRx = xpR + (compact ? 30 : 48);
    const agentRy = agentRx * 0.84;
    ctx.save();
    for (let ring = 0; ring < 2; ring++) {
      const tilt = ring === 0 ? -0.32 : 0.36;
      ctx.save();
      ctx.translate(cx, bulbY);
      ctx.rotate(tilt);
      ctx.strokeStyle = ring === 0 ? 'rgba(240,207,116,.18)' : 'rgba(121,197,234,.15)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(0, 0, agentRx, agentRy, 0, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const a = (ring === 0 ? 1 : -1) * t * (0.42 + bondedCount * 0.05) + i * Math.PI / 2;
        const ax = Math.cos(a) * agentRx, ay = Math.sin(a) * agentRy;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(ax, ay);
        ctx.strokeStyle = ring === 0 ? 'rgba(240,207,116,.16)' : 'rgba(121,197,234,.14)';
        ctx.lineWidth = 0.9; ctx.stroke();
        ctx.beginPath(); ctx.arc(ax, ay, compact ? 3.8 : 4.8, 0, Math.PI * 2);
        ctx.fillStyle = '#120a14'; ctx.fill();
        ctx.strokeStyle = ring === 0 ? '#f0cf74' : '#79c5ea'; ctx.lineWidth = 1.4; ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();

    // 7. LIVE 3D SPINNING SOLANA NEGHIVERSE WORLDS (SwarmGovEngine real 3D canvases!)
    const sorted = pts.slice().sort((a, b) => a.y - b.y);
    for (const p of sorted) {
      const r = (compact ? 25 : 36) * p.depth;
      ctx.save();
      // Cosmic halo behind each world (pre-rendered sprite!)
      if (p.w.bonded) {
        const hr = r * 1.9;
        ctx.drawImage(sprites.worldHalo, p.x - hr, p.y - hr, hr * 2, hr * 2);
      }
      // Neghiverse Pentagonal Dyson Frame
      pentPath(ctx, p.x, p.y, r * 1.14, t * 0.08 * (p.i % 2 ? 1 : -1));
      ctx.fillStyle = p.w.bonded ? 'rgba(17,42,88,.72)' : 'rgba(14,22,40,.65)';
      ctx.fill();
      ctx.strokeStyle = p.w.bonded ? '#f0cf74' : 'rgba(64,128,236,.65)';
      ctx.lineWidth = p.w.bonded ? 2 : 1.3;
      ctx.stroke();

      // Real 3D spinning Goldberg polyhedron from SwarmGovEngine (if loaded), else radiant zodiac sigil
      if (p.w.canvas) {
        ctx.save();
        ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.88, 0, Math.PI * 2); ctx.clip();
        try { ctx.drawImage(p.w.canvas, p.x - r * 0.96, p.y - r * 0.96, r * 1.92, r * 1.92); } catch { /* ignore */ }
        ctx.restore();
      } else {
        ctx.font = compact ? '500 15px Georgia,serif' : '500 20px Georgia,serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fbf6ea'; ctx.fillText(p.w.sign, p.x, p.y + 1);
      }

      // Zodiac sign pill perched at top apex
      ctx.font = compact ? '600 10px Georgia,serif' : '600 12px Georgia,serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = p.w.bonded ? '#f0cf74' : '#7e97ad';
      ctx.fillText(p.w.sign, p.x, p.y - r * 1.36);

      // Razor-sharp world title + rate below
      const label = compact && p.w.name.length > 15 ? `${p.w.name.slice(0, 14)}…` : p.w.name;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(10,6,14,.94)'; ctx.lineWidth = 3.8;
      ctx.font = compact ? '600 9.5px "DM Sans",system-ui,sans-serif' : '600 11px "DM Sans",system-ui,sans-serif';
      ctx.strokeText(label, p.x, p.y + r * 1.32);
      ctx.fillStyle = p.w.bonded ? '#fbf6ea' : '#8aa0b5';
      ctx.fillText(label, p.x, p.y + r * 1.32);
      const sub = p.w.bonded ? `${p.w.seats} ${p.w.seats === 1 ? 'seat' : 'seats'} · Rung ${p.w.rung}` : 'click to bond';
      ctx.font = compact ? '500 8.5px "DM Sans",system-ui,sans-serif' : '500 10px "DM Sans",system-ui,sans-serif';
      ctx.strokeText(sub, p.x, p.y + r * 1.32 + (compact ? 11 : 13));
      ctx.fillStyle = p.w.bonded ? '#f0cf74' : '#586c80';
      ctx.fillText(sub, p.x, p.y + r * 1.32 + (compact ? 11 : 13));
      ctx.restore();
    }

    // 8. CENTRAL BLOWN-GLASS $WARM FLASK + GOLDEN RADIAL XP RING (driven by real router/rider work via harmony-mint)
    drawWarmFlaskAndXp(ctx, cx, bulbY, flaskR, t, lap.part, lap.level, lap.lit, lap.fuel, sloshAmp, lvlFlash, bondedCount, state.color, state.face, compact, pulse, sprites, badgeCache);

    // 9. MMO rising floating numbers (+$WARM / LEVEL UP sparks — crisp outline, zero shadowBlur)
    for (let i = pops.length - 1; i >= 0; i--) {
      const pop = pops[i];
      const age = (nowMs - pop.born) / 1400;
      if (age >= 1) { pops.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = 1 - age * age;
      ctx.font = '700 12px "DM Sans",system-ui,sans-serif';
      ctx.textAlign = 'center';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(10,6,14,.92)';
      ctx.lineWidth = 3.5;
      ctx.strokeText(pop.text, pop.x, pop.y - age * 38);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y - age * 38);
      ctx.restore();
    }

    ctx.restore();
    if (!reduced && alive && visible && !doc.hidden) raf = win.requestAnimationFrame(draw);
  }

  applySocieties(societies);
  if (mine) applyMine(mine);
  if (tank) applyTank(tank);
  renderUI();
  void loadMintWasm().then(() => { renderUI(); if (alive && (reduced || visible)) draw(win.performance?.now?.() ?? 0); }).catch(() => {});
  if (visible) raf = win.requestAnimationFrame(draw);

  return {
    update(patch = {}) {
      if (patch.societies) applySocieties(patch.societies);
      if (patch.mine) applyMine(patch.mine);
      if (patch.tank) applyTank(patch.tank);
      if (patch.face !== undefined) state.face = patch.face;
      if (patch.color) state.color = patch.color;
      if (patch.seat !== undefined) { state.seat = patch.seat; loadMine(); loadRealRiders(); renderUI(); }
      if (patch.painted !== undefined) { state.painted = patch.painted; renderUI(); }
      if (patch.locked !== undefined && isTop) {
        if (patch.locked) { doc.documentElement.dataset.rideLocked = ''; win.genesisSphere?.setPaused?.(true); }
        else { delete doc.documentElement.dataset.rideLocked; win.genesisSphere?.setPaused?.(false); }
      }
      if (reduced || visible) draw(win.performance?.now?.() ?? 0);
    },
    scrollTo() {
      section.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    },
    scrollToUnit0,
    destroy() {
      alive = false;
      if (raf) win.cancelAnimationFrame(raf);
      doc.removeEventListener?.('visibilitychange', onDocVis);
      doc.removeEventListener?.('dl-ride-squad', onSquad);
      closeFantasia();
      ro?.disconnect();
      io?.disconnect();
      sphereIo?.disconnect();
      section.remove();
      modal.remove();
      delete doc.documentElement.dataset.rideSettled;
      delete doc.documentElement.dataset.rideTop;
      delete doc.documentElement.dataset.rideLocked;
      delete doc.documentElement.dataset.ridePainting;
    },
  };
}
