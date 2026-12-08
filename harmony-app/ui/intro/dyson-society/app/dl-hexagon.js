// dl-hexagon.js: THE HEXAGON PATH & RIDE (Nov 22–26 2026): red plate or ?ride -> paint -> Option B slashes (Save X PFP / Post on X + Mint Seat on real Solana polyhedron) + deterministic post-mint landing onto your Solana seat. Rule 8: page film & song untouched.
import { EGG, ATHENA_POSE } from './dl-athena.mjs';
import { startWhenSeekable } from './dl-twelve-clock.js?v=skip-waits-1';
import { herLink, INTENT } from './dl-her-reel.mjs';
import { worldOf, FILM_FRONT } from './dl-mint-ledger.js?v=flask-2';
import { mountFloor, FLASK } from './swarmbook-floor.mjs?v=floor-1';
import { carry } from './after-the-mint.mjs?v=split-1';
import { hasSeenRide, markRideSeen, mountRideSkip, mountWarmMolecule } from './dl-warm-molecule.mjs';
import { mountUnit0Viral } from './dl-unit0-viral.mjs?v=viral-7';

export const WORLD = 'world';
export const PRESS = Object.freeze({ rim: 120, way: 1300, egg: 1650, land: 1500, dive: 2500 });
export const DIVE = Object.freeze({ pass: 1250, open: 700, hand: 330, dim: 260, clear: 1750, still: 1500, settle: 4350, painter: 6400 });
export const END = Object.freeze({ back: 1080, loose: 1650, out: 2000, face: 3150, plates: 4200 });
export const FILM = Object.freeze({ from: 120.67, to: 143.8 });
const STILL_S = 143.81, ROUND = 1.4, CLOSE = .47, EGG_IN = 1.18, EGG_HER = .36 * .82, INNER = .375, STAR = .34, RING = .48, TURN = Math.PI / 3;
const RED = '#ff4a5f', GOLD = '#f0cf74';

export function flightOf(points) {
  const [x, y] = [0, 1].map((k) => points.reduce((s, p) => s + p[k], 0) / points.length), r = points.reduce((s, p) => s + Math.hypot(p[0] - x, p[1] - y), 0) / points.length;
  const off = Math.atan2(points[0][1] - y, points[0][0] - x) + Math.PI / 2, turn = off - TURN * Math.round(off / TURN - 1e-9);
  return { x, y, r, turn: turn * 180 / Math.PI };
}
export function roundOf(view, cam, box, wide) {
  const cross = view?.mint?.cross ?? 0;
  return { x: box.left + box.width * (.5 + cam.x), y: box.top + box.height * (.5 + cam.y), r: Math.min(box.width, box.height) * view.radius * cam.zoom * (STAR + (wide - STAR) * cross) };
}
export function stageOf(w, h) {
  const under = w < 700 || w < 1.25 * h, small = Math.min(w, h), ring = under ? Math.min(.42 * w, .27 * h) : Math.min(.34 * h, .36 * w), y = under ? .39 : .43;
  return { under, x: w / 2, y: h * y, ring, face: ring * (under ? .45 : .44), camera: { zoom: ring / (RING * small), x: 0, y: y - .5 } };
}
export const past = (w, h) => .6 * Math.hypot(w, h) / Math.cos(TURN / 2);
export const postOf = (st, spent = 0) => `${INTENT}?${new URLSearchParams({ text: herLink(st, spent) })}`;

