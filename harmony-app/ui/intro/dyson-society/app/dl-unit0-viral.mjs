// dl-unit0-viral.mjs: Unit 0 viral suite (scarcity pills, 1200x675 X Citizen Card + /r/<code> OG, 3D hex chat, neighbor ?next=N invite, zero-spend 3/12 squad dock & 4.5s QR reel)
import { INTENT } from './dl-her-reel.mjs';
import { seatProof } from './dl-ride-mint.mjs';
import { liveDrops } from './dl-drops-live.mjs?v=agora-1';
import * as FRIEND from './dl-her-friends.mjs';
import * as REEL from './dl-her-reel.mjs';
import * as LAW from './dl-her-colours.mjs';

const TAU = Math.PI * 2, ZODIAC = ['♈\uFE0E', '♉\uFE0E', '♊\uFE0E', '♋\uFE0E', '♌\uFE0E', '♍\uFE0E', '♎\uFE0E', '♏\uFE0E', '♐\uFE0E', '♑\uFE0E', '♒\uFE0E', '♓\uFE0E'], RUNG_CAPS = [30, 80, 150, 260, 480];
const nextCapOf = (cap) => RUNG_CAPS.find((c) => c > (cap || 0)) || ((cap || 30) * 2);

export function canonicalRideUrl(origin, code, nextSeat = null) {
  const base = (!origin || /127\.0\.0\.1|localhost|null/.test(String(origin))) ? 'https://swarmbook.com' : String(origin).replace(/\/+$/, '');
  const c = String(code || 'SWARMBOOK0').trim().toUpperCase() || 'SWARMBOOK0', n = Number(nextSeat);
  return `${base}/r/${encodeURIComponent(c)}${Number.isInteger(n) && n > 0 ? `?next=${n}` : ''}`;
}
export function buildViralShareText({ style = 'sphere', seat = null, count = 0, cap = 30, url = 'https://swarmbook.com/r/SWARMBOOK0' } = {}) {
  const left = Math.max(0, cap - count);
  if (style === 'neighbor') return seat ? `Just claimed Seat #${seat} on Unit 0. Seat #${seat + 1} right next to me is still open — claim your free AI spot → ${url}` : `Unit 0 has ${left} spots left before expansion. Claim Seat #${count + 1} right next to me → ${url}`;
  return seat ? `Claimed Seat #${seat} on Unit 0. ${left} spots left before the world expands. Claim your spot → ${url}` : `Joined Unit 0 (${count}/${cap} spots held · ${left} left before expansion) → ${url}`;
}

