// dl-ride-reel.mjs: Cinema-grade 4.5s 4-Beat Audio-Synced Viral Reel (1080x1920) + Real ISO/IEC 18004 QR + Dynamic 1200x630 /r/<code> OG Card
// Beat 1 (0.0-1.1s): 01 · BIRTH — Deep-space nebula, volumetric golden god-rays, live 3D painted Lyssajudron hex + manga ドン!
// Beat 2 (1.1-2.3s): 02 · 3/12 CHARGE — Gilded 12-pentagon rail ignites on the beat + Slot N+1 circular reticle ◎ + +1 FREE AI WISH
// Beat 3 (2.3-3.5s): 03 · UNIT 0 SLAM — Diving hex slams into true 3D-shaded geodesic Unit 0 polyhedron + photorealistic $WARM Flask ignition
// Beat 4 (3.5-4.5s): 04 · VIRAL STAMP — Saint Seiya SWARMBOOK crimson-gold slash + REAL scannable QR code + CLAIM SLOT N+1/12

import { TWELVE } from './dl-her-wishes.mjs';
import { INTENT } from './dl-her-reel.mjs';
import { load as loadMint, mint } from './mint-wasm.mjs';

const W = 1080, H = 1920, FPS = 30, DURATION_MS = 4500;
const FLASK_URL = new URL('./assets/swarmtrace-flask.webp', import.meta.url).href;
const MIMES = [
  'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
  'video/mp4;codecs=avc1.4d0028,mp4a.40.2',
  'video/mp4',
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=vp8,opus',
  'video/webm;codecs=vp9',
  'video/webm;codecs=vp8',
  'video/webm',
];

const CSS = `
.dl-ride-reel{
  position:fixed;inset:0;z-index:2147483646;
  display:grid;place-items:center;padding:16px;
  background:radial-gradient(ellipse at 50% 42%,rgba(12,8,24,.95),rgba(4,2,8,.98));
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
  color:#fbf6ea;font:400 13px/1.4 "DM Sans",system-ui,sans-serif;
}
.dl-ride-reel[hidden]{display:none!important}
.dl-rr-shell{
  display:grid;justify-items:center;gap:12px;
  width:min(400px,92vw);max-height:95svh;
}
.dl-rr-head{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;
}
.dl-rr-badge{
  display:inline-flex;align-items:center;gap:7px;
  padding:6px 13px;border-radius:999px;
  background:rgba(240,207,116,.13);border:1px solid rgba(240,207,116,.48);
  color:#f9e29c;font:700 10.5px/1 ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;
}
button.dl-rr-close{
  width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.18);
  background:rgba(255,255,255,.07)!important;color:#ece3d0;cursor:pointer;
  font:600 18px/1 sans-serif;display:grid;place-items:center;transition:border-color .14s,color .14s;
}
button.dl-rr-close:hover{border-color:#f0cf74;color:#fff6d6}
.dl-rr-stage{
  position:relative;height:min(62svh,570px);aspect-ratio:9/16;max-width:100%;
  border-radius:22px;overflow:hidden;
  border:1.5px solid rgba(240,207,116,.62);
  background:#06040b;
  box-shadow:0 30px 90px rgba(0,0,0,.84),0 0 48px rgba(240,207,116,.16);
}
.dl-rr-stage canvas,.dl-rr-stage video{
  width:100%;height:100%;display:block;object-fit:contain;background:#06040b;
}
.dl-rr-prog{
  position:absolute;left:12px;right:12px;bottom:12px;z-index:3;
  display:grid;gap:6px;padding:9px 12px;border-radius:14px;
  background:rgba(7,5,14,.88);border:1px solid rgba(240,207,116,.42);
}
.dl-rr-prog[hidden]{display:none!important}
.dl-rr-prog-top{
  display:flex;justify-content:space-between;align-items:center;
  font:700 10.5px/1 ui-monospace,Menlo,monospace;letter-spacing:.1em;color:#f7e2a4;
}
.dl-rr-prog-track{height:4px;border-radius:999px;background:rgba(255,255,255,.13);overflow:hidden}
.dl-rr-prog-fill{height:100%;width:0%;background:linear-gradient(90deg,#cf2338,#f0cf74,#86efac);transition:width .08s linear}
.dl-rr-linkbar{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;
  padding:6px 7px 6px 14px;border-radius:999px;
  background:rgba(15,10,24,.94);border:1px solid rgba(240,207,116,.34);
  box-sizing:border-box;
}
.dl-rr-url{
  min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
  font:600 11.5px/1 ui-monospace,Menlo,monospace;color:#f7e2a4;
}
button.dl-rr-copy{
  flex:none;border:0;border-radius:999px;padding:8px 13px;cursor:pointer;
  background:rgba(240,207,116,.2)!important;color:#fff6d6;
  font:700 10.5px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;
}
button.dl-rr-copy:hover{background:#f0cf74!important;color:#120810}
.dl-rr-actions{
  width:100%;display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;
}
button.dl-rr-btn,a.dl-rr-btn{
  flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;gap:6px;
  min-height:42px;padding:0 12px;border-radius:999px;cursor:pointer;text-decoration:none;white-space:nowrap;
  border:1px solid rgba(240,207,116,.44);background:rgba(18,12,26,.94)!important;color:#f7e4b2;
  font:700 12px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.03em;
  transition:transform .14s,border-color .14s;
}
button.dl-rr-btn:hover,a.dl-rr-btn:hover{border-color:#fff3c4;transform:translateY(-1px)}
button.dl-rr-btn.primary,a.dl-rr-btn.primary{
  border:0;background:linear-gradient(135deg,#cf2338 0%,#e58b28 58%,#f3cf72 100%)!important;color:#fffdf6;
  box-shadow:0 10px 26px rgba(207,35,56,.36);
}
button.dl-rr-btn[disabled]{opacity:.45;pointer-events:none}
button.dl-rr-btn[hidden]{display:none!important}
`;

function ensureStyles(doc) {
  let st = doc.getElementById('dl-ride-reel-css');
  if (!st) {
    st = doc.createElement('style');
    st.id = 'dl-ride-reel-css';
    st.textContent = CSS;
    doc.head.append(st);
  }
}

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const easeOut = (x) => 1 - (1 - clamp01(x)) ** 3;
const easeBack = (x) => {
  const u = clamp01(x) - 1, k = 1.65;
  return 1 + (k + 1) * u * u * u + k * u * u;
};

// Deterministic starfield (220 stars) + ember seeds
const STARS = (() => {
  let s = 133791;
  const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
  const out = [];
  for (let i = 0; i < 220; i++) {
    const hero = i < 20;
    out.push({
      x: rnd(),
      y: rnd(),
      r: hero ? 2.2 + rnd() * 2.2 : 0.7 + rnd() * 1.4,
      a: hero ? 0.65 + rnd() * 0.35 : 0.22 + rnd() * 0.55,
      tw: 1.2 + rnd() * 3.8,
      ph: rnd() * Math.PI * 2,
      col: i % 5 === 0 ? '#ffe7a8' : i % 7 === 0 ? '#a8d4ff' : '#f8f5ff',
      hero,
    });
  }
  return out;
})();