const HEX = Array.from({ length: 6 }, (_, i) => [Math.sin(i * TURN), -Math.cos(i * TURN)]), PAD = 1.24;
export function lineOf(name, radius, width, colour) {
  const points = HEX.map((p) => p.map((v) => (v * radius).toFixed(1)).join(',')).join(' '), side = 2 * PAD * radius;
  const stroke = (k, a) => `<polygon points="${points}" stroke="${colour}" stroke-width="${(width * k).toFixed(2)}" stroke-opacity="${a}"/>`;
  const light = name === 'glyph' ? '' : Array.from({ length: 14 }, (_, i) => stroke(13 * (1 - i / 14) ** 1.6 + 1, .012 + .004 * i)).join('');
  return `<svg class="${name}" viewBox="${-side / 2} ${-side / 2} ${side} ${side}" style="width:${side}px;height:${side}px;margin:${-side / 2}px" fill="${name === 'dark' ? '#0b0710' : 'none'}" stroke-linejoin="round">${name === 'dark' ? `<polygon points="${points}"/>` : light + stroke(1, 1)}</svg>`;
}
export const at = (x, y, turn, scale) => `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${turn.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

const PIECES = () => Promise.all([import('./warm-sphere.js?v=mint-3'), import('./dl-her-portrait.js?v=portrait-4'), import('./dl-her-colours.js?v=her-3'), import('../lab/rite-unit1s.js?v=mint-2')])
  .then(([ball, portrait, making, rite]) => ({ ball, portrait, making, rite }));

export function mountHexagon({ win = window, doc = document, pieces = PIECES, floorMount = mountFloor } = {}) {
  const root = doc.documentElement, $ = (sel) => doc.querySelector(sel), S = { stage: null, log: [], why: null }, left = [], timers = [];
  let mods = null, t0 = 0, zooming = null, painter = null, rawFace = null, face = null, faceKey = '', film = null, land = null;
  let seats = [], faceOf = null, floor = null, endOwn = null, hooked = null, floorStarted = false, socStarted = false, realSocieties = [], resizeFn = null;
  let endRim = null, endLayer = null, minting = false, rideSkip = null, warmMol = null, unit0Viral = null, scrollUnit0Next = false;
  let defaultFaceImg = null;
  const mintedFaces = new Map();
  let lastMintedSig = null;
  const loadDefaultFace = () => {
    if (defaultFaceImg || typeof win.Image !== 'function') return;
    const im = new win.Image();
    im.onload = () => { defaultFaceImg = mods?.portrait?.cutHex ? mods.portrait.cutHex(im, doc, 320, null) : im; win.genesisSphere?.redraw?.(); };
    im.src = new URL('./assets/her-default.jpg', import.meta.url).href;
  };
  const note = (what) => S.log.push([what, Math.round(win.performance.now() - t0)]);
  const enter = (stage) => { S.stage = root.dataset.hexagon = stage; note(stage); };
  const later = (ms, fn) => timers.push(win.setTimeout(fn, ms));
  const make = (tag, cls, into = doc.body) => { const el = doc.createElement(tag); el.className = cls; el.setAttribute('aria-hidden', 'true'); into.append(el); left.push(el); return el; };
  const anim = (el, frames, ms, o = {}) => el.animate(frames, { duration: ms, fill: 'both', ...o });
  const show = (el, frames, ms, o) => el && anim(el, frames.map((opacity) => ({ opacity })), ms, o);
  const poly = (g, pts) => { g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); };
  const ZODIAC = ['♈\uFE0E', '♉\uFE0E', '♊\uFE0E', '♋\uFE0E', '♌\uFE0E', '♍\uFE0E', '♎\uFE0E', '♏\uFE0E', '♐\uFE0E', '♑\uFE0E', '♒\uFE0E', '♓\uFE0E'];

  // Real Solana polyhedron overlay: 12 Saint Seiya Zodiac Pantheon pentagons (matching Societies/Stake) + every confirmed holder/rider hex face
  const over = (g, o) => {
    if (!floor) return false;
    g.save();
    for (let i = 0; i < 12; i++) {
      const a = o.anchor(`pent:${i}`); if (!a || a.z < .01) continue;
      const k = Math.min(1, a.z * 2.5), isSeal = i === 2;
      const pr = a.points?.[0] ? Math.hypot(a.points[0][0] - a.x, a.points[0][1] - a.y) : 24;
      g.save();
      poly(g, a.points);
      g.globalAlpha = .92 * Math.min(1, .35 + .65 * k);
      if (isSeal) {
        const pg = g.createRadialGradient(a.x, a.y, pr * .08, a.x, a.y, pr * 1.15);
        pg.addColorStop(0, 'rgba(138,108,46,.95)');
        pg.addColorStop(1, 'rgba(42,33,22,.96)');
        g.fillStyle = pg;
      } else {
        const l = Math.round(34 + 26 * k);
        g.fillStyle = `rgb(${l + 10},${l + 7},${l - 4})`;
      }
      g.fill();
      g.globalAlpha = (isSeal ? .98 : .68) * k;
      if (isSeal) {
        g.strokeStyle = 'rgba(240,207,116,.32)';
        g.lineWidth = 6;
        g.stroke();
      }
      g.strokeStyle = isSeal ? '#fff3c4' : GOLD;
      g.lineWidth = isSeal ? 2.1 : 1.15;
      g.stroke();
      const fs = Math.max(12, Math.min(38, pr * (isSeal ? .92 : .84)));
      g.globalAlpha = Math.min(1, a.z * 2.8) * (isSeal ? 1 : .86);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `600 ${fs.toFixed(1)}px "Apple Symbols","Segoe UI Symbol","Noto Sans Symbols 2",sans-serif`;
      g.lineJoin = 'round'; g.lineWidth = Math.max(2.2, fs * .16);
      g.strokeStyle = 'rgba(7,12,22,.88)';
      g.strokeText(ZODIAC[i], a.x, a.y);
      g.fillStyle = isSeal ? '#fff5cc' : '#e6d39a';
      g.fillText(ZODIAC[i], a.x, a.y);
      g.restore();
    }
    for (const h of floor.at) {
      const a = o.anchor(`hex:${h.face}`); if (!a || a.z < .02) continue;
      const k = Math.min(1, a.z * 5), isMine = h.signature === lastMintedSig, mf = mintedFaces.get(h.signature);
      g.save(); g.globalAlpha = k; poly(g, a.points); g.fillStyle = h.metal === 'gold' ? '#dfb452' : '#cfc3a4'; g.fill(); g.restore();
      if (mf && mods?.portrait?.frameOf) {
        const px = mods.portrait.PX || 960;
        g.save(); g.transform(...mods.portrait.frameOf({ x: a.x, y: a.y, points: a.points })); g.globalAlpha = k; g.drawImage(mf, -px / 2, -px / 2, px, px); g.restore();
      } else if (h.signature?.startsWith?.('devnet:0:') && defaultFaceImg && mods?.portrait?.frameOf) {
        const px = mods.portrait.PX || 960;
        g.save(); g.transform(...mods.portrait.frameOf({ x: a.x, y: a.y, points: a.points })); g.globalAlpha = k; g.drawImage(defaultFaceImg, -px / 2, -px / 2, px, px); g.restore();
      } else {
        faceOf?.(g, { id: h.signature, points: a.points, mid: [a.x, a.y], show: k });
      }
      g.save(); g.globalAlpha = (isMine ? .98 : .62) * k; poly(g, a.points);
      if (isMine) { g.strokeStyle = 'rgba(240,207,116,.34)'; g.lineWidth = 6.5; g.stroke(); }
      g.strokeStyle = isMine ? '#fff2b8' : GOLD; g.lineWidth = isMine ? 2.6 : 1.05;
      g.stroke(); g.restore();
    }
    for (let i = 0; i < floor.capacity; i++) {
      const a = o.anchor(`hex:${i}`); if (!a || a.z < -.35) continue;
      g.globalAlpha = a.z > 0 ? .42 : .12; poly(g, a.points); g.strokeStyle = 'rgba(240,207,116,.58)'; g.lineWidth = 1; g.stroke();
    }
    unit0Viral?.drawOverlay?.(g, o);
    g.restore(); return false;
  };

  const syncFloor = (ball) => {
    const w = worldOf(seats, FILM_FRONT);
    floor = { capacity: w.capacity, rung: w.rung, at: [...w].map(([signature, h]) => ({ signature, face: h.face, metal: h.metal })) };
    endOwn?.setSnapshot?.({ capacity: floor.capacity, seats: [] }); endOwn?.setOverlay?.(over); ball?.redraw?.();
    unit0Viral?.update?.();
  };
  const mergeSeats = (incoming, ball) => {
    let added = false;
    for (const s of incoming) if (s?.signature && !seats.some((x) => x.signature === s.signature)) { seats.push(s); added = true; }
    if (added && endOwn) syncFloor(ball);
  };
  const hook = (ball) => {
    if (!ball || typeof ball.getViewState !== 'function' || hooked === ball) return;
    hooked = ball;
    const cur = ball.getPour?.(); if (Array.isArray(cur) && cur.length && !seats.length) seats = cur.slice();
    const curFace = ball.getSeatFace?.(); if (typeof curFace === 'function' && !faceOf) faceOf = curFace;
    const p = ball.setPour?.bind(ball), sf = ball.setSeatFace?.bind(ball);
    if (p) ball.setPour = (l) => { if (Array.isArray(l)) mergeSeats(l, ball); p(l); if (endOwn) syncFloor(ball); };
    if (sf) ball.setSeatFace = (fn) => { if (typeof fn === 'function') faceOf = fn; sf(fn); if (endOwn) ball.redraw?.(); };
  };

  const quiet = (e) => { if (e.metaKey || e.ctrlKey || e.altKey) return; e.stopImmediatePropagation(); e.preventDefault(); };
  const hush = (on) => { for (const type of ['wheel', 'touchmove', 'keydown']) win[on ? 'addEventListener' : 'removeEventListener'](type, quiet, { capture: true, passive: false }); };
  function releaseWorld(ball) {
    for (const t of timers.splice(0)) win.clearTimeout(t);
    if (resizeFn) { win.removeEventListener('resize', resizeFn); resizeFn = null; }
    warmMol?.destroy?.(); warmMol = null; unit0Viral?.destroy?.(); unit0Viral = null; rideSkip?.remove?.(); rideSkip = null;
    endLayer?.remove(); endLayer = endRim = null;
    if (endOwn && ball) { for (const [k, fn] of Object.entries(endOwn)) ball[k] = fn; endOwn = null; }
  }
  function undo() {
    releaseWorld(win.genesisSphere);
    for (const el of left.splice(0)) el.remove();
    zooming?.cancel(); hush(false); root.removeAttribute('data-hexagon'); S.stage = null; win.genesisSphere?.setPaused?.(false); win.genesisSphere?.camera?.(null);
  }
  const ready = () => (mods ??= pieces().then((m) => (mods = m), (e) => { S.why = String(e?.message ?? e); mods = null; }));
  hook(win.genesisSphere); win.addEventListener('genesis-sphere', (e) => hook(e.detail));
  doc.addEventListener('dl-athena', (e) => { if (e.detail?.type === 'egg') void ready(); else if (e.detail?.type === WORLD) world(); });
  win.addEventListener('pageshow', (e) => { if (e.persisted && (S.stage === 'go' || S.stage === 'in' || S.stage === 'deep')) undo(); });

  // Live Solana floor (onFaces left null so swarmbook-floor hands faces to the real genesisSphere without firing a synthetic event)
  const startFloor = () => {
    if (floorStarted || !win.location || typeof floorMount !== 'function') return;
    floorStarted = true;
    try { floorMount({ win, doc, onFloor: (f) => { if (f?.list?.length) mergeSeats(f.list, win.genesisSphere); } }); } catch { /* offline / test stand-in */ }
  };
  // Real Solana SwarmGov societies orbiting Unit 0 — exact same 12 live SwarmGovEngine societies & ranking as Societies (index.html)
  const mountedSocs = new Map();
  let socClickBound = false, socMountGen = 0, socMolVis = true, socSphereVis = false, socOrder = [];
  const syncSocActivity = () => {
    if (!win.SwarmGovEngine?.setActive) return;
    const activeMax = doc.hidden ? 0 : (socSphereVis ? 12 : (socMolVis ? 6 : 0));
    for (let i = 0; i < socOrder.length; i++) {
      const entry = mountedSocs.get(socOrder[i]);
      if (entry?.tree?.inst) win.SwarmGovEngine.setActive(entry.tree.inst, i < activeMax);
    }
  };
  doc.addEventListener?.('visibilitychange', syncSocActivity);
  const loadSocieties = () => {
    if (socStarted || !win.location || !doc.head) return;
    socStarted = true;
    const script = (rel) => new Promise((ok, no) => doc.head.append(Object.assign(doc.createElement('script'), { src: new URL(rel, import.meta.url).href, async: false, onload: ok, onerror: no })));
    void (async () => {
      try {
        if (!win.solanaWeb3) await script('./vendor/solana-web3-1.95.8.iife.min.js');
        if (!win.nacl) await script('./vendor/tweetnacl-1.0.3.fast.min.js');
        if (!win.SwarmGovEngine) await script('./engine.js?v=perf-1');
        const [{ GENERATIONS: G, roots, subtree, history, clock, chainState, restoreChain, readChain, mountTree, unmountTree, syncActivity, facesIn, turnTo }, { selectWallEntries }, { CACHE_FRESH_MS }, { LADDER, hexagonsOf }] = await Promise.all([
          import('./tree.js?v=a2a-1'), import('./wall-roster.js?v=at-the-door-1'), import('./chain-cache.js'), import('./orb.js'),
        ]);
        const WEEK_SLOTS = 7 * 86400 * 1000 / 400;
        const rankOf = (g, rootId) => {
          const units = subtree(g, rootId), slot = clock.slot ?? chainState.snapshotSlot;
          const recent = slot == null ? 0 : history(g, rootId).filter((p) => slot - Number(p.opened) <= WEEK_SLOTS).length;
          const totalSeats = units.reduce((a, id) => a + Number(g.registries.get(id)?.totalSeats || 0), 0);
          const lamports = units.reduce((a, id) => a + (g.balances.get(id) || 0), 0);
          return [recent, totalSeats, lamports];
        };
        const byRank = (x, y) => y.rank[0] - x.rank[0] || y.rank[1] - x.rank[1] || y.rank[2] - x.rank[2];
        const pushSocieties = () => {
          if (S.stage === 'world' || S.stage === 'rest') {
            win.genesisSphere?.setSocieties?.(realSocieties);
            warmMol?.update?.({ societies: realSocieties });
          }
        };
        const extract = () => {
          const fund = G.map((g) => g.fund).find(Boolean) || null;
          const fg = G.find((g) => g.fund) || G[G.length - 1];
          const root0 = fg?.registries?.get('0');
          if (root0 && Number(root0.totalSeats) > 0) {
            loadDefaultFace();
            const n0 = Number(root0.totalSeats), realCount = seats.filter((s) => !String(s.signature).startsWith('devnet:0:')).length;
            const padCount = Math.max(0, n0 - realCount);
            if (padCount > 0) mergeSeats(Array.from({ length: padCount }, (_, i) => ({ signature: `devnet:0:${i + 1}`, slot: realCount + i + 1, tier: realCount === 0 && i === 0 ? 'gold' : 'bronze' })), win.genesisSphere);
          }
          const chairs = new Map((fund ? fund.seated.slice().sort((a, b) => (b.fees > a.fees ? 1 : b.fees < a.fees ? -1 : 0)) : []).map((c, i) => [String(c.root), i]));
          const chosen = selectWallEntries(G, roots, Infinity)
            .map((e) => ({ ...e, rank: rankOf(e.g, e.rootId) }))
            .sort((x, y) => (chairs.has(String(x.rootId)) ? chairs.get(String(x.rootId)) : Infinity) - (chairs.has(String(y.rootId)) ? chairs.get(String(y.rootId)) : Infinity) || byRank(x, y))
            .slice(0, 12);
          const keep = new Set(chosen.map((e) => e.key));
          for (const [k, old] of mountedSocs) if (!keep.has(k)) { unmountTree(old.tree); mountedSocs.delete(k); }
          socOrder = chosen.map((e) => e.key);
          const list = chosen.map((e) => {
            const r = e.g.registries.get(e.rootId), rung = Number(r?.rung || 0), mn = LADDER[rung];
            const units = subtree(e.g, e.rootId);
            const name = (r?.name || `Society ${e.rootId}`).toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
            const href = `./polis.html?v=speaker-burst-1&civ=${e.rootId}&program=${e.g.P.PROGRAM_ID.toBase58()}`;
            const entry = mountedSocs.get(e.key);
            return { id: String(e.rootId), name, seats: e.rank[1], chambers: units.length, rung, capacity: mn ? hexagonsOf(mn[0], mn[1]) : 0, href, canvas: entry?.canvas ?? null };
          });
          realSocieties = list;
          pushSocieties();
          // Stagger 3D SwarmGovEngine mounts (1 per animation frame, 96px @ 15fps) so opening Ride never stalls the main thread
          const gen = ++socMountGen;
          let idx = 0;
          const mountStep = () => {
            if (gen !== socMountGen || idx >= chosen.length) { syncSocActivity(); return; }
            const i = idx++;
            const e = chosen[i];
            if (!mountedSocs.has(e.key) && win.SwarmGovEngine) {
              const canvas = doc.createElement('canvas'); canvas.width = canvas.height = 96;
              const tree = mountTree(canvas, e.g, e.rootId, {
                size: 96, dpr: false, fpsCap: 66,
                onFaces: (t) => { t.faced ||= turnTo(t, facesIn(t)); },
              });
              tree.inst.cullOffscreen = false; tree.inst.veil = false;
              syncActivity(tree, 'live', null);
              win.SwarmGovEngine.drawOnce(tree.inst);
              const activeMax = doc.hidden ? 0 : (socSphereVis ? 12 : (socMolVis ? 6 : 0));
              win.SwarmGovEngine.setActive(tree.inst, i < activeMax);
              mountedSocs.set(e.key, { canvas, tree });
              if (realSocieties[i]) realSocieties[i].canvas = canvas;
              if (i < 6 || i === chosen.length - 1) pushSocieties();
            }
            if (idx < chosen.length) win.setTimeout(mountStep, 24);
            else syncSocActivity();
          };
          win.setTimeout(mountStep, 16);
        };
        if (await restoreChain()) extract();
        await readChain({ maxAgeMs: CACHE_FRESH_MS });
        extract();
      } catch (e) { S.why = String(e?.message ?? e); }
    })();
    if (!socClickBound) {
      socClickBound = true;
      let downAt = null;
      const cv = () => doc.getElementById('genesis-sphere');
      const posOf = (ev) => { const c = cv(), b = c?.getBoundingClientRect?.(); if (!b) return null; return [(ev.clientX - b.left) * (c.clientWidth || b.width) / b.width, (ev.clientY - b.top) * (c.clientHeight || b.height) / b.height]; };
      doc.addEventListener('pointerdown', (ev) => { if (ev.target === cv()) downAt = [ev.clientX, ev.clientY]; });
      doc.addEventListener('pointermove', (ev) => {
        if ((S.stage !== 'world' && S.stage !== 'rest') || ev.target !== cv()) return;
        const p = posOf(ev), hit = p && win.genesisSphere?.societyAt?.(p[0], p[1]);
        cv().style.cursor = hit ? 'pointer' : '';
      });
      doc.addEventListener('click', (ev) => {
        if ((S.stage !== 'world' && S.stage !== 'rest') || ev.target !== cv()) return;
        if (downAt && Math.hypot(ev.clientX - downAt[0], ev.clientY - downAt[1]) > 6) return;
        const p = posOf(ev), hit = p && win.genesisSphere?.societyAt?.(p[0], p[1]);
        if (hit?.href) win.location?.assign?.(hit.href);
      });
    }
  };
  const openRidePainter = (ball) => {
    releaseWorld(ball); faceKey = ''; face = rawFace = null; minting = false; scrollUnit0Next = true;
    ball?.setHeld?.(true); ball?.setPaused?.(true); enter('her'); win.DL_HER?.open?.('ride');
    rideSkip = mountRideSkip({ doc, onSkip: () => { scrollUnit0Next = false; win.DL_HER?.close?.(false); world(); } });
    later(1200, prepare);
  };
  if (root.dataset.hexagon === 'ride') void ready().then(() => {
    startFloor(); loadSocieties();
    const go = (ball) => {
      if (S.stage || !mods?.ball || !win.DL_HER) return;
      hook(ball); const w = win.innerWidth, h = win.innerHeight, close = CLOSE * Math.min(w, h), thick = Math.min(1, Math.max(.6, close / 420)), stage = doc.getElementById('sphere-stage');
      make('i', 'dl-hexagon-night', stage ?? doc.body); stage?.prepend?.(left.at(-1));
      land = { zoom: 1, close, thick, y: h / 2, shift: 0 };
      // Inverted Ride flow: land directly on THE $WARM MOLECULE (above Unit 0) so visitors see the economic engine before painting/minting;
      // #unit0 or #seat scrolls straight to Unit 0 (e.g. claim.html "Back to your seat").
      enter('her'); world();
      if (win.location?.hash === '#unit0' || win.location?.hash === '#genesis') warmMol?.scrollToUnit0?.();
    };
    if (win.genesisSphere) go(win.genesisSphere); else win.addEventListener('genesis-sphere', (e) => go(e.detail), { once: true });
  });

  // ---- 1. the press ----
  doc.addEventListener('click', (e) => {
    const plate = e.target?.closest?.('a.dl-flask-plate[data-side="flask"]'); if (!plate || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (S.stage) { e.preventDefault(); return; }
    const ball = win.genesisSphere, canvas = doc.getElementById('genesis-sphere'), stage = doc.getElementById('sphere-stage'), hers = $('.dl-athena-portrait'), glyph = $('#dl-sides .flask polygon'), m = glyph?.getScreenCTM?.();
    const asked = root.hasAttribute('data-egg-offered') && root.dataset.herMaking === 'waiting' && !win.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (!asked || !win.dlAthena?.hand || !win.DL_HER || !mods?.ball || !ball?.camera || !canvas || !stage || !m || !hers?.animate) return;
    e.preventDefault(); t0 = win.performance.now(); S.log.length = 0; startFloor();
    const w = win.innerWidth, h = win.innerHeight, from = flightOf([...glyph.points].map((p) => { const q = p.matrixTransform(m); return [q.x, q.y]; }));
    const round = roundOf(ball.getViewState(), ball.cameraState(), canvas.getBoundingClientRect(), mods.ball.MINT_WINDOW.star);
    const hex = ROUND * round.r, close = CLOSE * Math.min(w, h), zoom = close / hex, thick = Math.min(1, Math.max(.6, close / 420));
    make('i', 'dl-hexagon-night', stage); stage.prepend(left.at(-1));
    const rim = make('div', 'dl-hexagon-rim');
    rim.innerHTML = lineOf('dark', close, 0, '') + lineOf('glyph', close, 1.6 * close / from.r, '#fff') + lineOf('far', close, 4 * thick * zoom, RED) + lineOf('swell', close, 10 * thick * zoom, '#ff8a6a') + lineOf('near', close, 5 * thick, RED);
    const line = (name) => rim.querySelector(`.${name}`);
    const pr = hers.getBoundingClientRect(), [bx, by, bw, bh] = EGG.box, kx = pr.width / ATHENA_POSE[0], ky = pr.height / ATHENA_POSE[1], tall = EGG_HER * h;
    const hands = { x: pr.left + (bx + bw / 2) * kx, y: pr.top + (by + bh / 2) * ky, k: bh * ky / tall };
    const egg = make('div', 'dl-hexagon-egg'), src = EGG.src.href, broad = tall * bw / bh;
    egg.style.cssText = `width:${broad}px;height:${tall}px;margin:${-tall / 2}px ${-broad / 2}px`;
    egg.innerHTML = `<img src="${src}" alt=""><img class="lit" src="${src}" alt="">`;
    const eggAt = (x, y, k, turn = 0) => ({ transform: at(x, y, turn, k) }), held = EGG_IN * hex / tall;
    const way = [hands.x + (round.x - hands.x) * .35 - 24 * Math.min(1, w / 1440), hands.y + (round.y - hands.y) * .7, (hands.k + held) / 2, -8];
    anim(egg, [{ ...eggAt(hands.x, hands.y, hands.k), offset: 0 }, { ...eggAt(hands.x, hands.y + 8, hands.k * .97), offset: .26, easing: 'cubic-bezier(.3,.1,.2,1)' }, { ...eggAt(...way), offset: .64, easing: 'cubic-bezier(.4,0,.2,1)' }, { ...eggAt(round.x, round.y, held), offset: 1 }], PRESS.egg);
    anim(rim, [{ transform: at(from.x, from.y, from.turn, from.r / close) }, { transform: at(round.x, round.y, 0, 1 / zoom) }], PRESS.way, { delay: PRESS.rim, easing: 'cubic-bezier(.5,0,.15,1)' });
    const red = { delay: PRESS.rim + 250, easing: 'linear' }, lands = { delay: PRESS.land, easing: 'ease-out' };
    show(line('glyph'), [1, 1, 0], 900, red); show(line('far'), [0, 1], 800, red);
    show(line('swell'), [0, .95, 0], 620, lands); show(egg.querySelector('.lit'), [0, 1, 0], 700, lands); show(line('dark'), [0, .5], 900, lands);
    hush(true); enter('go'); later(PRESS.land, () => enter('in')); later(PRESS.egg + 60, warm);
    later(PRESS.dive, () => dive({ ball, canvas, rim, line, egg, eggAt, w, h, round, close, zoom, held, thick }));
  });

  async function warm() {
    const host = make('div', 'dl-hexagon-warm');
    try { (await mods.making.stageHer(host, { win })).stop(); } catch (e) { S.why = String(e?.message ?? e); }
    host.remove();
  }
  function dive({ ball, canvas, rim, line, egg, eggAt, w, h, round, close, zoom, held, thick }) {
    enter('deep'); const ms = DIVE.pass, easing = 'cubic-bezier(.6,0,.25,1)', gone = past(w, h) * 1.08 / close;
    ball.setPaused?.(true);
    zooming = anim(canvas, [{ transform: 'scale(1)' }, { transform: `scale(${zoom})` }], ms + 100, { easing: 'cubic-bezier(.65,0,.35,1)' });
    later(DIVE.still, () => { ball.camera({ zoom, ms: 0 }); ball.redraw(); win.requestAnimationFrame(() => zooming.cancel()); });
    anim(rim, [{ transform: at(round.x, round.y, 0, 1 / zoom) }, { transform: at(round.x, round.y, 0, gone) }], ms, { easing });
    show(line('near'), [0, 1], ms * .3); show(line('far'), [1, 0], ms * .4, { delay: ms * .2 }); show(line('dark'), [.5, .62], ms * .6);
    const hold = DIVE.open + DIVE.hand + DIVE.dim + 200, there = eggAt(w / 2, h / 2, 1);
    egg.style.transform = there.transform; anim(egg, [{ ...eggAt(round.x, round.y, held), easing: 'cubic-bezier(.5,0,.2,1)' }, { ...there, offset: DIVE.open / hold }, there], hold);
    later(DIVE.open, () => {
      hush(false); land = { zoom, close, thick, y: round.y, shift: 0 }; doc.addEventListener('pointerup', prepare, { once: true });
      win.dlAthena.hand(); enter('her');
      show(egg, [1, 0], DIVE.dim, { delay: DIVE.hand }).onfinish = () => egg.remove();
      const stage = $('.dl-her-stage'); if (!stage) return;
      const x = stage.offsetLeft + stage.offsetWidth / 2, y = stage.offsetTop + stage.offsetHeight / 2;
      root.dataset.herSeat = ''; root.style.setProperty('--her-seat-x', `${x.toFixed(1)}px`); root.style.setProperty('--her-seat-y', `${y.toFixed(1)}px`);
      const inner = make('div', 'dl-hexagon-inner'); inner.innerHTML = lineOf('near', INNER * Math.min(w, h), 2.5 * thick, RED); inner.style.transform = at(x, y, 30, 1); $('.dl-her-veil').after(inner);
      const up = Math.max(y, close * 1.04) - round.y; if (up > -40) return;
      land.y += up; land.shift = up / canvas.clientHeight;
      later(DIVE.settle, () => { ball.setPaused?.(false); ball.setHeld?.(false); ball.camera({ zoom, y: land.shift, ms: 1050 }); });
      later(DIVE.settle + 1200, () => { ball.setHeld?.(true); ball.setPaused?.(true); });
    });
    later(DIVE.clear, () => { show(rim, [1, 0], 500).onfinish = () => rim.remove(); });
    later(DIVE.painter, prepare);
  }
  // her face, drawn while she is coloured
  const coloured = () => { const st = win.DL_HER?.state?.(); return st?.whole ? st : null; };
  function prepare() {
    if (painter) return;
    const src = doc.getElementById('dl-twelve-film')?.currentSrc || '';
    if (src) { film = make('video', ''); film.muted = film.defaultMuted = true; film.playsInline = true; film.preload = 'auto'; film.hidden = true; film.src = src; startWhenSeekable(film, FILM.from); }
    for (const type of ['pointerup', 'keyup', 'input']) doc.addEventListener(type, draw, true);
    const st = win.DL_HER.state().st, all = { ...st, parts: Object.fromEntries(mods.portrait.PARTS.map((k) => [k, st.parts?.[k] ?? '#cccccc'])), painted: [...mods.portrait.PARTS], light: st.light ?? '#ffffff' };
    painter = mods.portrait.stageHers(all, { win, doc, px: 640, stage: mods.making.stageHer }).then((p) => { p.rest(); return p; }, (e) => { S.why = String(e?.message ?? e); return null; });
    draw();
  }
  let drawing = 0, queue = Promise.resolve();
  const frames = (n) => new Promise((ok) => { const next = () => (n-- > 0 ? win.requestAnimationFrame(next) : ok()); next(); });
  function draw() { win.clearTimeout(drawing); if (S.stage === 'her') drawing = win.setTimeout(paint, 700); }
  const paint = () => (queue = queue.then(async () => {
    const p = await painter, st = coloured()?.st, key = st && JSON.stringify([st.parts, st.light]); if (!p || !st || key === faceKey) return;
    faceKey = key; p.rest(false); await frames(3);
    rawFace = p.draw(st); face = mods.portrait.cutHex(rawFace, doc, 640, null); p.rest(); note('her face');
  }).catch((e) => { S.why = String(e?.message ?? e); }));

  // 1-click 960x960 X-circle-safe PFP download (works at zero spend, falling back to default portrait if painter hasn't drawn yet)
  function savePfp(btn) {
    const src = rawFace || face || defaultFaceImg; if (!src || !mods?.portrait?.cutHex) return;
    const pfp = mods.portrait.cutHex(src, doc, 960), label = btn?.querySelector('b') || btn;
    const go = (href) => { const a = doc.createElement('a'); a.href = href; a.download = 'swarmy-pfp.png'; a.click(); if (label) { label.textContent = '✓ SAVED · SET ON 𝕏'; win.setTimeout(() => { label.textContent = 'SAVE PFP'; }, 3000); } };
    if (pfp?.toBlob) pfp.toBlob((b) => { if (!b) return; const u = win.URL.createObjectURL(b); go(u); win.setTimeout(() => win.URL.revokeObjectURL(u), 8000); }, 'image/png');
    else if (pfp?.toDataURL) go(pfp.toDataURL('image/png'));
  }

  let clawModal = null;

  // In-place Become a Claw Rider modal (never redirects away from Unit 0 to the old ?door=deposit dodecahedron!)
  async function openClawRiderModal(btn, plates, ball, her, lay) {
    try {
      const { mountClawRiderModal } = await import('./dl-claw-rider-modal.mjs?v=claw-4');
      clawModal = clawModal || mountClawRiderModal({ win, doc, host: doc.body });
      await clawModal.open({
        faceImg: rawFace || face,
        seatNum: (seats.length || 0) + 1,
        onMinted: ({ signature, n }) => {
          const prevCap = floor?.capacity ?? 0;
          lastMintedSig = signature;
          if (face) mintedFaces.set(signature, face);
          mergeSeats([{ signature, slot: n || seats.length + 1, tier: 'bronze' }], ball);
          win.DL_HER_PORTRAIT?.fill?.();
          const seatNum = n || seats.length;
          unit0Viral?.revealSquad?.();
          unit0Viral?.triggerSlam?.({ seat: seatNum, slot: seatNum, expanded: prevCap > 0 && floor?.capacity > prevCap, capacity: floor?.capacity ?? 30 });
          if (btn) {
            const link = doc.createElement('a');
            link.className = 'dl-hex-bar dl-hex-red dl-hex-minted';
            link.href = `https://solscan.io/tx/${signature}`; link.target = '_blank'; link.rel = 'noopener';
            link.innerHTML = `<b>✓ SEAT #${seatNum} CLAIMED</b><small>Confirmed · View receipt ↗</small>`;
            btn.replaceWith(link);
          }
          warmMol?.update?.({ seat: seatNum });
          note('minted');
        },
      });
    } catch (e) {
      const badge = plates?.querySelector('.dl-hex-badge');
      if (badge) { badge.textContent = String(e?.message || 'Could not open Claw Rider checkout.'); badge.hidden = false; }
    }
  }

  // Real in-place seat claim: opens Become a Claw Rider modal right over Unit 0 on mainnet (uses Devnet sponsor route only when available)
  async function claimSeat(btn, plates, ball, her, lay) {
    if (minting || !btn) return;
    const isLocal = /^(localhost|127\.0\.0\.1)$/.test(win.location?.hostname || '');
    if (!isLocal) {
      await openClawRiderModal(btn, plates, ball, her, lay);
      return;
    }
    minting = true; btn.disabled = true;
    btn.innerHTML = '<b>CLAIMING SEAT…</b><small>Confirming your spot on Unit 0</small>';
    const badge = plates.querySelector('.dl-hex-badge');
    const say = (html) => { if (!badge) return; badge.innerHTML = html; badge.hidden = false; };
    say('Confirming your spot on Unit 0…');
    try {
      const { claimRideSeat } = await import('./dl-ride-mint.mjs');
      const res = await claimRideSeat({ win, doc, st: her?.st, rawFace: rawFace || face });
      if (res.fallback) { minting = false; btn.disabled = false; btn.innerHTML = '<b>CLAIM SEAT</b><small>Your spot on Unit 0 · Free AI wishes</small>'; await openClawRiderModal(btn, plates, ball, her, lay); return; }
      if (!res.ok) {
        minting = false; btn.disabled = false;
        btn.innerHTML = '<b>CLAIM SEAT</b><small>Your spot on Unit 0 · Free AI wishes</small>';
        say(res.error || 'Could not confirm your seat. Try again.');
        return;
      }
      const prevCap = floor?.capacity ?? 0;
      lastMintedSig = res.signature;
      if (face) mintedFaces.set(res.signature, face);
      mergeSeats([{ signature: res.signature, slot: res.n, tier: 'bronze' }], ball);
      win.DL_HER_PORTRAIT?.fill?.();
      const seatRec = floor?.at?.find((h) => h.signature === res.signature);
      if (seatRec && floor?.capacity) {
        void Promise.all([import('./assembly-geometry.js'), import('./dl-mint-hexagon.js?v=mint-1')]).then(([{ buildAssemblySkin }, { poseOf }]) => {
          const skin = buildAssemblySkin(floor.capacity), hf = skin?.hexes?.[seatRec.face];
          const p = hf && poseOf(hf, [0, 0]);
          if (!p) return;
          const n = lay(), vs = ball.getViewState(), cc = ball.cameraState?.() ?? { yaw: 0, pitch: 0 };
          const wantYaw = p.yaw - vs.yaw;
          const nextYaw = cc.yaw + Math.atan2(Math.sin(wantYaw - cc.yaw), Math.cos(wantYaw - cc.yaw));
          const nextPitch = Math.max(-1.3, Math.min(1.3, p.pitch - vs.pitch));
          ball.camera({ ...n.camera, zoom: n.camera.zoom * 1.09, yaw: nextYaw, pitch: nextPitch, drift: 0, ms: 620 });
          later(630, () => ball.camera({ ...n.camera, zoom: n.camera.zoom * 0.96, yaw: nextYaw, pitch: nextPitch, drift: 0, ms: 220 }));
          later(860, () => ball.camera({ ...n.camera, yaw: nextYaw, pitch: nextPitch, drift: 0.014, ms: 480 }));
          const faceEl = endLayer?.querySelector('.dl-hexagon-face');
          if (faceEl) anim(faceEl, [
            { opacity: 1, transform: at(n.x, n.y, 0, 1), offset: 0 },
            { opacity: 1, transform: at(n.x, n.y, 0, 1.26), offset: 0.30, easing: 'cubic-bezier(.2,1,.3,1)' },
            { opacity: 0, transform: at(n.x, n.y, 0, .36), offset: 1, easing: 'cubic-bezier(.55,0,.92,1)' },
          ], 640).onfinish = () => faceEl.remove();
          if (endRim) { const r0 = endRim; endRim = null; show(r0, [1, 0], 320).onfinish = () => r0.remove(); }
          later(600, () => unit0Viral?.triggerSlam?.({ seat: res.n, slot: res.slot, faceIdx: seatRec.face, expanded: prevCap > 0 && floor.capacity > prevCap, capacity: floor.capacity }));
        }).catch(() => {});
      } else {
        unit0Viral?.triggerSlam?.({ seat: res.n, slot: res.slot, expanded: prevCap > 0 && floor?.capacity > prevCap, capacity: floor?.capacity ?? 30 });
      }
      const link = doc.createElement('a');
      link.className = 'dl-hex-bar dl-hex-red dl-hex-minted';
      link.href = res.explorer; link.target = '_blank'; link.rel = 'noopener';
      link.innerHTML = `<b>✓ SEAT #${res.n} CLAIMED</b><small>Confirmed · View receipt ↗</small>`;
      btn.replaceWith(link);
      const shortSig = `${res.signature.slice(0, 8)}…${res.signature.slice(-6)}`;
      say(`✓ Seat #${res.n} confirmed · <a href="${res.explorer}" target="_blank" rel="noopener">${shortSig} ↗</a>`);
      warmMol?.update?.({ seat: res.n });
      note('minted');
    } catch (e) {
      minting = false; btn.disabled = false;
      btn.innerHTML = '<b>CLAIM SEAT</b><small>Your spot on Unit 0 · Free AI wishes</small>';
      say(String(e?.message || e || 'Claim failed. Try again.'));
    }
  }

  // ---- 3. Enter the world ----
  function world() {
    if (S.stage !== 'her' || !land) return;
    const ball = win.genesisSphere, stage = doc.getElementById('sphere-stage'), direct = !film;
    releaseWorld(ball); enter('world'); markRideSeen(doc); win.clearTimeout(drawing);
    if (!direct) prepare();
    for (const el of left) if (el.matches('.dl-hexagon-rim,.dl-hexagon-egg,.dl-hexagon-warm')) el.remove();
    for (const type of ['pointerup', 'keyup', 'input']) doc.removeEventListener(type, draw, true);
    const w = stage.clientWidth, h = stage.clientHeight, her = win.DL_HER.state(), { close, thick, y: y0 } = land;
    const pad = direct ? 0 : stage.getBoundingClientRect().top;
    hook(ball); if (!direct) win.DL_HER_PORTRAIT?.fill?.();
    const own = {}; for (const k of ['setMoment', 'setMintWindow', 'setHeld', 'setStar', 'setChairs', 'setSnapshot', 'setOverlay']) { own[k] = ball[k]; ball[k] = () => {}; } endOwn = own;
    const layer = endLayer = make('div', 'dl-hexagon-end', stage.parentElement); layer.removeAttribute('aria-hidden'); layer.style.top = direct ? '0px' : `${stage.offsetTop - pad}px`;
    const plates = make('div', 'dl-hexagon-plates', layer); plates.removeAttribute('aria-hidden'); plates.innerHTML = platesOf(postOf(her.st, her.wishes?.spent ?? 0), direct);
    void import('./dl-harmony-doors.mjs?v=doors-2').then((m) => m.rideTo(plates.querySelector?.('[data-harmony-ride]'), { win })).catch(() => null);
    const lay = () => {
      const n = stageOf(stage.clientWidth, stage.clientHeight);
      if (direct) return { ...n, x: n.x + (stage.offsetLeft || 0), y: n.y + (stage.offsetTop || 0) };
      const b = stage.getBoundingClientRect();
      return { ...n, x: n.x + b.left, y: n.y + b.top };
    };
    const stand = (n) => { layer.dataset.under = String(n.under); layer.style.height = `${stage.clientHeight + pad}px`; layer.style.setProperty('--y', `${n.y}px`); layer.style.setProperty('--ring', `${n.ring}px`); };
    const s = lay(), k = s.face / close; stand(s);
    const placeFace = async (fast, px = undefined) => {
      await paint();
      if (!face && her?.st && mods.portrait.drawHer) try { rawFace = await mods.portrait.drawHer(her.st, px ? { win, doc, px } : { win, doc }); face = mods.portrait.cutHex(rawFace, doc, px || 640, null); } catch (e) { S.why = String(e?.message ?? e); }
      later(1200, async () => { (await painter)?.stop(); painter = null; }); if (!face || !endLayer) return;
      const n = lay(), el = make('div', 'dl-hexagon-face', layer), d = 2 * n.face * 960 / 920; el.style.cssText = `width:${d}px;height:${d}px;margin:${-d / 2}px`; el.append(face);
      const ring = doc.createElement('i'); ring.className = 'dl-x-crop'; el.append(ring);
      anim(el, [{ opacity: 0, transform: at(n.x, n.y, 0, fast ? 1.25 : 2.6), easing: 'cubic-bezier(.22,1,.36,1)' }, { opacity: 1, offset: .2 }, { opacity: 1, transform: at(n.x, n.y, 0, 1) }], fast ? 480 : 1050);
      warmMol?.update?.({ face, painted: !!her?.whole });
      note('face');
    };
    plates.addEventListener?.('click', (e) => {
      const pfpBtn = e.target?.closest?.('[data-save-pfp]'); if (pfpBtn) { savePfp(pfpBtn); return; }
      const xTab = e.target?.closest?.('.dl-hex-x-tab'); if (xTab && unit0Viral) { e.preventDefault(); unit0Viral.openCard(); return; }
      const claimBtn = e.target?.closest?.('[data-claim-seat]'); if (claimBtn) { void claimSeat(claimBtn, plates, ball, her, lay); return; }
      if (e.target?.closest?.('[data-hex-chat]')) { unit0Viral?.toggleChat?.(); return; }
      if (e.target?.closest?.('[data-mol-jump]')) { warmMol?.scrollTo?.(); return; }
      if (e.target?.closest?.('[data-repaint]')) { openRidePainter(ball); }
    });
    resizeFn = () => {
      const n = lay(), el = layer.querySelector('.dl-hexagon-face'); stand(n); ball.camera({ ...n.camera, ms: 0 });
      for (const [e, size] of [[endRim, n.face / close], [el, n.face / s.face]]) {
        for (const a of e?.getAnimations() ?? []) a.cancel();
        if (e) { e.style.opacity = 1; e.style.transform = at(n.x, n.y, 0, size); }
      }
    };
    win.addEventListener('resize', resizeFn);
    if (direct) {
      // Inverted ?ride entry: PROMPT-2-MINE flask altar at top; Unit 0 stays locked until colours are chosen (or #unit0/#genesis)
      markRideSeen(doc);
      delete root.dataset.herSeat; root.style.removeProperty('--her-seat-x'); root.style.removeProperty('--her-seat-y');
      const qRide = new URLSearchParams(win.location?.search ?? '');
      const clawReturn = qRide.has('claw') || qRide.has('card'), hasNext = qRide.has('next');
      const deepUnit0 = clawReturn || hasNext || win.location?.hash === '#unit0' || win.location?.hash === '#genesis';
      const unlocked = Boolean(her?.whole || deepUnit0);
      const arriving = Boolean((scrollUnit0Next || hasNext) && unlocked);
      scrollUnit0Next = false;
      const startSphere = Boolean(arriving || deepUnit0);
      socMolVis = !startSphere; socSphereVis = startSphere; syncSocActivity();
      own.setHeld(false); own.setMintWindow(false); own.setMoment(STILL_S); syncFloor(ball); ball.setPaused?.(!startSphere);
      ball.setRite?.(null); ball.setSocieties?.(realSocieties); loadSocieties();
      if (unlocked) win.DL_HER_PORTRAIT?.fill?.();
      unit0Viral = mountUnit0Viral({
        win, doc, layer, plates,
        getFloor: () => floor,
        getSeatsCount: () => seats.length,
        getFace: () => rawFace || face,
        getState: () => ({ ...(her?.st || {}), name: her?.name || '' }),
        getBall: () => ball,
        onClaimNeighbor: () => plates.querySelector('[data-claim-seat]')?.click(),
      });
      if (clawReturn) {
        doc.getElementById('genesis')?.scrollIntoView?.({ behavior: 'instant', block: 'start' });
        later(260, () => void openClawRiderModal(plates.querySelector('[data-claim-seat]'), plates, ball, her, lay));
      }
      warmMol = mountWarmMolecule({
        win, doc, societies: realSocieties, face, color: her?.st?.parts?.body || '#e8e0cc',
        painted: !!her?.whole, locked: !unlocked, position: 'top',
        onPaint: () => openRidePainter(ball),
        onVisibility: ({ mol, sphere }) => { socMolVis = mol; socSphereVis = sphere; syncSocActivity(); },
      });
      if (arriving) {
        doc.getElementById('genesis')?.scrollIntoView?.({ behavior: 'instant', block: 'start' });
        const n = lay(); stand(n);
        ball.camera({ ...n.camera, zoom: n.camera.zoom * .76, ms: 0 });
        ball.camera({ ...n.camera, drift: .035, ms: 820 });
        const rim = make('div', 'dl-hexagon-rim', layer);
        rim.innerHTML = lineOf('near', close, 4 * thick, RED) + lineOf('gold', close, 4 * thick / Math.max(.2, n.face / close), GOLD);
        anim(rim, [
          { transform: at(n.x, n.y, 0, 2.2), opacity: 0 },
          { transform: at(n.x, n.y, 0, n.face / close * 1.04), opacity: 1, offset: .58, easing: 'cubic-bezier(.16,1,.3,1)' },
          { transform: at(n.x, n.y, 0, n.face / close), opacity: 0, easing: 'ease-out' },
        ], 920).onfinish = () => rim.remove();
        show(rim.querySelector('.near'), [1, .55, 0], 780); show(rim.querySelector('.gold'), [0, .95, 0], 920);
        const flare = make('div', 'dl-hexagon-flare', layer); flare.style.setProperty('--at', `${n.y}px`);
        anim(flare, [{ opacity: 0 }, { opacity: .88, offset: .24 }, { opacity: 0 }], 640, { delay: 360, easing: 'ease-out' }).onfinish = () => flare.remove();
        later(260, () => void placeFace(false));
        later(680, () => { plates.classList.add('on'); root.dataset.onTrack = ''; note('plates'); });
      } else {
        ball.camera({ ...s.camera, zoom: s.camera.zoom * .88, drift: unlocked ? .035 : 0, ms: 0 });
        later(60, () => void placeFace(true, unlocked ? undefined : 320));
        later(380, () => { plates.classList.add('on'); root.dataset.onTrack = ''; note('plates'); });
      }
      return;
    }
    own.setHeld(true); ball.setPaused?.(true); ball.camera({ zoom: land.zoom, x: 0, y: land.shift, ms: 0 });
    later(END.back, () => { delete root.dataset.herSeat; root.style.removeProperty('--her-seat-x'); root.style.removeProperty('--her-seat-y'); });
    const rim = endRim = make('div', 'dl-hexagon-rim', layer), out = { delay: END.loose, easing: 'cubic-bezier(.65,0,.35,1)' };
    rim.innerHTML = lineOf('near', close, 5 * thick, RED) + lineOf('gold', close, 5 * thick / k, GOLD);
    anim(rim, [{ transform: at(s.x, y0, 0, past(w, h) * 1.15 / close) }, { transform: at(s.x, y0, 0, 1) }], END.back, { easing: 'cubic-bezier(.2,0,.15,1)' });
    later(END.loose - 60, () => { const n = lay(); stand(n); anim(rim, [{ transform: at(n.x, y0, 0, 1) }, { transform: at(n.x, n.y, 0, n.face / close) }], END.out, { ...out, delay: 60 }); });
    show(rim.querySelector('.near'), [1, .9, 0], END.out, out); show(rim.querySelector('.gold'), [0, .55, 1], END.out, out);
    later(60, paint);
    const flare = make('div', 'dl-hexagon-flare', layer); flare.style.setProperty('--at', `${y0}px`);
    anim(flare, [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 0 }], 760, { delay: END.loose - 120, easing: 'ease-out' }).onfinish = () => flare.remove();
    later(500, () => ball.setPaused?.(false));
    later(END.loose, () => { loose(ball, own); ball.camera({ ...lay().camera, ms: END.out }); });
    later(END.face, () => void placeFace(false));
    later(END.plates, () => { plates.classList.add('on'); root.dataset.onTrack = ''; note('plates'); });
    if (doc.head) later(END.plates + 40, () => { loadSocieties(); warmMol = mountWarmMolecule({ win, doc, societies: realSocieties, face, color: her?.st?.parts?.body || '#44c77b', position: 'bottom' }); });
  }
  function loose(ball, own) {
    const on = film?.readyState >= 2 && film.currentTime >= FILM.from - 1, rest = () => { film?.pause(); own.setHeld(true); for (const t of timers.splice(0)) win.clearTimeout(t); if (S.stage === 'world') enter('rest'); };
    const still = () => { own.setMoment(STILL_S); mods.rite.mountRite({ film: { get currentTime() { return STILL_S; }, addEventListener() {}, removeEventListener() {} }, view: { genesisSphere: ball } }); ball.redraw(); };
    own.setHeld(false); own.setMintWindow(false); syncFloor(ball); note('arrow');
    if (!on) return still();
    own.setStar(film); own.setChairs(Array(12).fill(film)); mods.rite.mountRite({ film, view: { genesisSphere: ball } });
    const step = (t) => { own.setMoment(Math.max(FILM.from, t)); ball.redraw(); if (t >= FILM.to || film.ended) return rest(); ask(); };
    const ask = () => (film.requestVideoFrameCallback ? film.requestVideoFrameCallback((_, f) => step(f.mediaTime)) : win.requestAnimationFrame(() => step(film.currentTime)));
    ask(); film.play().catch(still); later(45000, rest);
  }
  const platesOf = (post, topMol = false) => `<p class="dl-hex-badge" hidden></p><div class="dl-hex-row">`
    + `<div class="dl-hex-bar dl-hex-blue"><button type="button" class="dl-hex-main" data-save-pfp><b>SAVE PFP</b><small>960px · X circle</small></button><a class="dl-flask-plate l dl-hex-x-tab" href="${post.replace(/&/g, '&amp;')}" target="_blank" rel="noopener" aria-label="Post your face on X">POST 𝕏</a></div>`
    + `<button type="button" class="dl-hex-bar dl-hex-red" data-claim-seat><b>CLAIM SEAT</b><small>Your spot on Unit 0 · Free AI wishes</small></button>`
    + `</div><div class="dl-hex-sub-row">`
    + `<button type="button" class="dl-hex-sub" data-hex-chat>Hex Chat</button>`
    + `<span aria-hidden="true">·</span><button type="button" class="dl-hex-sub" data-repaint>Repaint</button>`
    + `<span aria-hidden="true">·</span><button type="button" class="dl-hex-sub" data-mol-jump>${topMol ? '↑ Flask' : '↓ Flask'}</button>`
    + `<span aria-hidden="true">·</span><a class="dl-flask-plate r dl-hex-sub" data-harmony-ride aria-disabled="true">Download Harmony</a>`
    + `</div>`;
  return (win.dlHexagon = { undo, state: () => ({ ...S, log: [...S.log], face: !!face, solana: { seats: seats.length, capacity: floor?.capacity ?? 0 }, societies: realSocieties.map((s) => ({ name: s.name, seats: s.seats, rung: s.rung })), film: film ? { t: film.currentTime, paused: film.paused, ready: film.readyState } : null }) });
}
if (typeof window !== 'undefined' && typeof document !== 'undefined') mountHexagon();