const CSS = `
/* Corner Goldberg Scarcity Pills — tucked cleanly at bottom corners, never colliding with orbiting worlds or center dock */
.dl-v0-corner{position:absolute;bottom:20px;z-index:12;pointer-events:none;padding:7px 14px;border-radius:999px;background:rgba(10,6,15,.88);border:1px solid rgba(240,207,116,.34);color:#e8d7a6;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;transition:border-color .3s,box-shadow .3s;white-space:nowrap}
.dl-v0-corner.left{left:22px}
.dl-v0-corner.right{right:22px;color:rgba(245,232,202,.82)}
.dl-v0-corner.pulse{border-color:#fff2b8;box-shadow:0 0 22px rgba(240,207,116,.45);color:#fff8dc}
/* Post-Mint Bottom-Left 3/12 Pentagon Rail + INVITE Dock (mirror-symmetric with Hex Chat bottom-right) */
.dl-v0-squad{position:absolute;left:22px;bottom:66px;z-index:25;pointer-events:auto;display:grid;gap:7px;width:clamp(232px,22vw,276px);color:#fbf6ea;font:400 12px/1.3 "DM Sans",system-ui,sans-serif;animation:dlV0SqIn .38s cubic-bezier(.16,1,.3,1) both}
.dl-v0-squad[hidden]{display:none!important}
@keyframes dlV0SqIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media(max-width:1080px){.dl-v0-squad{left:14px;bottom:132px;width:min(286px,calc(100vw - 28px))}}
.dl-v0-srail{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;align-items:center;padding:4px 6px;border-radius:10px;background:rgba(10,8,18,.92);border:1px solid rgba(226,190,104,.56);box-shadow:0 10px 30px rgba(0,0,0,.62),inset 0 1px 0 rgba(255,244,196,.12)}
.dl-v0-slot{aspect-ratio:1/1;border-radius:4px;display:grid;place-items:center;background:rgba(18,15,24,.9);border:1px solid rgba(184,154,86,.28)}
.dl-v0-slot svg{width:76%;height:76%;display:block}
.dl-v0-slot.lit{background:linear-gradient(135deg,#fff2b6 0%,#e5b649 52%,#ae741c 100%);border-color:#fff6cf;box-shadow:0 0 12px rgba(240,207,116,.42)}
.dl-v0-slot.next{border-radius:50%;background:rgba(24,18,12,.92);border:1.4px solid #f5da88;box-shadow:0 0 0 2px rgba(240,207,116,.26)}
.dl-v0-srow{display:flex;align-items:center;gap:7px;flex-wrap:nowrap}
.dl-v0-scount{color:#fffdf6;font:800 14px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.02em;font-variant-numeric:tabular-nums;white-space:nowrap}
button.dl-v0-inv{display:inline-flex;align-items:center;gap:5px;pointer-events:auto;white-space:nowrap;min-height:30px;padding:0 12px;border-radius:999px;border:1px solid #fff4c6;cursor:pointer;background:linear-gradient(180deg,#ffefad 0%,#e9b94b 55%,#c48822 100%)!important;color:#150d04;font:800 11px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;box-shadow:0 6px 22px rgba(240,207,116,.34);transition:transform .14s,filter .14s}
button.dl-v0-inv:hover{transform:translateY(-1px);filter:brightness(1.06)}
.dl-v0-snote{color:rgba(240,224,184,.78);font:600 10.5px/1.2 "DM Sans",system-ui,sans-serif;text-shadow:0 1px 8px rgba(0,0,0,.95);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* Top whisper-clean toast & neighbor invite banner — always clears fixed .mint-site-bar */
.dl-v0-top{position:absolute;left:50%;top:max(78px,calc(6.5vh + 34px));transform:translateX(-50%);z-index:18;display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none}
.dl-v0-banner{pointer-events:auto;padding:8px 18px;border-radius:999px;background:rgba(16,10,22,.92);border:1px solid rgba(240,207,116,.65);color:#fff6d6;font:600 11.5px/1.2 "DM Sans",system-ui,sans-serif;letter-spacing:.06em;box-shadow:0 12px 34px rgba(0,0,0,.55),0 0 28px rgba(240,207,116,.18);white-space:nowrap}
.dl-v0-banner b{color:#f0cf74}
.dl-v0-toast{padding:8px 18px;border-radius:999px;pointer-events:none;background:rgba(14,9,20,.94);border:1px solid rgba(240,207,116,.78);color:#fff7d6;font:600 11.5px/1.2 "DM Sans",system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 12px 36px rgba(0,0,0,.6),0 0 24px rgba(240,207,116,.24);opacity:0;transform:translateY(-6px);transition:opacity .28s ease,transform .28s ease;white-space:nowrap}
.dl-v0-toast.on{opacity:1;transform:translateY(0)}
/* Refined Luminous Shockwave Canvas (pure light rings, zero cheap triangles) */
.dl-v0-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:14}
/* 3D Anchored Bubbles + Neighbor Callout Tag */
.dl-v0-bubbles{position:absolute;inset:0;pointer-events:none;z-index:16;overflow:hidden}
.dl-v0-bubble{position:absolute;transform:translate(-50%,-100%);max-width:230px;padding:7px 12px;border-radius:14px;background:rgba(12,7,18,.94);border:1px solid rgba(240,207,116,.58);color:#fbf6ea;font:500 12px/1.35 "DM Sans",system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.55);transition:opacity .35s ease}
.dl-v0-bubble b{color:#f0cf74;font-weight:700;margin-right:5px}
.dl-v0-bubble::after{content:"";position:absolute;left:50%;bottom:-5px;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);background:rgba(12,7,18,.92);border-right:1px solid rgba(240,207,116,.58);border-bottom:1px solid rgba(240,207,116,.58)}
button.dl-v0-nbr-tag{position:absolute;transform:translate(-50%,-100%);pointer-events:auto;cursor:pointer;padding:6px 12px;border-radius:999px;border:1px solid #fff3c4;background:linear-gradient(135deg,rgba(198,35,56,.94),rgba(232,148,40,.94))!important;color:#fffdf6;font:700 10.5px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;box-shadow:0 8px 24px rgba(0,0,0,.55),0 0 20px rgba(240,207,116,.45);white-space:nowrap;transition:transform .16s}
button.dl-v0-nbr-tag:hover{transform:translate(-50%,-104%) scale(1.04)}
/* Borderless Cosmic Twitch-Style Vertical Live Stream — zero opaque box, zero borders, melts into the void */
.dl-v0-rail{position:absolute;right:22px;bottom:66px;width:clamp(204px,22vw,272px);max-height:min(48svh,420px);z-index:17;pointer-events:none;display:flex;flex-direction:column;gap:8px;color:#fbf6ea;font:400 12.5px/1.4 "DM Sans",system-ui,sans-serif}
.dl-v0-rail[hidden]{display:none!important}
.dl-v0-rfeed{flex:1;min-height:0;overflow-y:auto;padding:24px 2px 2px;display:flex;flex-direction:column;gap:5px;pointer-events:auto;scrollbar-width:none;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 34%,#000 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 34%,#000 100%)}
.dl-v0-rfeed::-webkit-scrollbar{display:none}
.dl-v0-rfeed::before{content:"";margin-top:auto}
.dl-v0-rempty{padding:4px 2px;color:rgba(232,220,196,.34);font:400 11.5px/1.4 "DM Sans",system-ui,sans-serif;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.dl-v0-rmsg{padding:2px 4px;word-break:break-word;font:400 12.5px/1.42 "DM Sans",system-ui,sans-serif;color:rgba(251,246,234,.92);text-shadow:0 1px 10px rgba(0,0,0,.95),0 0 2px rgba(0,0,0,.9)}
.dl-v0-rmsg.sys{padding:4px 9px;border-radius:8px;background:linear-gradient(90deg,rgba(240,207,116,.13),rgba(240,207,116,0));border-left:1.5px solid rgba(240,207,116,.72);color:#f8e6b4;font-size:11.5px;letter-spacing:.01em}
.dl-v0-rhex{display:inline-block;margin-right:5px;font-size:10px;line-height:1;vertical-align:0}
.dl-v0-rwho{font-weight:700;margin-right:6px;letter-spacing:.01em}
.dl-v0-rform{flex:none;pointer-events:auto;display:flex;align-items:center;gap:6px;padding:3px 4px 3px 12px;border-radius:999px;background:rgba(12,7,18,.78);border:1px solid rgba(240,207,116,.24);transition:border-color .2s,background .2s}
.dl-v0-rform:focus-within{border-color:rgba(240,207,116,.58);background:rgba(12,7,18,.72)}
.dl-v0-rform input{flex:1;min-width:0;border:0;padding:5px 0;background:transparent;color:#fbf6ea;font:400 12px/1.2 "DM Sans",system-ui,sans-serif;outline:0}
.dl-v0-rform input::placeholder{color:rgba(232,220,196,.42)}
button.dl-v0-chat-send{width:26px;height:26px;border:0;border-radius:50%;padding:0;cursor:pointer;flex:none;display:grid;place-items:center;background:rgba(240,207,116,.18)!important;color:#f5dfa0;font:600 12px/1 system-ui,sans-serif;transition:background .15s,color .15s}
button.dl-v0-chat-send:hover{background:#f0cf74!important;color:#120810}
/* Apple-Glass Viral 1200x675 X Citizen Card Share Sheet */
.dl-v0-modal{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:20px;background:rgba(5,3,9,.82);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px)}
.dl-v0-modal[hidden]{display:none!important}
.dl-v0-sheet{width:min(860px,95vw);max-height:92svh;overflow-y:auto;border-radius:22px;padding:22px 24px;background:linear-gradient(180deg,rgba(22,13,28,.96),rgba(11,6,16,.98));border:1px solid rgba(240,207,116,.28);box-shadow:0 36px 110px rgba(0,0,0,.86),inset 0 1px 0 rgba(255,255,255,.06);color:#fbf6ea;font:400 13px/1.45 "DM Sans",system-ui,sans-serif;display:grid;gap:16px}
.dl-v0-shead{display:flex;align-items:center;justify-content:space-between;gap:12px}
.dl-v0-shead-l{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.dl-v0-shead h3{margin:0;font:600 15px/1.2 "DM Sans",system-ui,sans-serif;letter-spacing:-.01em;color:#fbf6ea}
.dl-v0-seg{display:inline-flex;padding:3px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}
button.dl-v0-stbtn{border:0;border-radius:999px;padding:7px 14px;cursor:pointer;background:transparent!important;color:#9fb0c2;font:600 11.5px/1 "DM Sans",system-ui,sans-serif;transition:all .16s}
button.dl-v0-stbtn[data-on="1"]{background:rgba(240,207,116,.18)!important;color:#fff7d6;box-shadow:inset 0 0 0 1px rgba(240,207,116,.48)}
button.dl-v0-close{width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05)!important;color:#c9d6e2;cursor:pointer;display:grid;place-items:center;font:500 18px/1 sans-serif;transition:all .15s}
button.dl-v0-close:hover{border-color:rgba(240,207,116,.5);color:#fff7d6}
.dl-v0-preview{border-radius:14px;overflow:hidden;border:1px solid rgba(240,207,116,.24);box-shadow:0 18px 50px rgba(0,0,0,.6);background:#09050d}
.dl-v0-preview canvas{width:100%;height:auto;display:block}
.dl-v0-copy{margin:0;padding:11px 14px;border-radius:12px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08);color:#e2d8c5;font:400 12.5px/1.45 "DM Sans",system-ui,sans-serif}
.dl-v0-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
.dl-v0-actgrp{display:flex;flex-wrap:wrap;gap:8px}
button.dl-v0-btn-primary,a.dl-v0-btn-primary{display:inline-flex;align-items:center;gap:7px;text-decoration:none;border:0;border-radius:999px;padding:11px 20px;cursor:pointer;background:linear-gradient(135deg,#cf2338 0%,#e58b28 60%,#f3cf72 100%)!important;color:#fffdf6;font:700 12.5px/1 "DM Sans",system-ui,sans-serif;letter-spacing:.03em;box-shadow:0 8px 24px rgba(207,35,56,.28);transition:filter .15s,transform .15s}
button.dl-v0-btn-primary:hover,a.dl-v0-btn-primary:hover{filter:brightness(1.07);transform:translateY(-1px)}
button.dl-v0-btn-glass{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(240,207,116,.38);border-radius:999px;padding:10px 16px;cursor:pointer;background:rgba(255,255,255,.04)!important;color:#f5dfa0;font:600 12px/1 "DM Sans",system-ui,sans-serif;transition:all .15s}
button.dl-v0-btn-glass:hover{border-color:#fff2b8;background:rgba(240,207,116,.12)!important;color:#fff9df}
@media (max-width:1120px){.dl-v0-corner{display:none}.dl-v0-rail{bottom:154px;right:18px;width:clamp(192px,23vw,236px);max-height:min(34svh,290px)}}
@media (max-width:720px){.dl-v0-rail{left:14px;right:14px;width:auto;bottom:146px;max-height:28svh}}
`;

function ensureStyles(doc) { let st = doc.getElementById('dl-v0-css'); if (!st) { st = doc.createElement('style'); st.id = 'dl-v0-css'; st.textContent = CSS; } doc.head.append(st); }
function hexPath(c, x, y, r) { c.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); }
function makeSphereSlots(count) { const slots = [{ x: 0, y: 0, z: 1 }], golden = Math.PI * (3 - Math.sqrt(5)); for (let i = 1; i < count; i++) { const y = 1 - (i / (count - 1)) * 2, rad = Math.sqrt(Math.max(0, 1 - y * y)), th = golden * i; slots.push({ x: Math.cos(th) * rad, y, z: Math.sin(th) * rad }); } return slots.sort((a, b) => b.z - a.z); }
function rot3(p, yaw, pitch) { const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), x1 = p.x * cy - p.z * sy, z1 = p.x * sy + p.z * cy; return { x: x1, y: p.y * cp - z1 * sp, z: p.y * sp + z1 * cp }; }