// Exact Dyson Society Goldberg Polyhedron GP(1,1) — Truncated Icosahedron (12 Pentagons + 20 Hexagons = 32 faces, 60 vertices)
const GOLDBERG = (() => {
  const phi = (1 + Math.sqrt(5)) / 2;
  const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const baseV = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ].map(norm);
  const baseF = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];
  const verts = [];
  const edgePt = new Map();
  const pt = (u, v) => {
    const k = `${u}_${v}`;
    if (edgePt.has(k)) return edgePt.get(k);
    const a = baseV[u], b = baseV[v];
    const idx = verts.length;
    verts.push(norm([(2 * a[0] + b[0]) / 3, (2 * a[1] + b[1]) / 3, (2 * a[2] + b[2]) / 3]));
    edgePt.set(k, idx);
    return idx;
  };
  const faces = [];
  // 1. 12 regular PENTAGONS (one per original icosahedron vertex)
  const adj = Array.from({ length: 12 }, () => new Set());
  for (const [a, b, c] of baseF) {
    adj[a].add(b); adj[a].add(c);
    adj[b].add(a); adj[b].add(c);
    adj[c].add(a); adj[c].add(b);
  }
  for (let u = 0; u < 12; u++) {
    const n = baseV[u];
    const ref = Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    const t1 = norm(cross(ref, n));
    const t2 = cross(n, t1);
    const ring = [...adj[u]].map((v) => {
      const idx = pt(u, v);
      const p = verts[idx];
      return { idx, ang: Math.atan2(dot(p, t2), dot(p, t1)) };
    }).sort((a, b) => a.ang - b.ang).map((x) => x.idx);
    faces.push({ type: 'pent', idx: u, pts: ring, normal: n });
  }
  // 2. 20 regular HEXAGONS (one per original icosahedron triangle)
  for (let fi = 0; fi < baseF.length; fi++) {
    const [a, b, c] = baseF[fi];
    const ring = [pt(a, b), pt(b, a), pt(b, c), pt(c, b), pt(c, a), pt(a, c)];
    const va = baseV[a], vb = baseV[b], vc = baseV[c];
    const n = norm([(va[0] + vb[0] + vc[0]) / 3, (va[1] + vb[1] + vc[1]) / 3, (va[2] + vb[2] + vc[2]) / 3]);
    faces.push({ type: 'hex', idx: fi, pts: ring, normal: n });
  }
  return { verts, faces };
})();

function pentPath(g, x, y, r, rot = 0) {
  g.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = rot + i * (Math.PI * 2 / 5) - Math.PI / 2;
    if (i) g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    else g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  g.closePath();
}

function hexPath(g, x, y, r, rot = 0) {
  g.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = rot + i * (Math.PI / 3) - Math.PI / 2;
    if (i) g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    else g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  g.closePath();
}

function roundRectPath(g, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

/** Rich deep-space nebula + crisp procedural starfield + celestial astrolabe rings (works at any aspect ratio) */
function drawCosmos(g, w, h, t = 0) {
  const bg = g.createLinearGradient(0, 0, w * 0.25, h);
  bg.addColorStop(0, '#05040b');
  bg.addColorStop(0.45, '#0c081a');
  bg.addColorStop(0.8, '#080c1c');
  bg.addColorStop(1, '#04050c');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  // Diagonal Milky Way sapphire + crimson-gold nebula clouds
  g.save();
  g.globalCompositeOperation = 'lighter';
  const clouds = [
    [w * 0.22, h * 0.24, Math.max(w, h) * 0.42, 'rgba(42, 74, 152, 0.16)'],
    [w * 0.78, h * 0.36, Math.max(w, h) * 0.38, 'rgba(148, 36, 68, 0.13)'],
    [w * 0.50, h * 0.52, Math.max(w, h) * 0.44, 'rgba(214, 162, 66, 0.085)'],
    [w * 0.26, h * 0.78, Math.max(w, h) * 0.36, 'rgba(38, 66, 140, 0.15)'],
  ];
  for (const [cx, cy, rad, col] of clouds) {
    const rg = g.createRadialGradient(cx, cy, 0, cx, cy, rad);
    rg.addColorStop(0, col);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2); g.fill();
  }
  g.restore();

  // Crisp twinkling starfield
  g.save();
  for (const s of STARS) {
    const sx = s.x * w, sy = s.y * h;
    const tw = 0.72 + 0.28 * Math.sin(t * s.tw + s.ph);
    g.globalAlpha = s.a * tw;
    g.fillStyle = s.col;
    g.beginPath(); g.arc(sx, sy, s.r, 0, Math.PI * 2); g.fill();
    if (s.hero) {
      g.strokeStyle = s.col;
      g.lineWidth = 1.2;
      g.globalAlpha = s.a * tw * 0.55;
      const arm = s.r * 3.8;
      g.beginPath();
      g.moveTo(sx - arm, sy); g.lineTo(sx + arm, sy);
      g.moveTo(sx, sy - arm); g.lineTo(sx, sy + arm);
      g.stroke();
    }
  }
  g.restore();

  // Subtle rotating gilded celestial astrolabe rings
  const cx = w * 0.5, cy = h * 0.46;
  const rBase = Math.min(w, h) * 0.40;
  g.save();
  g.translate(cx, cy);
  g.rotate(t * 0.12);
  g.strokeStyle = 'rgba(240, 207, 116, 0.14)'; g.lineWidth = 1.8;
  g.beginPath(); g.arc(0, 0, rBase, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = 'rgba(240, 207, 116, 0.09)'; g.lineWidth = 1.4;
  g.beginPath(); g.arc(0, 0, rBase * 1.18, 0, Math.PI * 2); g.stroke();
  // Degree ticks around outer astrolabe ring
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const major = i % 6 === 0;
    const r0 = rBase * (major ? 0.965 : 0.985), r1 = rBase * 1.02;
    g.strokeStyle = major ? 'rgba(240, 207, 116, 0.34)' : 'rgba(240, 207, 116, 0.14)';
    g.lineWidth = major ? 2.2 : 1.1;
    g.beginPath();
    g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    g.stroke();
  }
  g.restore();
}