function drawMiniLyssa(g, r, pal, glow) {
  g.save();
  hexPath(g, 0, 0, r);
  g.save();
  g.clip();
  g.fillStyle = pal.base || '#f2f7ec';
  g.fillRect(-r, -r, r * 2, r * 2);
  g.fillStyle = pal.coat || '#2b58c8';
  g.beginPath(); g.moveTo(-r, -r * 0.24); g.lineTo(-r * 0.55, -r * 0.36); g.lineTo(-r * 0.50, r * 0.34); g.lineTo(-r, r * 0.2); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(r, -r * 0.24); g.lineTo(r * 0.55, -r * 0.36); g.lineTo(r * 0.50, r * 0.34); g.lineTo(r, r * 0.2); g.closePath(); g.fill();
  g.fillStyle = pal.gold || '#f0cf74';
  g.beginPath(); g.moveTo(0, -r * 0.78); g.lineTo(r * 0.33, -r * 0.44); g.lineTo(r * 0.22, -r * 0.12); g.lineTo(-r * 0.22, -r * 0.12); g.lineTo(-r * 0.33, -r * 0.44); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0, r * 0.72); g.lineTo(r * 0.31, r * 0.36); g.lineTo(r * 0.20, r * 0.08); g.lineTo(-r * 0.20, r * 0.08); g.lineTo(-r * 0.31, r * 0.36); g.closePath(); g.fill();
  g.fillStyle = pal.thruster || '#ff6495';
  g.beginPath(); g.moveTo(0, r * 0.96); g.lineTo(r * 0.36, r * 0.62); g.lineTo(-r * 0.36, r * 0.62); g.closePath(); g.fill();
  for (const s of [-1, 1]) {
    g.fillStyle = '#fbfdff';
    g.beginPath(); g.ellipse(s * r * 0.44, -r * 0.15, r * 0.23, r * 0.11, 0, 0, TAU); g.fill();
    g.fillStyle = pal.eyes || '#66f0ff';
    g.beginPath(); g.arc(s * r * 0.43, -r * 0.15, r * 0.09, 0, TAU); g.fill();
  }
  g.fillStyle = '#120a18';
  g.beginPath(); g.arc(0, 0, r * 0.32, 0, TAU); g.fill();
  g.strokeStyle = pal.light || '#b84dff'; g.lineWidth = Math.max(1.4, r * 0.055); g.stroke();
  const lg = g.createRadialGradient(-r * 0.05, -r * 0.05, r * 0.02, 0, 0, r * 0.22);
  lg.addColorStop(0, '#ffffff'); lg.addColorStop(0.55, pal.eyes || '#66f0ff'); lg.addColorStop(1, '#102430');
  g.fillStyle = lg; g.beginPath(); g.arc(0, 0, r * 0.22, 0, TAU); g.fill();
  g.restore();
  hexPath(g, 0, 0, r);
  g.strokeStyle = glow ? '#fff3c4' : 'rgba(240,207,116,.78)';
  g.lineWidth = glow ? 3.2 : 1.3;
  if (glow) { g.shadowColor = '#f0cf74'; g.shadowBlur = 20; }
  g.stroke();
  g.restore();
}