function drawPentagonRail(g, cx, cy, totalW, pentagons, eyeCol, revealCount, pulsePhase) {
  const padX = totalW * 0.025;
  const railH = totalW * 0.118;
  const rx = cx - totalW / 2;
  const ry = cy - railH / 2;

  g.save();
  // Soft warm ambient glow behind rail
  const glow = g.createRadialGradient(cx, cy, railH * 0.2, cx, cy, totalW * 0.56);
  glow.addColorStop(0, 'rgba(240, 207, 116, 0.14)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = glow;
  g.fillRect(rx - 40, ry - 48, totalW + 80, railH + 96);

  // Outer obsidian + brushed gold double-bezel housing
  roundRectPath(g, rx, ry, totalW, railH, 16);
  g.fillStyle = 'rgba(10, 8, 18, 0.94)';
  g.fill();
  const bezel = g.createLinearGradient(rx, ry, rx + totalW, ry + railH);
  bezel.addColorStop(0, '#fae29e');
  bezel.addColorStop(0.5, '#c99738');
  bezel.addColorStop(1, '#fae29e');
  g.lineWidth = 2.6;
  g.strokeStyle = bezel;
  g.stroke();
  roundRectPath(g, rx + 5, ry + 5, totalW - 10, railH - 10, 12);
  g.lineWidth = 1.1;
  g.strokeStyle = 'rgba(240, 207, 116, 0.28)';
  g.stroke();

  const innerW = totalW - padX * 2;
  const step = innerW / TWELVE;
  const box = Math.min(step * 0.84, railH * 0.68);
  const nextIdx = pentagons < TWELVE ? pentagons : -1;

  for (let i = 0; i < TWELVE; i++) {
    const sx = rx + padX + step * (i + 0.5);
    const sy = cy;
    const isFilled = i < pentagons && i < revealCount;
    const isNext = i === nextIdx;

    if (isFilled) {
      const popScale = pulsePhase > 0 && i === Math.floor(revealCount) - 1
        ? 1 + 0.14 * Math.abs(Math.sin(pulsePhase * 6))
        : 1;
      g.save();
      g.translate(sx, sy);
      g.scale(popScale, popScale);
      // Warm tile glow
      const glowTile = g.createRadialGradient(0, 0, box * 0.15, 0, 0, box * 0.88);
      glowTile.addColorStop(0, 'rgba(255, 232, 146, 0.36)');
      glowTile.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = glowTile;
      g.beginPath(); g.arc(0, 0, box * 0.88, 0, Math.PI * 2); g.fill();
      // Brushed gold tile
      const tg = g.createLinearGradient(-box / 2, -box / 2, box / 2, box / 2);
      tg.addColorStop(0, '#fff4be');
      tg.addColorStop(0.5, '#e8b94e');
      tg.addColorStop(1, '#b0761c');
      roundRectPath(g, -box / 2, -box / 2, box, box, 8);
      g.fillStyle = tg;
      g.fill();
      g.lineWidth = 1.6;
      g.strokeStyle = '#fff8d8';
      g.stroke();
      // Luminous painted pentagon inside
      pentPath(g, 0, 1, box * 0.36);
      g.fillStyle = eyeCol || '#a8f97c';
      g.fill();
      g.lineWidth = 2;
      g.strokeStyle = '#1b1409';
      g.stroke();
      g.restore();
    } else if (isNext) {
      const pulse = pulsePhase > 0 ? 0.5 + 0.5 * Math.sin(pulsePhase * 7.5) : 0.45;
      const cr = box * (0.52 + pulse * 0.045);
      g.save();
      g.beginPath(); g.arc(sx, sy, cr + 4.5, 0, Math.PI * 2);
      g.strokeStyle = `rgba(240, 207, 116, ${(0.3 + pulse * 0.35).toFixed(2)})`;
      g.lineWidth = 3.2; g.stroke();
      g.beginPath(); g.arc(sx, sy, cr, 0, Math.PI * 2);
      g.fillStyle = 'rgba(24, 18, 12, 0.92)'; g.fill();
      g.strokeStyle = '#f7df94'; g.lineWidth = 2.4; g.stroke();
      pentPath(g, sx, sy + 1, box * 0.30);
      g.strokeStyle = '#f5d67e'; g.lineWidth = 2.5; g.stroke();
      g.restore();
    } else {
      roundRectPath(g, sx - box / 2, sy - box / 2, box, box, 7);
      g.fillStyle = 'rgba(18, 15, 24, 0.88)'; g.fill();
      g.lineWidth = 1.2; g.strokeStyle = 'rgba(184, 154, 86, 0.32)'; g.stroke();
      pentPath(g, sx, sy + 1, box * 0.25);
      g.lineWidth = 1.6; g.strokeStyle = 'rgba(184, 154, 86, 0.38)'; g.stroke();
    }
  }
  g.restore();
}

/** True 3D-shaded Dyson Society Goldberg Polyhedron GP(1,1) — 12 Pentagons + 20 Hexagons with brushed gold seams */
function drawUnit0Polyhedron(g, cx, cy, R, rotY, rotX = 0.28, pentagons = 3) {
  g.save();
  // Atmospheric sapphire + gold aura
  g.save();
  g.globalCompositeOperation = 'lighter';
  const halo = g.createRadialGradient(cx, cy, R * 0.3, cx, cy, R * 1.55);
  halo.addColorStop(0, 'rgba(240, 207, 116, 0.34)');
  halo.addColorStop(0.5, 'rgba(44, 88, 184, 0.24)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = halo;
  g.beginPath(); g.arc(cx, cy, R * 1.55, 0, Math.PI * 2); g.fill();
  g.restore();

  // Back half of tilted equatorial golden ring
  g.save();
  g.translate(cx, cy); g.rotate(-0.22);
  g.beginPath(); g.ellipse(0, 0, R * 1.36, R * 0.34, 0, Math.PI, Math.PI * 2);
  g.strokeStyle = 'rgba(240, 207, 116, 0.38)'; g.lineWidth = 3; g.stroke();
  g.restore();

  // Rotate all 60 vertices in true 3D
  const cyR = Math.cos(rotY), syR = Math.sin(rotY);
  const cxR = Math.cos(rotX), sxR = Math.sin(rotX);
  const rot3 = ([vx, vy, vz]) => {
    const x1 = vx * cyR + vz * syR;
    const z1 = -vx * syR + vz * cyR;
    const y2 = vy * cxR - z1 * sxR;
    const z2 = vy * sxR + z1 * cxR;
    return [x1, y2, z2];
  };
  const proj = GOLDBERG.verts.map((v) => {
    const [x1, y2, z2] = rot3(v);
    const persp = 3.2 / (3.2 - z2 * 0.58);
    return { x: cx + x1 * R * persp, y: cy + y2 * R * persp, z: z2 };
  });

  // Backface-culled & depth-sorted 12 pentagons + 20 hexagons
  const litFaces = [];
  const lx = -0.45, ly = -0.58, lz = 0.68;
  for (const f of GOLDBERG.faces) {
    const [nx, ny, nz] = rot3(f.normal);
    if (nz < -0.14) continue;
    const ndotl = Math.max(0, nx * lx + ny * ly + nz * lz);
    const corners = f.pts.map((i) => proj[i]);
    const avgZ = corners.reduce((s, p) => s + p.z, 0) / corners.length;
    litFaces.push({ type: f.type, idx: f.idx, corners, z: avgZ, ndotl });
  }
  litFaces.sort((u, v) => u.z - v.z);

  // Subtle dark sphere core behind faces
  g.beginPath(); g.arc(cx, cy, R * 0.97, 0, Math.PI * 2);
  g.fillStyle = '#060c1d'; g.fill();

  for (const f of litFaces) {
    g.beginPath();
    for (let i = 0; i < f.corners.length; i++) {
      const p = f.corners[i];
      if (i) g.lineTo(p.x, p.y);
      else g.moveTo(p.x, p.y);
    }
    g.closePath();

    if (f.type === 'pent') {
      const charged = f.idx < pentagons;
      if (charged) {
        const rC = Math.round(168 + f.ndotl * 84);
        const gC = Math.round(122 + f.ndotl * 96);
        const bC = Math.round(32 + f.ndotl * 72);
        g.fillStyle = `rgb(${rC},${gC},${bC})`;
      } else {
        const rC = Math.round(32 + f.ndotl * 46);
        const gC = Math.round(34 + f.ndotl * 48);
        const bC = Math.round(58 + f.ndotl * 64);
        g.fillStyle = `rgb(${rC},${gC},${bC})`;
      }
      g.fill();
      g.lineWidth = charged ? 3.2 : 2.5;
      g.strokeStyle = charged ? '#fff4be' : `rgba(244, 212, 122, ${(0.58 + f.ndotl * 0.42).toFixed(2)})`;
      g.stroke();
    } else {
      // Deep royal sapphire hexagons with subtle specular highlight
      const rC = Math.round(11 + f.ndotl * 28 + Math.pow(f.ndotl, 4) * 58);
      const gC = Math.round(23 + f.ndotl * 52 + Math.pow(f.ndotl, 4) * 56);
      const bC = Math.round(52 + f.ndotl * 92 + Math.pow(f.ndotl, 4) * 44);
      g.fillStyle = `rgb(${rC},${gC},${bC})`;
      g.fill();
      g.lineWidth = 2.2;
      g.strokeStyle = `rgba(240, 207, 116, ${(0.42 + f.ndotl * 0.56).toFixed(2)})`;
      g.stroke();
    }
  }

  // Front half of tilted equatorial golden ring
  g.save();
  g.translate(cx, cy); g.rotate(-0.22);
  g.beginPath(); g.ellipse(0, 0, R * 1.36, R * 0.34, 0, 0, Math.PI);
  g.strokeStyle = '#f8e094'; g.lineWidth = 3.5; g.stroke();
  g.restore();
  g.restore();
}

let flaskSprite = null;
function getFlaskSprite(flaskImg) {
  if (flaskSprite || !flaskImg?.complete || !flaskImg.naturalWidth) return flaskSprite;
  const s = 512, cv = flaskImg.ownerDocument.createElement('canvas');
  cv.width = s; cv.height = s;
  const fg = cv.getContext('2d');
  const drawS = s * 1.12;
  fg.drawImage(flaskImg, (s - drawS) / 2, (s - drawS) / 2, drawS, drawS);
  fg.globalCompositeOperation = 'destination-in';
  const alpha = fg.createRadialGradient(s / 2, s * 0.52, s * 0.17, s / 2, s / 2, s * 0.42);
  alpha.addColorStop(0, 'rgba(0,0,0,1)');
  alpha.addColorStop(0.62, 'rgba(0,0,0,0.92)');
  alpha.addColorStop(0.84, 'rgba(0,0,0,0.28)');
  alpha.addColorStop(1, 'rgba(0,0,0,0)');
  fg.fillStyle = alpha;
  fg.fillRect(0, 0, s, s);
  flaskSprite = cv;
  return flaskSprite;
}

/** Photorealistic $WARM Alchemical Flask (alpha-feathered sprite from swarmtrace-flask.webp + golden ember glow) */
function drawWarmFlask(g, flaskImg, cx, cy, size, energy, t) {
  g.save();
  // Ambient golden alchemy glow
  g.save();
  g.globalCompositeOperation = 'lighter';
  const rg = g.createRadialGradient(cx, cy + size * 0.08, size * 0.06, cx, cy, size * 0.64);
  rg.addColorStop(0, `rgba(255, 220, 120, ${(0.36 + 0.28 * energy).toFixed(2)})`);
  rg.addColorStop(0.5, `rgba(224, 134, 34, ${(0.18 + 0.14 * energy).toFixed(2)})`);
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = rg;
  g.beginPath(); g.arc(cx, cy, size * 0.64, 0, Math.PI * 2); g.fill();
  g.restore();

  const sp = getFlaskSprite(flaskImg);
  if (sp) {
    g.drawImage(sp, cx - size / 2, cy - size / 2, size, size);
  } else {
    // Clean fallback silhouette if image hasn't loaded yet
    g.beginPath(); g.arc(cx, cy + size * 0.08, size * 0.26, 0, Math.PI * 2);
    g.fillStyle = 'rgba(240, 180, 56, 0.32)'; g.fill();
    g.lineWidth = 3; g.strokeStyle = '#f5da88'; g.stroke();
  }

  // Rising golden sparks / embers
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 10; i++) {
    const u = ((t * 0.85 + i * 0.17) % 1);
    const px = cx + Math.sin(i * 2.4 + t * 3.2) * size * 0.20;
    const py = cy + size * 0.22 - u * size * 0.56;
    g.globalAlpha = Math.sin(u * Math.PI) * 0.85;
    g.fillStyle = i % 2 ? '#fff4be' : '#f2b844';
    g.beginPath(); g.arc(px, py, 2.5 + (i % 3) * 1.4, 0, Math.PI * 2); g.fill();
  }
  g.restore();
  g.restore();
}

// Cache real ISO/IEC 18004 QR matrices per URL so we compute once per code
const qrCache = new Map();
function getQrMatrix(url) {
  if (qrCache.has(url)) return qrCache.get(url);
  const m = mint.encodeQr(url, 'M');
  qrCache.set(url, m);
  return m;
}

/** REAL, 100% SCANNABLE ISO/IEC 18004 QR CODE with 4-module quiet zone & pixel-snapped modules */
function drawRealQrBadge(g, cx, cy, boxSize, url) {
  const qr = getQrMatrix(url);
  const quiet = 4;
  const totalMods = qr.n + quiet * 2;
  const cell = Math.floor(boxSize / totalMods);
  const innerSize = cell * totalMods;
  const frameSize = innerSize + 24;
  const fx = Math.round(cx - frameSize / 2);
  const fy = Math.round(cy - frameSize / 2);
  const qx = Math.round(cx - innerSize / 2);
  const qy = Math.round(cy - innerSize / 2);

  g.save();
  // Subtle golden halo behind QR frame
  const halo = g.createRadialGradient(cx, cy, frameSize * 0.25, cx, cy, frameSize * 0.85);
  halo.addColorStop(0, 'rgba(240, 207, 116, 0.24)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = halo;
  g.fillRect(fx - 40, fy - 40, frameSize + 80, frameSize + 80);

  // Outer brushed-gold metallic bezel
  roundRectPath(g, fx, fy, frameSize, frameSize, 20);
  const bgFrame = g.createLinearGradient(fx, fy, fx + frameSize, fy + frameSize);
  bgFrame.addColorStop(0, '#fff4be');
  bgFrame.addColorStop(0.5, '#d9a43c');
  bgFrame.addColorStop(1, '#fff4be');
  g.fillStyle = '#0e0a16';
  g.fill();
  g.lineWidth = 4;
  g.strokeStyle = bgFrame;
  g.stroke();

  // Pure high-contrast white quiet-zone plate for instant camera recognition
  roundRectPath(g, qx - 4, qy - 4, innerSize + 8, innerSize + 8, 12);
  g.fillStyle = '#ffffff';
  g.fill();

  // Razor-sharp integer-aligned QR modules (zero anti-aliasing blur!)
  g.fillStyle = '#0a0712';
  for (let r = 0; r < qr.n; r++) {
    for (let c = 0; c < qr.n; c++) {
      if (qr.isDark(r, c)) {
        g.fillRect(qx + (c + quiet) * cell, qy + (r + quiet) * cell, cell, cell);
      }
    }
  }
  g.restore();
}

/** Heroic double-beveled brushed gold Hexagon framing the user's painted 3D Lyssajudron */
function drawLyssaBadge(g, img, cx, cy, r, glow = 0.8) {
  g.save();
  if (glow > 0) {
    g.save();
    g.globalCompositeOperation = 'lighter';
    const rg = g.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.75);
    rg.addColorStop(0, `rgba(255, 228, 138, ${(0.44 * glow).toFixed(2)})`);
    rg.addColorStop(0.45, `rgba(207, 35, 56, ${(0.22 * glow).toFixed(2)})`);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.beginPath(); g.arc(cx, cy, r * 1.75, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  // Deep obsidian-violet cosmic core
  hexPath(g, cx, cy, r);
  const bgHex = g.createRadialGradient(cx, cy - r * 0.14, r * 0.08, cx, cy, r);
  bgHex.addColorStop(0, '#26183d');
  bgHex.addColorStop(0.62, '#120b20');
  bgHex.addColorStop(1, '#080510');
  g.fillStyle = bgHex;
  g.fill();

  // User's live-painted 3D Lyssajudron cleanly cropped inside inner hex
  if (img) {
    g.save();
    hexPath(g, cx, cy, r * 0.93);
    g.clip();
    const sw = img.width || 512, sh = img.height || 512;
    const s = Math.min(sw, sh) * 0.42;
    try { g.drawImage(img, (sw - s) / 2, sh * 0.48 - s / 2, s, s, cx - r, cy - r, r * 2, r * 2); } catch { /* ignore */ }
    g.restore();
  }

  // Outer brushed-gold metallic bevel rim + inner filigree stroke
  const rim = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  rim.addColorStop(0, '#fff7cf');
  rim.addColorStop(0.32, '#eab949');
  rim.addColorStop(0.65, '#9d6819');
  rim.addColorStop(1, '#fff3bf');
  hexPath(g, cx, cy, r);
  g.lineWidth = Math.max(6, r * 0.052);
  g.strokeStyle = rim;
  g.stroke();

  hexPath(g, cx, cy, r * 0.91);
  g.lineWidth = 1.6;
  g.strokeStyle = 'rgba(255, 245, 200, 0.36)';
  g.stroke();
  g.restore();
}

/** Volumetric additive golden god-rays for Beat 1 Awakening */
function drawGodRays(g, cx, cy, maxR, t, alpha = 1) {
  g.save();
  g.translate(cx, cy);
  g.rotate(t * 0.18);
  g.globalCompositeOperation = 'lighter';
  const count = 12;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const halfW = (i % 2 === 0 ? 0.11 : 0.06);
    const rayR = maxR * (i % 2 === 0 ? 1.0 : 0.78);
    g.save();
    g.rotate(a);
    const lg = g.createLinearGradient(0, 0, rayR, 0);
    lg.addColorStop(0, `rgba(255, 236, 160, ${(0.24 * alpha).toFixed(3)})`);
    lg.addColorStop(0.38, `rgba(235, 178, 66, ${(0.09 * alpha).toFixed(3)})`);
    lg.addColorStop(1, 'rgba(235, 178, 66, 0)');
    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(rayR, Math.tan(halfW) * rayR);
    g.lineTo(rayR, -Math.tan(halfW) * rayR);
    g.closePath();
    g.fill();
    g.restore();
  }
  g.restore();
}

/** Synthesize copyright-free Fantasia cosmic pad + taiko ドン! & ドクン SFX into a MediaStreamTrack */
function createReelAudio(win, pentagons) {
  const AC = win.AudioContext || win.webkitAudioContext;
  if (!AC) return null;
  try {
    const ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume?.().catch(() => {});
    const dest = ctx.createMediaStreamDestination();
    const master = ctx.createGain();
    master.gain.value = 0.72;
    master.connect(dest);
    const t0 = ctx.currentTime + 0.04;

    const padFreqs = [73.42, 110.0, 174.61, 261.63, 329.63];
    for (let i = 0; i < padFreqs.length; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i < 2 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(padFreqs[i], t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(i < 2 ? 0.14 : 0.06, t0 + 0.9);
      gain.gain.setValueAtTime(i < 2 ? 0.14 : 0.06, t0 + 3.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 4.48);
      osc.connect(gain); gain.connect(master);
      osc.start(t0); osc.stop(t0 + 4.55);
    }

    const hit = (offsetS, bassHz = 115, bellHz = 587.33, vol = 0.45) => {
      const at = t0 + offsetS;
      const sub = ctx.createOscillator(), sg = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(bassHz, at);
      sub.frequency.exponentialRampToValueAtTime(34, at + 0.28);
      sg.gain.setValueAtTime(vol, at);
      sg.gain.exponentialRampToValueAtTime(0.0001, at + 0.34);
      sub.connect(sg); sg.connect(master);
      sub.start(at); sub.stop(at + 0.36);

      const bell = ctx.createOscillator(), bg = ctx.createGain();
      bell.type = 'triangle';
      bell.frequency.setValueAtTime(bellHz, at);
      bg.gain.setValueAtTime(vol * 0.32, at);
      bg.gain.exponentialRampToValueAtTime(0.0001, at + 0.48);
      bell.connect(bg); bg.connect(master);
      bell.start(at); bell.stop(at + 0.5);
    };

    hit(0.14, 130, 587.33, 0.48);
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
    const litSteps = Math.max(1, Math.min(pentagons, 4));
    for (let i = 0; i < litSteps; i++) hit(1.18 + i * 0.21, 95, notes[i % notes.length], 0.26);
    hit(2.02, 110, 1046.5, 0.36);
    hit(2.42, 155, 440.0, 0.58);
    hit(2.60, 88, 880.0, 0.36);
    hit(3.55, 110, 587.33, 0.44);
    hit(3.58, 73.42, 880.0, 0.30);
    hit(3.61, 73.42, 1174.66, 0.26);

    return {
      track: dest.stream.getAudioTracks()[0] || null,
      close: () => { try { ctx.close?.(); } catch { /* ignore */ } },
    };
  } catch {
    return null;
  }
}

/** Exported frame renderer (1080x1920) for live recording AND automated frame-by-frame QA */
export function renderReelFrame(g, elapsedMs, { herCanvas = null, flaskImg = null, pentagons = 3, eyeCol = '#a8f97c', code = 'SWARMBOOK0', shortUrl = '' } = {}) {
  const t = elapsedMs * 0.001;
  const nextSlot = Math.min(TWELVE, pentagons + 1);
  const fullUrl = shortUrl || `https://swarmbook.com/r/${code}`;

  drawCosmos(g, W, H, t);

  // Subtle gilded inner frame hairline across all 4 beats
  g.save();
  roundRectPath(g, 28, 28, W - 56, H - 56, 36);
  g.lineWidth = 2; g.strokeStyle = 'rgba(240, 207, 116, 0.22)'; g.stroke();
  g.restore();

  // ── BEAT 1 (0.0 - 1.1s): 01 · BIRTH ──
  if (elapsedMs < 1100) {
    const u = elapsedMs / 1100;
    const sc = 0.72 + 0.30 * easeBack(u * 1.6);

    drawGodRays(g, W / 2, H * 0.47, 740, t, 0.95);

    // Dual gilded orbital rings framing the hero hexagon
    g.save();
    g.translate(W / 2, H * 0.47);
    g.strokeStyle = 'rgba(240, 207, 116, 0.34)'; g.lineWidth = 2.5;
    g.beginPath(); g.arc(0, 0, 385, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(240, 207, 116, 0.16)'; g.lineWidth = 1.8;
    g.beginPath(); g.arc(0, 0, 445, 0, Math.PI * 2); g.stroke();
    for (let i = 0; i < 3; i++) {
      const a = t * 1.4 + i * (Math.PI * 2 / 3);
      g.fillStyle = '#fff3be';
      g.beginPath(); g.arc(Math.cos(a) * 385, Math.sin(a) * 385, 7, 0, Math.PI * 2); g.fill();
    }
    g.restore();

    drawLyssaBadge(g, herCanvas, W / 2, H * 0.47, 305 * sc, 1.0);

    // Top editorial header
    g.save();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#f3d47d';
    g.font = '700 30px "DM Sans",system-ui,sans-serif';
    g.fillText('THE DYSON SOCIETY · UNIT 0', W / 2, 162);
    g.strokeStyle = 'rgba(240, 207, 116, 0.36)'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(W / 2 - 180, 198); g.lineTo(W / 2 + 180, 198); g.stroke();

    // Crisp manga ドン! impact at top-right (0.14s - 0.95s)
    if (elapsedMs >= 140 && elapsedMs < 960) {
      const du = (elapsedMs - 140) / 820;
      const ds = easeBack(du * 4.5);
      g.save();
      g.translate(W * 0.76, H * 0.23); g.rotate(-0.16); g.scale(ds, ds);
      g.globalAlpha = du > 0.75 ? (1 - du) / 0.25 : 1;
      g.font = '900 124px "Hiragino Sans","Noto Sans JP",sans-serif';
      g.lineJoin = 'round'; g.lineWidth = 20; g.strokeStyle = '#09060f'; g.strokeText('ドン!', 0, 0);
      g.fillStyle = '#fff5cc'; g.fillText('ドン!', 0, 0);
      g.restore();
    }

    // Bottom awakening caption
    g.fillStyle = 'rgba(251, 246, 234, 0.9)';
    g.font = '700 34px "DM Sans",system-ui,sans-serif';
    g.fillText('HEXAGON AWAKENED', W / 2, H * 0.83);
    g.fillStyle = 'rgba(240, 207, 116, 0.72)';
    g.font = '600 24px ui-monospace,Menlo,monospace';
    g.fillText('01 / 04 · BIRTH', W / 2, H * 0.885);
    g.restore();
  }
  // ── BEAT 2 (1.1 - 2.3s): 02 · 3/12 CHARGE ──
  else if (elapsedMs < 2300) {
    const u = (elapsedMs - 1100) / 1200;

    g.save();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#f3d47d';
    g.font = '700 28px "DM Sans",system-ui,sans-serif';
    g.fillText('SWARM SQUAD PROGRESS', W / 2, 136);
    g.restore();

    // Heroic Lyssajudron crest upper-center
    const crestY = H * 0.30;
    drawLyssaBadge(g, herCanvas, W / 2, crestY, 225, 0.9);

    // Golden energy beam down from hex to rail
    const railY = H * 0.555;
    g.save();
    g.globalCompositeOperation = 'lighter';
    const beam = g.createLinearGradient(W / 2, crestY + 190, W / 2, railY - 40);
    beam.addColorStop(0, 'rgba(240, 207, 116, 0.42)');
    beam.addColorStop(1, 'rgba(240, 207, 116, 0.04)');
    g.fillStyle = beam;
    g.beginPath();
    g.moveTo(W / 2 - 22, crestY + 190); g.lineTo(W / 2 + 22, crestY + 190);
    g.lineTo(W / 2 + 120, railY - 40); g.lineTo(W / 2 - 120, railY - 40);
    g.closePath(); g.fill();
    g.restore();

    // Precision 12-pentagon progress rail igniting slot by slot
    const reveal = Math.min(pentagons, Math.floor((elapsedMs - 1100) / 140) + 1);
    const slide = (1 - easeBack(u * 3.2)) * 90;
    drawPentagonRail(g, W / 2, railY + slide, 950, pentagons, eyeCol, reveal, t);

    // Bold 3/12 + metallic gold SLOT 4/12 OPEN pill
    g.save();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#ffffff';
    g.font = '800 88px "DM Sans",system-ui,sans-serif';
    g.fillText(`${pentagons}/${TWELVE}`, W * 0.25, railY + 162);

    const pillX = W * 0.41, pillY = railY + 114, pillW = 528, pillH = 96;
    const pg = g.createLinearGradient(pillX, pillY, pillX + pillW, pillY + pillH);
    pg.addColorStop(0, '#fff0ad'); pg.addColorStop(0.5, '#e8b542'); pg.addColorStop(1, '#c3841e');
    roundRectPath(g, pillX, pillY, pillW, pillH, 48);
    g.fillStyle = pg; g.fill();
    g.lineWidth = 3; g.strokeStyle = '#fff8dc'; g.stroke();
    g.fillStyle = '#140c04';
    g.font = '800 34px "DM Sans",system-ui,sans-serif';
    g.fillText(pentagons >= TWELVE ? '12/12 CROWN LIT' : `SLOT ${nextSlot}/12 OPEN`, pillX + pillW / 2, pillY + pillH / 2 + 2);

    // Reward callout badge below
    const rw = 820, rh = 86, rx = (W - rw) / 2, ry = H * 0.775;
    roundRectPath(g, rx, ry, rw, rh, 43);
    g.fillStyle = 'rgba(18, 13, 28, 0.9)'; g.fill();
    g.lineWidth = 2; g.strokeStyle = 'rgba(240, 207, 116, 0.42)'; g.stroke();
    g.fillStyle = '#f5dc90';
    g.font = '700 28px "DM Sans",system-ui,sans-serif';
    g.fillText('✦ FRIEND PAINTS HEX  →  +1 AI WISH', W / 2, ry + rh / 2 + 1);
    g.restore();
  }
  // ── BEAT 3 (2.3 - 3.5s): 03 · UNIT 0 SLAM ──
  else if (elapsedMs < 3500) {
    const u = (elapsedMs - 2300) / 1200;
    const slamU = clamp01(u / 0.30);
    const sphereY = H * 0.465;
    const recoil = u > 0.28 ? Math.sin((u - 0.28) * 28) * Math.exp(-(u - 0.28) * 7) * 18 : 0;

    // Feathered volumetric golden energy column from top hex into Unit 0 (zero hard rectangle edges!)
    g.save();
    g.globalCompositeOperation = 'lighter';
    const colW = 240;
    const beamH = g.createLinearGradient(W / 2 - colW / 2, 0, W / 2 + colW / 2, 0);
    beamH.addColorStop(0, 'rgba(255, 224, 128, 0)');
    beamH.addColorStop(0.32, 'rgba(255, 224, 128, 0.08)');
    beamH.addColorStop(0.5, 'rgba(255, 236, 168, 0.24)');
    beamH.addColorStop(0.68, 'rgba(255, 224, 128, 0.08)');
    beamH.addColorStop(1, 'rgba(255, 224, 128, 0)');
    g.fillStyle = beamH;
    g.fillRect(W / 2 - colW / 2, H * 0.14, colW, H * 0.62);
    g.restore();

    // Exact Dyson Society Goldberg Polyhedron GP(1,1) — 12 Pentagons + 20 Hexagons
    drawUnit0Polyhedron(g, W / 2, sphereY + recoil, 228, t * 1.35, 0.28, pentagons);

    // Expanding golden shockwave ring on slam impact
    if (u >= 0.22) {
      const wu = (u - 0.22) / 0.78;
      g.save();
      g.translate(W / 2, sphereY - 195 + recoil);
      g.beginPath(); g.ellipse(0, 0, 130 + easeOut(wu) * 380, 38 + easeOut(wu) * 110, 0, 0, Math.PI * 2);
      g.strokeStyle = `rgba(255, 234, 148, ${(0.88 * (1 - wu)).toFixed(2)})`;
      g.lineWidth = 10 * (1 - wu * 0.7);
      g.stroke();
      g.restore();
    }

    // Heroic Lyssajudron golden hex locking into position above Unit 0
    const hexY = H * 0.14 + easeOut(slamU) * (H * 0.205 - H * 0.14);
    drawLyssaBadge(g, herCanvas, W / 2, hexY + recoil, 154, 1.0);

    // Photorealistic $WARM Alchemical Flask charging below Unit 0
    const energy = easeOut((u - 0.15) / 0.75);
    drawWarmFlask(g, flaskImg, W / 2, H * 0.765, 420, energy, t);

    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#f7df94'; g.font = '700 30px "DM Sans",system-ui,sans-serif';
    g.fillText('UNIT 0 · FLASK CHARGING', W / 2, H * 0.925);
    g.restore();
  }
  // ── BEAT 4 (3.5 - 4.5s): 04 · VIRAL STAMP ──
  else {
    const u = (elapsedMs - 3500) / 1000;
    const pop = 0.86 + 0.14 * easeBack(u * 3.0);

    drawLyssaBadge(g, herCanvas, W / 2, H * 0.185, 164 * pop, 0.95);

    // Saint Seiya crimson-gold diagonal slash banner with double brushed-gold edges
    g.save();
    g.translate(W / 2, H * 0.375);
    g.transform(1, -0.055, 0, 1, 0, 0);
    const sl = g.createLinearGradient(-520, 0, 520, 0);
    sl.addColorStop(0, 'rgba(130,12,28,0)');
    sl.addColorStop(0.12, 'rgba(174,20,40,.97)');
    sl.addColorStop(0.5, 'rgba(220,164,62,.97)');
    sl.addColorStop(0.88, 'rgba(174,20,40,.97)');
    sl.addColorStop(1, 'rgba(130,12,28,0)');
    g.fillStyle = sl; g.fillRect(-520, -68, 1040, 136);
    // Double gold metallic border rails
    const railGrad = g.createLinearGradient(-520, 0, 520, 0);
    railGrad.addColorStop(0, 'rgba(255,240,180,0)');
    railGrad.addColorStop(0.18, '#fff2b6');
    railGrad.addColorStop(0.82, '#fff2b6');
    railGrad.addColorStop(1, 'rgba(255,240,180,0)');
    g.fillStyle = railGrad;
    g.fillRect(-520, -68, 1040, 4);
    g.fillRect(-520, 64, 1040, 4);
    g.restore();

    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'italic 800 112px "Gelasio",Georgia,serif';
    g.lineWidth = 10; g.strokeStyle = '#09060d'; g.strokeText('SWARMBOOK', W / 2, H * 0.375);
    g.fillStyle = '#fbf6ea'; g.fillText('SWARMBOOK', W / 2, H * 0.375);

    g.fillStyle = '#f3d277';
    g.font = '800 38px "DM Sans",system-ui,sans-serif';
    g.fillText('PROMPT-2-MINE', W / 2, H * 0.462);

    // REAL, 100% SCANNABLE ISO/IEC 18004 QR CODE
    drawRealQrBadge(g, W / 2, H * 0.625, 296, fullUrl);

    g.fillStyle = 'rgba(240, 207, 116, 0.78)';
    g.font = '700 22px ui-monospace,Menlo,monospace';
    g.fillText('SCAN QR TO CLAIM YOUR HEX', W / 2, H * 0.742);

    // Crimson-gold CTA pill
    const btnW = 680, btnH = 104, btnX = (W - btnW) / 2, btnY = H * 0.782;
    const cg = g.createLinearGradient(btnX, btnY, btnX + btnW, btnY + btnH);
    cg.addColorStop(0, '#cf2338'); cg.addColorStop(0.56, '#e58b28'); cg.addColorStop(1, '#f3cf72');
    roundRectPath(g, btnX, btnY, btnW, btnH, 52);
    g.fillStyle = cg; g.fill();
    g.lineWidth = 3.5; g.strokeStyle = '#fff5cc'; g.stroke();
    g.fillStyle = '#fffdf6';
    g.font = '800 38px "DM Sans",system-ui,sans-serif';
    g.fillText(pentagons >= TWELVE ? 'JOIN THE SWARM · 12/12' : `CLAIM SLOT ${nextSlot}/12 →`, W / 2, btnY + btnH / 2 + 2);

    g.fillStyle = 'rgba(245, 222, 152, 0.9)';
    g.font = '700 28px ui-monospace,Menlo,monospace';
    g.fillText(fullUrl.replace(/^https?:\/\//, ''), W / 2, H * 0.905);
    g.restore();
  }
}

/** Render the 1200x630 dynamic X/Telegram OG card JPEG data URL right in the browser */
export function renderOgCardPng({ doc = document, herCanvas = null, pentagons = 3, eyeCol = '#a8f97c', code = '' } = {}) {
  const cv = doc.createElement('canvas');
  cv.width = 1200; cv.height = 630;
  const g = cv.getContext('2d');
  if (!g) return null;

  drawCosmos(g, 1200, 630, 0.4);

  // Outer brushed-gold metallic card border
  roundRectPath(g, 18, 18, 1164, 594, 24);
  g.lineWidth = 3; g.strokeStyle = 'rgba(240, 207, 116, 0.62)'; g.stroke();

  // Left: Painted 3D Lyssajudron Hexagon Emblem
  drawLyssaBadge(g, herCanvas, 260, 315, 182, 0.95);

  // Right: SWARMBOOK · PROMPT-2-MINE $WARM + exact uniform 3/12 Rail + Slot N+1 Pill
  const rx = 770;
  g.save();
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#d4b572';
  g.font = '700 18px "DM Sans",system-ui,sans-serif';
  g.fillText('THE DYSON SOCIETY · UNIT 0', rx, 106);

  // Crimson-gold slash behind SWARMBOOK
  g.save();
  g.translate(rx, 174); g.transform(1, -0.04, 0, 1, 0, 0);
  const slash = g.createLinearGradient(-320, 0, 320, 0);
  slash.addColorStop(0, 'rgba(140,14,30,0)');
  slash.addColorStop(0.18, 'rgba(168,20,38,.95)');
  slash.addColorStop(0.5, 'rgba(218,166,66,.95)');
  slash.addColorStop(0.82, 'rgba(168,20,38,.95)');
  slash.addColorStop(1, 'rgba(140,14,30,0)');
  g.fillStyle = slash; g.fillRect(-320, -28, 640, 56);
  g.restore();

  g.font = 'italic 800 66px "Gelasio",Georgia,serif';
  g.lineWidth = 6; g.strokeStyle = '#09060d'; g.strokeText('SWARMBOOK', rx, 174);
  g.fillStyle = '#fbf6ea'; g.fillText('SWARMBOOK', rx, 174);

  g.fillStyle = '#f3d277';
  g.font = '700 21px "DM Sans",system-ui,sans-serif';
  g.fillText('PROMPT-2-MINE', rx, 234);

  drawPentagonRail(g, rx, 342, 690, pentagons, eyeCol, pentagons, 0);

  const nextSlot = Math.min(TWELVE, pentagons + 1);
  g.fillStyle = '#ffffff';
  g.font = '800 34px "DM Sans",system-ui,sans-serif';
  g.fillText(`${pentagons}/${TWELVE}`, 510, 456);

  const pillX = 590, pillY = 422, pillW = 490, pillH = 68;
  const pg = g.createLinearGradient(pillX, pillY, pillX + pillW, pillY + pillH);
  pg.addColorStop(0, '#cf2338'); pg.addColorStop(0.55, '#e58b28'); pg.addColorStop(1, '#f3cf72');
  roundRectPath(g, pillX, pillY, pillW, pillH, 34);
  g.fillStyle = pg; g.fill();
  g.lineWidth = 2; g.strokeStyle = '#fff3c4'; g.stroke();
  g.fillStyle = '#fffdf6';
  g.font = '800 23px "DM Sans",system-ui,sans-serif';
  g.fillText(pentagons >= TWELVE ? '12/12 CROWN · JOIN THE SWARM →' : `SLOT ${nextSlot}/12 OPEN · CLAIM YOUR HEX →`, pillX + pillW / 2, pillY + pillH / 2 + 1);

  if (code) {
    g.fillStyle = 'rgba(240, 207, 116, 0.82)';
    g.font = '600 17px ui-monospace,Menlo,monospace';
    g.fillText(`swarmbook.com/r/${code}`, rx, 542);
  }
  g.restore();

  try { return cv.toDataURL('image/jpeg', 0.9); } catch { return null; }
}

export function rideCaption({ pentagons = 3, url = 'https://swarmbook.com/r/SWARMBOOK0' } = {}) {
  const n = Math.max(1, Math.min(TWELVE, pentagons));
  const next = Math.min(TWELVE, n + 1);
  const bar = '⬟'.repeat(n) + (n < TWELVE ? '◎' + '⬠'.repeat(TWELVE - n - 1) : '');
  return n >= TWELVE
    ? `${bar} 12/12\nSwarm Crown lit — paint your hex & claim free AI wishes on Swarmbook.\n${url}`
    : `${bar} ${n}/${TWELVE}\nSlot ${next}/12 is open — paint your hex & claim free AI wishes on Swarmbook.\n${url}`;
}

export function mountRideReel({ win = window, doc = document, host = doc.body, button = null } = {}) {
  ensureStyles(doc);
  void loadMint().catch(() => {});
  let flaskImg = null;
  if (typeof win.Image === 'function') {
    flaskImg = new win.Image();
    flaskImg.crossOrigin = 'anonymous';
    flaskImg.src = FLASK_URL;
  }

  let modal = null, liveCv = null, videoEl = null, progBox = null, progLabel = null, progPct = null, progFill = null;
  let urlEl = null, copyBtn = null, soundBtn = null, saveBtn = null, shareBtn = null, xBtn = null;
  let filming = false, blob = null, blobUrl = null, mime = null, lastKey = '', currentUrl = '', currentCaption = '';
  let rafId = 0, rec = null, audioHandle = null;

  const ext = () => (/mp4/i.test(mime || '') ? 'mp4' : 'webm');
  const fileOf = () => (blob ? new win.File([blob], `swarmbook-reel.${ext()}`, { type: (mime || 'video/mp4').split(';')[0] }) : null);

  const REC_W = 720, REC_H = 1280, REC_SCALE = REC_W / W, REC_FPS = 24;

  function build() {
    if (modal) return;
    modal = doc.createElement('div');
    modal.className = 'dl-ride-reel';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Swarmbook Viral Reel');
    modal.hidden = true;
    modal.innerHTML = `
      <div class="dl-rr-shell">
        <div class="dl-rr-head">
          <span class="dl-rr-badge">✦ 4.5s VIRAL REEL · SOUND ON</span>
          <button type="button" class="dl-rr-close" aria-label="Close">×</button>
        </div>
        <div class="dl-rr-stage">
          <canvas width="${REC_W}" height="${REC_H}"></canvas>
          <video playsinline loop muted hidden></video>
          <div class="dl-rr-prog">
            <div class="dl-rr-prog-top"><span data-rr-beat>01 · BIRTH</span><span data-rr-pct>0%</span></div>
            <div class="dl-rr-prog-track"><div class="dl-rr-prog-fill"></div></div>
          </div>
        </div>
        <div class="dl-rr-linkbar">
          <span class="dl-rr-url">swarmbook.com/r/…</span>
          <button type="button" class="dl-rr-copy">Copy Link</button>
        </div>
        <div class="dl-rr-actions">
          <button type="button" class="dl-rr-btn" data-rr-sound disabled>🔇 Unmute</button>
          <button type="button" class="dl-rr-btn" data-rr-save disabled>⬇ Save</button>
          <button type="button" class="dl-rr-btn" data-rr-share hidden>↑ Share</button>
          <a class="dl-rr-btn primary" data-rr-x target="_blank" rel="noopener noreferrer">𝕏 Post on X</a>
        </div>
      </div>
    `;
    host.append(modal);
    liveCv = modal.querySelector('canvas');
    videoEl = modal.querySelector('video');
    progBox = modal.querySelector('.dl-rr-prog');
    progLabel = modal.querySelector('[data-rr-beat]');
    progPct = modal.querySelector('[data-rr-pct]');
    progFill = modal.querySelector('.dl-rr-prog-fill');
    urlEl = modal.querySelector('.dl-rr-url');
    copyBtn = modal.querySelector('.dl-rr-copy');
    soundBtn = modal.querySelector('[data-rr-sound]');
    saveBtn = modal.querySelector('[data-rr-save]');
    shareBtn = modal.querySelector('[data-rr-share]');
    xBtn = modal.querySelector('[data-rr-x]');

    modal.querySelector('.dl-rr-close').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    copyBtn.addEventListener('click', async () => {
      try { await win.navigator?.clipboard?.writeText?.(currentUrl); } catch { /* ignore */ }
      copyBtn.textContent = '✓ Copied';
      win.setTimeout(() => { if (copyBtn) copyBtn.textContent = 'Copy Link'; }, 2200);
    });
    shareBtn.addEventListener('click', async () => {
      const f = fileOf();
      try {
        if (f && win.navigator?.canShare?.({ files: [f] })) await win.navigator.share({ files: [f], title: 'Swarmbook', text: currentCaption, url: currentUrl });
        else await win.navigator?.share?.({ title: 'Swarmbook', text: currentCaption, url: currentUrl });
      } catch { /* cancelled */ }
    });
  }

  function close() {
    playing = false;
    if (rafId) { win.cancelAnimationFrame(rafId); rafId = 0; }
    if (rec && rec.state !== 'inactive') { try { rec.stop(); } catch { /* ignore */ } }
    audioHandle?.close?.(); audioHandle = null;
    filming = false;
    button?.classList?.remove('cued', 'rolling');
    if (videoEl) { try { videoEl.pause(); } catch { /* ignore */ } }
    if (modal) modal.hidden = true;
    try { win.genesisSphere?.setPaused?.(false); } catch { /* ignore */ }
    button?.focus?.({ preventScroll: true });
  }

  let previewParams = null, playing = false;

  async function recordAndSave() {
    if (!previewParams || filming) return;
    const { herSnap, pentagons, eyeCol, code, shortUrl } = previewParams;
    const g = liveCv.getContext('2d', { alpha: false });
    const MR = win.MediaRecorder;
    const stream = liveCv.captureStream ? liveCv.captureStream(REC_FPS) : null;
    mime = MR ? MIMES.find((m) => { try { return MR.isTypeSupported(m); } catch { return false; } }) || '' : '';
    if (!MR || !stream) {
      // Clean high-res card download fallback if MediaRecorder is unavailable
      const png = renderOgCardPng({ doc, herCanvas: herSnap, pentagons, eyeCol, code });
      if (png) { const a = doc.createElement('a'); a.href = png; a.download = `swarmbook-invite-${code || 'hex'}.jpg`; doc.body.append(a); a.click(); a.remove(); }
      return;
    }
    filming = true;
    saveBtn.disabled = true;
    saveBtn.textContent = '● Recording…';
    progBox.hidden = false;
    const chunks = [];
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      filming = false;
      progBox.hidden = true;
      saveBtn.disabled = false;
      if (chunks.length) {
        blob = new Blob(chunks, { type: (mime || 'video/webm').split(';')[0] });
        if (blobUrl) win.URL.revokeObjectURL(blobUrl);
        blobUrl = win.URL.createObjectURL(blob);
        const a = doc.createElement('a');
        a.href = blobUrl; a.download = `swarmbook-reel.${ext()}`;
        doc.body.append(a); a.click(); a.remove();
        try { win.navigator?.clipboard?.writeText?.(currentCaption); } catch { /* ignore */ }
        saveBtn.textContent = '✓ Saved';
        win.setTimeout(() => { if (saveBtn) saveBtn.textContent = '⬇ Save'; }, 2400);
      } else {
        saveBtn.textContent = '⬇ Save';
      }
    };
    try {
      rec = new MR(stream, mime ? { mimeType: mime, videoBitsPerSecond: 2_800_000 } : { videoBitsPerSecond: 2_800_000 });
      rec.ondataavailable = (e) => { if (e.data?.size) chunks.push(e.data); };
      rec.onstop = finish;
      rec.start(500);
      win.setTimeout(() => { try { if (rec && rec.state !== 'inactive') rec.stop(); } catch { finish(); } win.setTimeout(finish, 800); }, DURATION_MS + 120);
    } catch {
      finish();
    }
  }

  async function make({ her, pentagons = 3, eyeCol = '#a8f97c', code = '', shortUrl = '', key = '', onShot = null, onRegister = null } = {}) {
    await loadMint();
    build();
    try { win.genesisSphere?.setPaused?.(true); } catch { /* ignore */ }
    currentUrl = shortUrl || `https://swarmbook.com/r/${code}`;
    currentCaption = rideCaption({ pentagons, url: currentUrl });
    urlEl.textContent = currentUrl.replace(/^https?:\/\//, '');
    xBtn.href = `${INTENT}?${new URLSearchParams({ text: currentCaption })}`;

    // Capture solid 2D snapshot of her 3D WebGL scene once
    let herSnap = null;
    try { herSnap = her?.picture?.(512) || her?.canvas || null; } catch { herSnap = her?.canvas || null; }

    // Register 1200x630 dynamic OG card immediately
    const ogPng = renderOgCardPng({ doc, herCanvas: herSnap, pentagons, eyeCol, code });
    if (onRegister) void onRegister({ code, ogPng });

    previewParams = { herSnap, pentagons, eyeCol, code, shortUrl: currentUrl };
    lastKey = key;
    modal.hidden = false;
    liveCv.hidden = false;
    videoEl.hidden = true;
    progBox.hidden = false;
    saveBtn.disabled = false;
    saveBtn.textContent = '⬇ Save';
    saveBtn.onclick = () => void recordAndSave();
    soundBtn.disabled = false;
    soundBtn.textContent = '🔊 Sound';
    soundBtn.onclick = () => {
      audioHandle?.close?.();
      audioHandle = createReelAudio(win, pentagons);
      soundBtn.textContent = '🔊 Playing';
      win.setTimeout(() => { if (soundBtn) soundBtn.textContent = '🔊 Sound'; }, DURATION_MS);
    };
    shareBtn.hidden = typeof win.navigator?.share !== 'function';

    if (rafId) { win.cancelAnimationFrame(rafId); rafId = 0; }
    const g = liveCv.getContext('2d', { alpha: false });
    const tStart = win.performance.now();
    let lastDraw = -999, firedShots = 0;
    const frameInterval = 1000 / REC_FPS;
    playing = true;
    const tick = (now) => {
      if (!playing || modal.hidden) { rafId = 0; return; }
      if ((now - lastDraw) < frameInterval - 4) {
        rafId = win.requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;
      const elapsed = (now - tStart) % DURATION_MS;
      const pct = Math.round((elapsed / DURATION_MS) * 100);
      progPct.textContent = `${pct}%`;
      progFill.style.width = `${pct}%`;
      progLabel.textContent = elapsed < 1100 ? '01 · BIRTH'
        : elapsed < 2300 ? '02 · 3/12 CHARGE'
          : elapsed < 3500 ? '03 · UNIT 0 SLAM'
            : '04 · VIRAL STAMP';

      if (elapsed >= 1180 && firedShots < pentagons) {
        const want = Math.min(pentagons, Math.floor((elapsed - 1180) / 210) + 1);
        while (firedShots < want) { const idx = firedShots++; onShot?.(idx); }
      }

      g.save();
      g.setTransform(REC_SCALE, 0, 0, REC_SCALE, 0, 0);
      renderReelFrame(g, elapsed, { herCanvas: herSnap, flaskImg, pentagons, eyeCol, code, shortUrl: currentUrl });
      g.restore();

      rafId = win.requestAnimationFrame(tick);
    };
    rafId = win.requestAnimationFrame(tick);
  }

  function stop() {
    close();
    if (blobUrl) { win.URL.revokeObjectURL(blobUrl); blobUrl = null; }
    blob = null;
    modal?.remove(); modal = null;
  }

  return { make, close, stop, state: () => ({ filming, hasBlob: !!blob, url: currentUrl }) };
}