export function mountUnit0Viral({
  win = window,
  doc = document,
  layer,
  plates = null,
  getFloor = () => null,
  getSeatsCount = () => 0,
  getFace = () => null,
  getState = () => null,
  getBall = () => null,
  onClaimNeighbor = null,
} = {}) {
  if (!doc?.head || !layer) {
    return { update() {}, triggerSlam() {}, openCard() {}, toggleChat() {}, drawOverlay() {}, inviteSeat: null, destroy() {} };
  }
  ensureStyles(doc);

  const q = new URLSearchParams(win.location?.search ?? '');
  const nextParam = Number(q.get('next'));
  const inviteSeat = Number.isInteger(nextParam) && nextParam > 0 ? nextParam : null;
  const invRaw = (q.get('inv') || q.get('ref') || '').trim().toUpperCase();
  const refCode = /^[0-9A-Z]{10}$/.test(invRaw) ? invRaw : (inviteSeat ? String(inviteSeat) : null);

  const leftCorner = doc.createElement('div');
  leftCorner.className = 'dl-v0-corner left';
  const rightCorner = doc.createElement('div');
  rightCorner.className = 'dl-v0-corner right';

  // Post-Mint Bottom-Left 3/12 Pentagon Rail + INVITE Dock
  const squadDock = doc.createElement('div');
  squadDock.className = 'dl-v0-squad';
  squadDock.hidden = true;
  let squadPentagons = 3, squadBorn = 0, rideReelMod = null;
  const storage = (() => { try { return win.localStorage ?? null; } catch { return null; } })();
  if (invRaw) { try { FRIEND.keep(storage, FRIEND.arrived(FRIEND.kept(storage), invRaw, false)); } catch { /* ignore */ } }
  const getGuestKey = () => {
    try {
      const old = storage?.getItem('dl.guest.key') || '';
      if (/^[A-Za-z0-9_-]{12,64}$/.test(old)) return old;
      const b = new Uint8Array(12);
      win.crypto?.getRandomValues ? win.crypto.getRandomValues(b) : b.forEach((_, i) => { b[i] = Math.floor(Math.random() * 256); });
      const k = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
      storage?.setItem('dl.guest.key', k);
      return k;
    } catch { return `g${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`.slice(0, 24); }
  };
  const authHeaders = async () => {
    const seat = await Promise.resolve(seatProof(win)).catch(() => null);
    return seat ? { 'x-seat': seat } : { 'x-guest': getGuestKey() };
  };
  const seenFunnel = new Set();
  const sendFunnel = (event, once = true) => {
    if (typeof win.fetch !== 'function' || (once && seenFunnel.has(event))) return;
    if (once) seenFunnel.add(event);
    void authHeaders().then((h) => win.fetch('/space-router/v1/funnel', {
      method: 'POST', headers: { 'content-type': 'application/json', ...h },
      body: JSON.stringify({ event, ref: refCode }),
    })).catch(() => {});
  };
  sendFunnel('visit');
  const getRideCode = () => {
    let f = FRIEND.kept(storage);
    if (!f.code) { f = { ...f, code: FRIEND.draw() }; FRIEND.keep(storage, f); }
    return f.code;
  };
  const renderSquadDock = () => {
    const st = getState?.();
    const eyeCol = st?.parts?.eyes || '#ff2b78';
    const nextIdx = squadPentagons < 12 ? squadPentagons : -1;
    const slotsHtml = Array.from({ length: 12 }, (_, i) => {
      const lit = i < squadPentagons, nxt = i === nextIdx;
      const fill = lit ? eyeCol : 'none';
      const stroke = lit ? '#1b1409' : (nxt ? '#f5da88' : 'rgba(184,154,86,.45)');
      return `<i class="dl-v0-slot${lit ? ' lit' : (nxt ? ' next' : '')}"><svg viewBox="0 0 20 20" aria-hidden="true"><polygon points="10,2 18,8 15,17 5,17 2,8" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/></svg></i>`;
    }).join('');
    const noteTxt = squadPentagons >= 12 ? '12/12 Swarm Crown' : `Slot ${squadPentagons + 1}/12 · +1 AI wish`;
    squadDock.innerHTML = `<div class="dl-v0-srail" aria-label="${squadPentagons} of 12 pentagons">${slotsHtml}</div><div class="dl-v0-srow"><span class="dl-v0-scount">${squadPentagons}/12</span><button type="button" class="dl-v0-inv" data-v0-invite>↑ INVITE</button><span class="dl-v0-snote">${noteTxt}</span></div>`;
    squadDock.querySelector('[data-v0-invite]')?.addEventListener('click', () => void openSquadReel());
  };
  async function syncSquadFromServer() {
    if (typeof win.fetch !== 'function') return;
    try {
      const code = getRideCode();
      const r = await win.fetch(`/space-router/v1/ride-invite?code=${encodeURIComponent(code)}`, { cache: 'no-store' });
      const j = r.ok ? await r.json().catch(() => null) : null;
      if (j?.ok && Number.isInteger(j.pentagons)) {
        squadBorn = Number(j.born) || 0;
        squadPentagons = Math.max(3, Math.min(12, j.pentagons));
        renderSquadDock();
        try { doc.dispatchEvent(new win.CustomEvent('dl-ride-squad', { detail: { code, born: squadBorn, pentagons: squadPentagons } })); } catch { /* ignore */ }
      }
    } catch { /* ignore */ }
  }
  async function openSquadReel() {
    try {
      const M = await import('./dl-ride-reel.mjs?v=reel-7');
      const code = getRideCode();
      const st = getState?.() || LAW.kept(storage) || LAW.blank();
      const face = getFace?.();
      const origin = win.location?.origin || 'https://swarmbook.com';
      const shortUrl = `${origin}/r/${code}`;
      const spent = squadBorn > 0 ? squadBorn * 3 : 0;
      const frag = `#${REEL.herLink(st, spent, null, code).split('#')[1] || ''}`;
      const eyeCol = st?.parts?.eyes || '#ff2b78';
      const btn = squadDock.querySelector('[data-v0-invite]');
      rideReelMod = rideReelMod || M.mountRideReel({ win, doc, host: doc.body, button: btn });
      const snapHer = {
        canvas: face,
        picture: (px = 512) => {
          const cv = doc.createElement('canvas'); cv.width = cv.height = px;
          const g = cv.getContext('2d');
          g.fillStyle = '#090611'; g.fillRect(0, 0, px, px);
          if (face) {
            const pad = Math.round(px * 0.24);
            try { g.drawImage(face, pad, pad, px - pad * 2, px - pad * 2); } catch { /* ignore */ }
          }
          return cv;
        },
      };
      await rideReelMod.make({
        her: snapHer,
        pentagons: squadPentagons,
        eyeCol,
        code,
        shortUrl,
        key: `${frag}|${squadPentagons}`,
        onRegister: async ({ code: c, ogPng }) => {
          if (typeof win.fetch !== 'function') return;
          try {
            const r = await win.fetch('/space-router/v1/ride-invite', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ code: c, fragment: frag, ogPng }),
            });
            const j = r.ok ? await r.json().catch(() => null) : null;
            if (j?.ok && Number.isInteger(j.pentagons)) {
              squadBorn = Number(j.born) || 0;
              squadPentagons = Math.max(3, Math.min(12, j.pentagons));
              renderSquadDock();
            }
          } catch { /* ignore */ }
        },
      });
    } catch { /* ignore */ }
  }
  const revealSquad = () => {
    try { storage?.setItem('dl.ride.minted', '1'); } catch { /* ignore */ }
    renderSquadDock();
    squadDock.hidden = false;
    sendFunnel('paint');
    void syncSquadFromServer();
  };
  const onSquadEvent = (e) => {
    const p = Number(e?.detail?.pentagons), b = Number(e?.detail?.born);
    if (Number.isInteger(p) && p >= 3) { squadPentagons = Math.min(12, p); squadBorn = Math.max(0, b || 0); if (!squadDock.hidden) renderSquadDock(); }
  };
  doc.addEventListener?.('dl-ride-squad', onSquadEvent);
  try { storage?.removeItem?.('dl.ride.mint.seen'); } catch { /* ignore */ }
  renderSquadDock(); squadDock.hidden = false; void syncSquadFromServer();

  const topWrap = doc.createElement('div');
  topWrap.className = 'dl-v0-top';
  if (inviteSeat) {
    const b = doc.createElement('div');
    b.className = 'dl-v0-banner';
    b.innerHTML = `<b>Seat #${inviteSeat}</b> invited you · Claim the glowing gold hex beside them`;
    topWrap.append(b);
  }
  const toastEl = doc.createElement('div');
  toastEl.className = 'dl-v0-toast';
  topWrap.append(toastEl);

  const fxCanvas = doc.createElement('canvas');
  fxCanvas.className = 'dl-v0-fx';
  const bubbleWrap = doc.createElement('div');
  bubbleWrap.className = 'dl-v0-bubbles';

  const nbrTag = doc.createElement('button');
  nbrTag.type = 'button';
  nbrTag.className = 'dl-v0-nbr-tag';
  nbrTag.hidden = true;
  if (inviteSeat) {
    nbrTag.textContent = `Claim Seat #${inviteSeat + 1} →`;
    nbrTag.addEventListener('click', () => onClaimNeighbor?.());
    bubbleWrap.append(nbrTag);
  }

  const chatRail = doc.createElement('aside');
  chatRail.className = 'dl-v0-rail';
  chatRail.setAttribute('aria-label', 'Unit 0 live chat');
  chatRail.hidden = (win.innerWidth || 1280) < 760;
  chatRail.innerHTML = `
    <div class="dl-v0-rfeed" data-v0-rfeed>
      <div class="dl-v0-rempty" data-v0-rempty>Say gm from your hex…</div>
    </div>
    <form class="dl-v0-rform">
      <input type="text" maxlength="120" placeholder="Message Unit 0…" aria-label="Message Unit 0" />
      <button type="submit" class="dl-v0-chat-send" aria-label="Send message">↵</button>
    </form>
  `;
  const chatForm = chatRail.querySelector('form');
  const chatFeed = chatRail.querySelector('[data-v0-rfeed]');
  const chatEmpty = chatRail.querySelector('[data-v0-rempty]');
  const chatCount = null;
  layer.append(fxCanvas, leftCorner, rightCorner, squadDock, topWrap, bubbleWrap, chatRail);

  // Viral 1200x675 X Citizen Card Share Sheet
  doc.querySelector('.dl-v0-modal')?.remove();
  const modal = doc.createElement('div');
  modal.className = 'dl-v0-modal';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Share your Unit 0 Citizen Card');
  modal.innerHTML = `
    <div class="dl-v0-sheet">
      <div class="dl-v0-shead">
        <div class="dl-v0-shead-l">
          <h3>Share on 𝕏</h3>
          <div class="dl-v0-seg" role="tablist">
            <button type="button" class="dl-v0-stbtn" data-v0-style="sphere" data-on="1">Living Unit 0</button>
            <button type="button" class="dl-v0-stbtn" data-v0-style="poster" data-on="0">Citizen Poster</button>
            <button type="button" class="dl-v0-stbtn" data-v0-style="neighbor" data-on="0">Invite Neighbor</button>
          </div>
        </div>
        <button type="button" class="dl-v0-close" data-v0-close aria-label="Close">×</button>
      </div>
      <div class="dl-v0-preview"><canvas width="1200" height="675"></canvas></div>
      <p class="dl-v0-copy" data-v0-copy></p>
      <div class="dl-v0-actions"><div class="dl-v0-actgrp">
          <a class="dl-v0-btn-primary" data-v0-post target="_blank" rel="noopener">Post on 𝕏 ↗</a>
          <button type="button" class="dl-v0-btn-glass" data-v0-native-share hidden>↑ Share</button>
          <button type="button" class="dl-v0-btn-glass" data-v0-reel>✦ 4.5s QR Reel</button>
          <button type="button" class="dl-v0-btn-glass" data-v0-copy-img>Copy Card Image</button>
          <button type="button" class="dl-v0-btn-glass" data-v0-dl>↓ Save PNG</button>
        </div><button type="button" class="dl-v0-btn-glass" data-v0-copy-link>Copy Invite Link</button></div>
    </div>
  `;
  doc.body.append(modal);

  const cardCv = modal.querySelector('canvas'), cardCtx = cardCv.getContext('2d'), copyEl = modal.querySelector('[data-v0-copy]'), postLink = modal.querySelector('[data-v0-post]');
  const copyImgBtn = modal.querySelector('[data-v0-copy-img]'), copyLinkBtn = modal.querySelector('[data-v0-copy-link]'), nativeShareBtn = modal.querySelector('[data-v0-native-share]'), reelBtn = modal.querySelector('[data-v0-reel]');
  const chatInput = chatForm.querySelector('input'), chatSeatBadge = chatForm.querySelector('[data-v0-chat-seat]');
  if (nativeShareBtn) nativeShareBtn.hidden = typeof win.navigator?.share !== 'function';
  let mySeat = null, mySlot = null, myFaceIdx = null, cardStyle = 'sphere', slamBurst = 0, slamRaf = 0, toastTimer = 0, alive = true, ogRegistered = false, realRiders = [];
  const bubbles = [];
  const seenMsgIds = new Set();

  // Load real minted riders' palettes & images so Living Unit 0 card shows REAL citizens around you
  if (typeof win.fetch === 'function') {
    void win.fetch('/space-router/v1/portrait', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !Array.isArray(d.hexagons)) return;
        realRiders = d.hexagons.map((h) => {
          const rec = { n: h.n, pal: h.colours || {}, img: null };
          if (typeof h.picture === 'string' && h.picture && typeof win.Image === 'function') {
            const im = new win.Image();
            im.onload = () => { rec.img = im; if (!modal.hidden) renderCard(); };
            im.src = h.picture;
          }
          return rec;
        });
      }).catch(() => {});
  }

  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    win.clearTimeout(toastTimer);
    toastTimer = win.setTimeout(() => toastEl.classList.remove('on'), 3400);
  };

  const updateScarcity = (flash = false) => {
    const fl = getFloor(), count = Math.max(getSeatsCount(), fl?.at?.length || 0), cap = fl?.capacity || 30, rung = fl?.rung || 1, left = Math.max(0, cap - count), nxt = nextCapOf(cap);
    leftCorner.textContent = `TIER ${rung} · ${count} / ${cap} SPOTS`;
    rightCorner.textContent = left > 0 ? `${left} left → ${nxt} spots` : `Expansion ready → ${nxt}`;
    if (flash) { leftCorner.classList.add('pulse'); rightCorner.classList.add('pulse'); win.setTimeout(() => { leftCorner.classList.remove('pulse'); rightCorner.classList.remove('pulse'); }, 1200); }
    if (chatInput) chatInput.placeholder = mySeat ? `Message as Seat #${mySeat}…` : 'Message Unit 0…';
    if (chatCount) chatCount.textContent = `${count} riders`;
  };
  const inviteUrl = (forPost = false) => canonicalRideUrl(forPost ? 'https://swarmbook.com' : (win.location?.origin || 'https://swarmbook.com'), getRideCode(), (cardStyle === 'neighbor' || mySeat) ? (mySeat || (getSeatsCount() + 1)) : null);
  const shareText = () => { const fl = getFloor(); return buildViralShareText({ style: cardStyle, seat: mySeat, count: Math.max(getSeatsCount(), fl?.at?.length || 0), cap: fl?.capacity || 30, url: inviteUrl(true) }); };
  const registerCardOg = () => {
    if (ogRegistered || typeof win.fetch !== 'function') return;
    ogRegistered = true;
    try {
      const code = getRideCode(), st = getState?.() || LAW.kept(storage) || LAW.blank(), frag = `#${REEL.herLink(st, squadBorn > 0 ? squadBorn * 3 : 0, null, code).split('#')[1] || ''}`, ogPng = typeof cardCv.toDataURL === 'function' ? cardCv.toDataURL('image/png') : '';
      void win.fetch('/space-router/v1/ride-invite', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code, fragment: frag, ogPng }) }).catch(() => {});
    } catch { /* ignore */ }
  };

  const renderCard = () => {
    const W = 1200, H = 675;
    const fl = getFloor();
    const count = Math.max(getSeatsCount(), fl?.at?.length || 0);
    const cap = fl?.capacity || 30;
    const left = Math.max(0, cap - count);
    const nxt = nextCapOf(cap);
    const seatLabel = mySeat ? `SEAT #${String(mySeat).padStart(3, '0')}` : `SEAT #${String(count + 1).padStart(3, '0')}`;
    const face = getFace();
    const herSt = getState();
    const parts = herSt?.parts || {};
    const myPal = { base: parts.base || '#f2f7ec', coat: parts.coat || '#44c77b', gold: parts.gold || '#f0cf74', eyes: parts.eyes || '#5ce8ff', light: herSt?.light || '#c855ff', thruster: parts.thruster || '#ff6495' };
    const swatches = [myPal.base, myPal.coat, myPal.gold, myPal.eyes, myPal.light, myPal.thruster];
    const handle = herSt?.name ? herSt.name : (mySeat ? `Claw Rider #${mySeat}` : 'Claw Rider');

    // Deep atmospheric obsidian-crimson backdrop
    const bg = cardCtx.createRadialGradient(W * 0.54, H * 0.45, 40, W * 0.5, H * 0.5, 760);
    bg.addColorStop(0, '#2a1120');
    bg.addColorStop(0.55, '#120816');
    bg.addColorStop(1, '#08040b');
    cardCtx.fillStyle = bg;
    cardCtx.fillRect(0, 0, W, H);
    cardCtx.strokeStyle = 'rgba(240,207,116,.28)';
    cardCtx.lineWidth = 1.5;
    cardCtx.strokeRect(24, 24, W - 48, H - 48);

    const drawPortraitHex = (cx, cy, r, glow = true) => {
      cardCtx.save();
      hexPath(cardCtx, cx, cy, r);
      cardCtx.fillStyle = myPal.coat;
      cardCtx.fill();
      if (face) {
        cardCtx.save();
        hexPath(cardCtx, cx, cy, r * 0.96);
        cardCtx.clip();
        try { cardCtx.drawImage(face, cx - r, cy - r, r * 2, r * 2); } catch { /* ignore */ }
        cardCtx.restore();
      } else {
        cardCtx.save(); cardCtx.translate(cx, cy); drawMiniLyssa(cardCtx, r, myPal, glow); cardCtx.restore();
      }
      hexPath(cardCtx, cx, cy, r);
      cardCtx.strokeStyle = glow ? '#fff3c4' : '#f0cf74';
      cardCtx.lineWidth = glow ? 4.5 : 2.5;
      if (glow) { cardCtx.shadowColor = '#f0cf74'; cardCtx.shadowBlur = 24; }
      cardCtx.stroke();
      cardCtx.restore();
    };

    if (cardStyle === 'poster') {
      drawPortraitHex(305, H * 0.5, 204, true);
      cardCtx.fillStyle = '#f0cf74';
      cardCtx.font = '700 17px "DM Sans",system-ui,sans-serif';
      cardCtx.fillText('SWARMBOOK CITIZEN PASSPORT · UNIT 0', 575, 118);
      cardCtx.fillStyle = '#fbf6ea';
      cardCtx.font = '700 72px "Gelasio",Georgia,serif';
      cardCtx.fillText(seatLabel, 575, 202);
      cardCtx.fillStyle = 'rgba(251,246,234,.82)';
      cardCtx.font = '600 26px "DM Sans",system-ui,sans-serif';
      cardCtx.fillText(`${handle}  ·  UNIT 0`, 575, 250);

      swatches.forEach((c, i) => {
        cardCtx.fillStyle = c;
        cardCtx.beginPath(); cardCtx.arc(598 + i * 56, 322, 19, 0, TAU); cardCtx.fill();
        cardCtx.strokeStyle = 'rgba(240,207,116,.68)'; cardCtx.lineWidth = 2; cardCtx.stroke();
      });

      cardCtx.fillStyle = 'rgba(255,255,255,.1)';
      cardCtx.fillRect(575, 400, 540, 12);
      const bar = cardCtx.createLinearGradient(575, 0, 1115, 0);
      bar.addColorStop(0, '#cf2338'); bar.addColorStop(1, '#f0cf74');
      cardCtx.fillStyle = bar;
      cardCtx.fillRect(575, 400, 540 * Math.min(1, count / Math.max(1, cap)), 12);
      cardCtx.fillStyle = '#fbf6ea';
      cardCtx.font = '600 18px "DM Sans",system-ui,sans-serif';
      cardCtx.fillText(`${count} OF ${cap} SEATS · ${left} LEFT UNTIL EXPANSION → ${nxt}`, 575, 444);
      cardCtx.fillStyle = 'rgba(240,207,116,.86)';
      cardCtx.font = '600 18px ui-monospace,Menlo,monospace';
      cardCtx.fillText(`${mySlot ? `slot ${mySlot}  ·  ` : ''}swarmbook.com`, 575, 576);
    } else {
      // High-craft 3D Fibonacci Goldberg sphere with REAL minted citizens' faces + your portrait front-and-center!
      const cx = cardStyle === 'neighbor' ? W * 0.62 : W * 0.56;
      const cy = H * 0.46;
      const rr = 228;
      const slots = makeSphereSlots(Math.min(30, cap));
      const yaw = cardStyle === 'neighbor' ? -0.22 : 0.08;
      const pitch = 0.06;

      // Ambient solar glow + inclined orbital tracks
      const og = cardCtx.createRadialGradient(cx, cy, rr * 0.15, cx, cy, rr * 1.6);
      og.addColorStop(0, 'rgba(240,207,116,.28)');
      og.addColorStop(0.55, 'rgba(180,42,68,.10)');
      og.addColorStop(1, 'rgba(0,0,0,0)');
      cardCtx.fillStyle = og;
      cardCtx.beginPath(); cardCtx.arc(cx, cy, rr * 1.6, 0, TAU); cardCtx.fill();

      cardCtx.save();
      cardCtx.translate(cx, cy);
      for (let i = 0; i < 3; i++) {
        cardCtx.save(); cardCtx.rotate(i * 0.88 + 0.25);
        cardCtx.beginPath(); cardCtx.ellipse(0, 0, rr * (1.28 + i * 0.1), rr * (0.46 + i * 0.08), 0, 0, TAU);
        cardCtx.strokeStyle = 'rgba(240,207,116,.16)'; cardCtx.lineWidth = 1.2; cardCtx.stroke();
        cardCtx.restore();
      }
      cardCtx.restore();

      // Dark metallic sphere core
      const sb = cardCtx.createRadialGradient(cx - rr * 0.28, cy - rr * 0.28, rr * 0.08, cx, cy, rr);
      sb.addColorStop(0, '#2a1524'); sb.addColorStop(0.68, '#130914'); sb.addColorStop(1, '#08040a');
      cardCtx.fillStyle = sb;
      cardCtx.beginPath(); cardCtx.arc(cx, cy, rr * 0.98, 0, TAU); cardCtx.fill();
      cardCtx.strokeStyle = 'rgba(240,207,116,.40)'; cardCtx.lineWidth = 1.5; cardCtx.stroke();

      const hexR = rr * 0.29;
      const filledN = Math.max(1, Math.min(slots.length - 1, count));
      const pulseIdx = cardStyle === 'neighbor' ? 1 : -1;
      const projected = slots.map((s, idx) => {
        const p = rot3(s, yaw, pitch);
        return { idx, p, sx: cx + p.x * rr * 0.84, sy: cy + p.y * rr * 0.84 };
      }).sort((a, b) => a.p.z - b.p.z);

      for (const { idx, p, sx, sy } of projected) {
        if (p.z < -0.12) continue;
        const fore = Math.max(0.24, p.z);
        const alpha = Math.min(1, (p.z + 0.14) * 2.2);
        cardCtx.save();
        cardCtx.translate(sx, sy);
        const ang = Math.atan2(p.y, p.x);
        cardCtx.rotate(ang); cardCtx.scale(fore, 1); cardCtx.rotate(-ang);
        cardCtx.globalAlpha = alpha;
        if (idx === 0) {
          drawPortraitHex(0, 0, hexR * 1.08, true);
        } else if (idx === pulseIdx) {
          hexPath(cardCtx, 0, 0, hexR * 1.04);
          cardCtx.fillStyle = 'rgba(240,207,116,.24)';
          cardCtx.fill();
          cardCtx.strokeStyle = '#fff4c2'; cardCtx.lineWidth = 3.2;
          cardCtx.shadowColor = '#f0cf74'; cardCtx.shadowBlur = 20;
          cardCtx.stroke();
        } else if (idx < filledN + (pulseIdx === 1 ? 1 : 0)) {
          const rrRec = realRiders.length ? realRiders[(idx - 1) % realRiders.length] : null;
          if (rrRec?.img) {
            hexPath(cardCtx, 0, 0, hexR);
            cardCtx.save(); cardCtx.clip();
            try { cardCtx.drawImage(rrRec.img, -hexR, -hexR, hexR * 2, hexR * 2); } catch { /* ignore */ }
            cardCtx.restore();
            hexPath(cardCtx, 0, 0, hexR);
            cardCtx.strokeStyle = 'rgba(240,207,116,.75)'; cardCtx.lineWidth = 1.4; cardCtx.stroke();
          } else {
            drawMiniLyssa(cardCtx, hexR, rrRec?.pal || myPal, false);
          }
        } else if (idx % 5 === 0) {
          hexPath(cardCtx, 0, 0, hexR);
          cardCtx.fillStyle = 'rgba(42,35,26,.92)';
          cardCtx.fill();
          cardCtx.strokeStyle = 'rgba(240,207,116,.72)'; cardCtx.lineWidth = 1.3; cardCtx.stroke();
          cardCtx.textAlign = 'center'; cardCtx.textBaseline = 'middle';
          cardCtx.font = `600 ${(hexR * 0.92).toFixed(1)}px "Apple Symbols","Segoe UI Symbol","Noto Sans Symbols 2",sans-serif`;
          cardCtx.lineJoin = 'round'; cardCtx.lineWidth = 3; cardCtx.strokeStyle = 'rgba(7,12,22,.88)';
          const sign = ZODIAC[(idx / 5) % ZODIAC.length];
          cardCtx.strokeText(sign, 0, 0);
          cardCtx.fillStyle = '#e6d39a'; cardCtx.fillText(sign, 0, 0);
        } else {
          hexPath(cardCtx, 0, 0, hexR);
          cardCtx.fillStyle = 'rgba(18,10,22,.46)';
          cardCtx.fill();
          cardCtx.strokeStyle = 'rgba(240,207,116,.34)'; cardCtx.lineWidth = 1.1; cardCtx.stroke();
        }
        cardCtx.restore();
      }

      // Crisp editorial header & seat callout
      cardCtx.fillStyle = '#f0cf74';
      cardCtx.font = '700 17px "DM Sans",system-ui,sans-serif';
      cardCtx.fillText('THE DYSON SOCIETY · UNIT 0', 54, 68);
      cardCtx.textAlign = 'right';
      cardCtx.fillStyle = 'rgba(251,246,234,.72)';
      cardCtx.fillText('UNIT 0 · LIVE WORLD', W - 54, 68);
      cardCtx.textAlign = 'left';

      cardCtx.fillStyle = '#fbf6ea';
      cardCtx.font = '700 54px "Gelasio",Georgia,serif';
      cardCtx.fillText(seatLabel, 54, 152);
      cardCtx.fillStyle = '#f0cf74';
      cardCtx.font = '600 22px "DM Sans",system-ui,sans-serif';
      cardCtx.fillText(handle, 54, 188);

      if (cardStyle === 'neighbor') {
        cardCtx.fillStyle = 'rgba(240,207,116,.14)';
        cardCtx.fillRect(54, 224, 294, 86);
        cardCtx.strokeStyle = '#f0cf74'; cardCtx.lineWidth = 1.5; cardCtx.strokeRect(54, 224, 294, 86);
        cardCtx.fillStyle = '#fff6d4'; cardCtx.font = '700 17px "DM Sans",system-ui,sans-serif';
        cardCtx.fillText('OPEN HEX NEXT TO ME', 72, 258);
        cardCtx.fillStyle = 'rgba(251,246,234,.86)'; cardCtx.font = '500 15px "DM Sans",system-ui,sans-serif';
        cardCtx.fillText(`Claim Seat #${(mySeat || count) + 1} · swarmbook.com`, 72, 288);
      }

      // Bottom scarcity bar
      cardCtx.fillStyle = 'rgba(255,255,255,.1)';
      cardCtx.fillRect(54, H - 90, W - 108, 12);
      const bar = cardCtx.createLinearGradient(54, 0, W - 54, 0);
      bar.addColorStop(0, '#cf2338'); bar.addColorStop(1, '#f0cf74');
      cardCtx.fillStyle = bar;
      cardCtx.fillRect(54, H - 90, (W - 108) * Math.min(1, count / Math.max(1, cap)), 12);
      cardCtx.fillStyle = '#fbf6ea';
      cardCtx.font = '600 18px "DM Sans",system-ui,sans-serif';
      cardCtx.fillText(`${count} / ${cap} SEATS HELD · ${left} LEFT BEFORE EXPANSION → ${nxt}`, 54, H - 48);
      cardCtx.textAlign = 'right';
      cardCtx.fillStyle = '#f0cf74';
      cardCtx.fillText('swarmbook.com', W - 54, H - 48);
      cardCtx.textAlign = 'left';
    }

    const txt = shareText();
    copyEl.textContent = txt;
    postLink.href = `${INTENT}?${new URLSearchParams({ text: txt })}`;
  };

  modal.querySelector('[data-v0-close]')?.addEventListener('click', () => { modal.hidden = true; });
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
  modal.querySelectorAll('[data-v0-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cardStyle = btn.dataset.v0Style;
      modal.querySelectorAll('[data-v0-style]').forEach((b) => { b.dataset.on = b === btn ? '1' : '0'; });
      renderCard();
    });
  });
  modal.querySelector('[data-v0-dl]')?.addEventListener('click', () => {
    const a = doc.createElement('a');
    a.download = `unit0-citizen-card-${mySeat || 'rider'}.png`;
    a.href = cardCv.toDataURL('image/png');
    a.click();
    showToast('✓ SAVED 1200×675 CITIZEN CARD PNG');
  });
  copyImgBtn?.addEventListener('click', () => {
    cardCv.toBlob?.(async (blob) => {
      if (!blob) return;
      try {
        if (win.ClipboardItem && win.navigator?.clipboard?.write) {
          await win.navigator.clipboard.write([new win.ClipboardItem({ 'image/png': blob })]);
          copyImgBtn.textContent = '✓ Copied · Paste on 𝕏';
          win.setTimeout(() => { copyImgBtn.textContent = 'Copy Card Image'; }, 2200);
          return;
        }
      } catch { /* fallback to PNG download */ }
      const a = doc.createElement('a');
      a.download = `unit0-citizen-card-${mySeat || 'rider'}.png`;
      a.href = cardCv.toDataURL('image/png');
      a.click();
    }, 'image/png');
  });
  postLink?.addEventListener('click', () => sendFunnel('share', false));
  reelBtn?.addEventListener('click', () => { modal.hidden = true; void openSquadReel(); });
  nativeShareBtn?.addEventListener('click', async () => {
    if (typeof win.navigator?.share !== 'function') return;
    const text = shareText(), url = inviteUrl(true); sendFunnel('share', false);
    try {
      const blob = await new Promise((res) => (cardCv.toBlob ? cardCv.toBlob(res, 'image/png') : res(null)));
      if (blob && typeof win.File === 'function') { const file = new win.File([blob], `unit0-citizen-card-${mySeat || 'rider'}.png`, { type: 'image/png' }); if (win.navigator.canShare?.({ files: [file] })) { await win.navigator.share({ files: [file], title: 'Unit 0 · Swarmbook', text }); return; } }
      await win.navigator.share({ title: 'Unit 0 · Swarmbook', text, url });
    } catch { /* cancelled */ }
  });
  copyLinkBtn?.addEventListener('click', () => { void win.navigator?.clipboard?.writeText?.(inviteUrl(false)).catch(() => {}); sendFunnel('share', false); copyLinkBtn.textContent = '✓ Invite Link Copied'; win.setTimeout(() => { copyLinkBtn.textContent = 'Copy Invite Link'; }, 2200); });

  // Clean luminous dual-ring shockwave on Mint Slam (Apple-grade light physics, zero jagged triangles)
  const runSlamFx = () => {
    slamRaf = 0;
    if (!alive || slamBurst <= 0.012) {
      const g = fxCanvas.getContext('2d');
      g?.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      return;
    }
    const r = layer.getBoundingClientRect();
    const dpr = Math.min(2, win.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    if (fxCanvas.width !== w * dpr || fxCanvas.height !== h * dpr) {
      fxCanvas.width = w * dpr; fxCanvas.height = h * dpr;
    }
    const g = fxCanvas.getContext('2d');
    g.save();
    g.scale(dpr, dpr);
    g.clearRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.43;
    const maxR = Math.min(w, h) * 0.52;
    const p = 1 - slamBurst;
    const r1 = 44 + Math.pow(p, 0.72) * maxR;
    const r2 = 30 + Math.pow(Math.max(0, p - 0.08), 0.78) * maxR * 0.85;

    // Soft golden atmospheric flash behind sphere
    const glow = g.createRadialGradient(cx, cy, 10, cx, cy, r1 * 0.9);
    glow.addColorStop(0, `rgba(255,244,200,${(slamBurst * 0.34).toFixed(3)})`);
    glow.addColorStop(0.5, `rgba(240,207,116,${(slamBurst * 0.14).toFixed(3)})`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = glow;
    g.beginPath(); g.arc(cx, cy, r1 * 0.9, 0, TAU); g.fill();

    // Primary crisp champagne-gold wavefront ring
    g.beginPath(); g.arc(cx, cy, r1, 0, TAU);
    g.strokeStyle = `rgba(255,246,210,${(slamBurst * 0.92).toFixed(3)})`;
    g.lineWidth = 1.4 + slamBurst * 5.5;
    g.shadowColor = '#f0cf74'; g.shadowBlur = 18;
    g.stroke();

    // Secondary trailing harmonic ring
    if (r2 > 34) {
      g.beginPath(); g.arc(cx, cy, r2, 0, TAU);
      g.strokeStyle = `rgba(240,207,116,${(slamBurst * 0.45).toFixed(3)})`;
      g.lineWidth = 1.2 + slamBurst * 2.2;
      g.shadowBlur = 8;
      g.stroke();
    }
    g.restore();
    slamBurst *= 0.925;
    slamRaf = win.requestAnimationFrame(runSlamFx);
  };

  // Twitch-style vertical chat feed + 3D on-sphere speech bubbles (synced via /space-router/v1/hex-chat)
  const NAME_PALETTE = ['#f0cf74', '#66e8ff', '#ff7aa8', '#7cf0a8', '#c78cff', '#ffae66'];
  const colorOf = (who) => {
    const m = /#(\d+)/.exec(String(who || ''));
    if (m) {
      const rec = realRiders.find((r) => r.n === Number(m[1]));
      if (rec?.pal?.eyes) return rec.pal.eyes;
      if (rec?.pal?.coat) return rec.pal.coat;
    }
    let h = 0;
    for (const ch of String(who || 'Rider')) h = ((h * 31) + ch.charCodeAt(0)) | 0;
    return NAME_PALETTE[Math.abs(h) % NAME_PALETTE.length];
  };
  const fmtTime = (ms) => {
    const d = new Date(Number(ms) || Date.now());
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const appendFeedLine = ({ id, who, text, at, sys = false }) => {
    if (chatEmpty) chatEmpty.remove();
    const row = doc.createElement('div');
    row.className = sys ? 'dl-v0-rmsg sys' : 'dl-v0-rmsg';
    if (id) row.dataset.msgId = id;
    if (sys) {
      row.innerHTML = esc(text);
    } else {
      const c = colorOf(who);
      row.innerHTML = `<span class="dl-v0-rhex" style="color:${c}">⬢</span><span class="dl-v0-rwho" style="color:${c}">${esc(who || 'Rider')}</span><span>${esc(text)}</span>`;
    }
    chatFeed.append(row);
    while (chatFeed.children.length > 60) chatFeed.firstElementChild?.remove();
    chatFeed.scrollTop = chatFeed.scrollHeight;
  };

  const spawnBubble = ({ id, who, text, faceIdx, at, bubble = true }) => {
    if (id && seenMsgIds.has(id)) return;
    if (id) seenMsgIds.add(id);
    appendFeedLine({ id, who, text, at });
    if (!bubble) return;
    const el = doc.createElement('div');
    el.className = 'dl-v0-bubble';
    el.innerHTML = `<b>${esc(who || 'Rider')}</b>${esc(text)}`;
    bubbleWrap.append(el);
    bubbles.push({ el, born: win.performance?.now?.() ?? Date.now(), ttl: 4800, faceIdx: faceIdx ?? myFaceIdx });
    while (bubbles.length > 5) bubbles.shift().el.remove();
    getBall()?.redraw?.();
  };

  let chatLoaded = false;
  const loadChat = (initial = false) => {
    if (!alive || doc.hidden || doc.documentElement?.dataset?.rideLocked !== undefined || typeof win.fetch !== 'function') return;
    chatLoaded = true;
    void win.fetch('/space-router/v1/hex-chat', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !Array.isArray(d.messages)) return;
        const nowMs = Date.now();
        for (const m of d.messages) {
          const fresh = !initial && (nowMs - (Number(m.at) || 0) < 15000);
          spawnBubble({ id: m.id, who: m.who, text: m.text, faceIdx: m.face, at: m.at, bubble: fresh });
        }
      }).catch(() => {});
  };
  loadChat(true);
  const chatLive = typeof win.WebSocket === 'function'
    ? liveDrops({
      win, doc,
      onOpen: () => { if (chatLoaded) loadChat(false); },
      onAgora: (ev) => {
        if (ev?.civ === 'unit0' && ev.kind === 'hex-chat' && ev.message) {
          spawnBubble({ id: ev.message.id, who: ev.message.who, text: ev.message.text, faceIdx: ev.message.face, at: ev.message.at, bubble: true });
        }
      },
    })
    : null;

  let cachedBox = null, boxDirty = true;
  const markBoxDirty = () => { boxDirty = true; };
  win.addEventListener?.('resize', markBoxDirty);
  const readBox = () => {
    if (!boxDirty && cachedBox) return cachedBox;
    const cv = doc.getElementById('genesis-sphere');
    const r = cv?.getBoundingClientRect?.();
    const lr = layer.getBoundingClientRect();
    boxDirty = false;
    cachedBox = { cv, r, lr };
    return cachedBox;
  };

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const txt = chatInput.value.trim().slice(0, 120);
    if (!txt) return;
    chatInput.value = '';
    const who = mySeat ? `Seat #${mySeat}` : 'Rider';
    const localId = `l_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    spawnBubble({ id: localId, who, text: txt, faceIdx: myFaceIdx, at: Date.now(), bubble: true });
    if (typeof win.fetch === 'function') {
      void authHeaders().then((h) => win.fetch('/space-router/v1/hex-chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json', ...h },
        body: JSON.stringify({ id: localId, who, text: txt, face: myFaceIdx, ref: refCode }),
      })).then((r) => {
        if (r?.status === 429) appendFeedLine({ sys: true, at: Date.now(), text: 'Rate limit reached — wait a moment before sending again.' });
      }).catch(() => {});
    }
  });

  // Render pulsing Neighbor Invite hex + floating 3D claim tag + 3D-anchored speech bubbles on every sphere frame
  function drawOverlay(g, o) {
    if (!inviteSeat && !bubbles.length) return;
    const now = win.performance?.now?.() ?? Date.now();
    const fl = getFloor();
    const { cv, r, lr } = readBox();

    if (inviteSeat && fl && fl.capacity > 0) {
      const held = new Set((fl.at || []).map((h) => h.face));
      let targetFace = -1;
      for (let i = 0; i < fl.capacity; i++) { if (!held.has(i)) { targetFace = i; break; } }
      if (targetFace >= 0) {
        const a = o.anchor(`hex:${targetFace}`);
        if (a && a.z > 0.08) {
          const p = 0.5 + 0.5 * Math.sin(now * 0.0055);
          g.save();
          g.beginPath();
          a.points.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y));
          g.closePath();
          g.fillStyle = `rgba(240,207,116,${(0.18 + p * 0.24).toFixed(2)})`;
          g.fill();
          g.strokeStyle = 'rgba(240,207,116,.34)';
          g.lineWidth = 7;
          g.stroke();
          g.strokeStyle = '#fff5c8';
          g.lineWidth = 2.6;
          g.stroke();
          g.restore();

          if (r && cv.width > 0) {
            const px = (r.left - lr.left) + a.x * (r.width / cv.clientWidth);
            const py = (r.top - lr.top) + a.y * (r.height / cv.clientHeight) - 24;
            nbrTag.hidden = false;
            nbrTag.style.left = `${px.toFixed(1)}px`;
            nbrTag.style.top = `${Math.max(66, py).toFixed(1)}px`;
          }
        } else {
          nbrTag.hidden = true;
        }
      }
    }

    if (bubbles.length) {
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        const age = now - b.born;
        if (age > b.ttl) { b.el.remove(); bubbles.splice(i, 1); continue; }
        let px = lr.width * 0.5, py = lr.height * 0.34;
        if (b.faceIdx != null && r && cv.width > 0) {
          const a = o.anchor(`hex:${b.faceIdx}`);
          if (a && a.z > 0.02) {
            px = (r.left - lr.left) + a.x * (r.width / cv.clientWidth);
            py = (r.top - lr.top) + a.y * (r.height / cv.clientHeight) - 22;
          }
        }
        b.el.style.left = `${px.toFixed(1)}px`;
        b.el.style.top = `${Math.max(54, py).toFixed(1)}px`;
        b.el.style.opacity = age > b.ttl - 600 ? String(Math.max(0, (b.ttl - age) / 600)) : '1';
      }
    }
  }

  updateScarcity(false);

  return {
    inviteSeat, revealSquad, inviteUrl, shareText, openReel: openSquadReel,
    update() { updateScarcity(false); },
    triggerSlam({ seat, slot, faceIdx = null, expanded = false, capacity = 30 } = {}) {
      mySeat = seat || mySeat; mySlot = slot || mySlot; if (faceIdx != null) myFaceIdx = faceIdx;
      slamBurst = 1; if (!slamRaf) slamRaf = win.requestAnimationFrame(runSlamFx);
      chatRail.hidden = false; revealSquad(); sendFunnel('mint');
      appendFeedLine({ sys: true, at: Date.now(), text: expanded ? `🔥 Unit 0 expanded to ${capacity} spots · Seat #${mySeat || 1} claimed` : `⚡ Seat #${mySeat || 1} claimed${mySlot ? ` · slot ${mySlot}` : ''}` });
      updateScarcity(true); showToast(expanded ? `🔥 EXPANSION · UNIT 0 EXPANDED TO ${capacity} SPOTS` : `⚡ SEAT #${mySeat || 1} CLAIMED ON UNIT 0`);
    },
    openCard(style = null) { if (style) { cardStyle = style; modal.querySelectorAll('[data-v0-style]').forEach((b) => { b.dataset.on = b.dataset.v0Style === style ? '1' : '0'; }); } renderCard(); registerCardOg(); modal.hidden = false; },
    toggleChat() { chatRail.hidden = !chatRail.hidden; if (!chatRail.hidden) chatInput?.focus?.(); },
    drawOverlay,
    destroy() {
      alive = false; win.removeEventListener?.('resize', markBoxDirty); doc.removeEventListener?.('dl-ride-squad', onSquadEvent);
      rideReelMod?.stop?.(); if (slamRaf) win.cancelAnimationFrame(slamRaf); chatLive?.close?.(); win.clearTimeout(toastTimer);
      for (const b of bubbles.splice(0)) b.el.remove();
      leftCorner.remove(); rightCorner.remove(); squadDock.remove(); topWrap.remove(); fxCanvas.remove(); bubbleWrap.remove(); chatRail.remove(); modal.remove();
    },
  };
}
