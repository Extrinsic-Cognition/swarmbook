// pantheon.mjs · THE PANTHEON & META SWARM ON SOLANA (Nov 26 2026): pixel-exact hex lattice matching assets/pantheon-hall.svg (W = 13√3, row 19.5, r 11.5), silent zodiac houses (♈︎–♓︎ only), unassigned thrones non-interactive on the Stake hall, plus interactive Meta Swarm drawer on Societies (index.html) synced 1:1 with live Solana floor state.
import { SIGNS } from './polis-state.js'; import { glyphCodes, ALPHABET } from './discussion.js?v=speaker-burst-1'; import { getPantheonStore } from './pantheon-live.mjs?v=live-2';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), titled = (s) => s.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
export function glyphs(id, count = 18, seal = false) { const codes = glyphCodes(id).slice(0, count), size = 12; return `<svg class="${seal ? 'glyph-seal' : 'glyph-strip'}" viewBox="0 0 ${codes.length * size} 9" aria-hidden="true" fill="currentColor">${codes.map((code, i) => { let d = ''; ALPHABET[code].rows.forEach((row, y) => { for (let x = 0; x < 8; x++) if (row & (0x80 >> x)) d += `M${i * size + x} ${y}h1v1h-1z`; }); return `<path d="${d}"/>`; }).join('')}</svg>`; }
const C = [450, 420], W = 13 * Math.sqrt(3), ang = (k) => -Math.PI / 2 + k * Math.PI / 6, at = (r, a) => [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)];
const poly = (n, x, y, r, a0) => `M${Array.from({ length: n }, (_, i) => `${(x + r * Math.cos(a0 + i * 2 * Math.PI / n)).toFixed(1)} ${(y + r * Math.sin(a0 + i * 2 * Math.PI / n)).toFixed(1)}`).join('L')}Z`;
const HEX = (() => { const out = []; for (let r = -12; r <= 12; r++) for (let c = -12; c <= 12; c++) { const x = C[0] + c * W + (r & 1 ? W / 2 : 0), y = C[1] + r * 19.5, d = Math.hypot(x - C[0], y - C[1]); if (d >= 128 && d <= 246) out.push([d, x, y, ((Math.round((Math.atan2(y - C[1], x - C[0]) + Math.PI / 2) / (Math.PI / 6)) % 12) + 12) % 12]); } return out.sort((a, b) => a[0] - b[0]); })();
const st = { k: null, hover: null, side: 'pool' }; let tickId = null, fxRaf = null, fxPulse = 0, fxTargets = [2], fxCap = 30, fxSeats = 0, fxVisible = true, fxIO = null, fxBound = false;
const fmtClock = (sec) => { const s = Math.max(0, Math.floor(sec)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`; };
function stopFx() { if (fxRaf) { cancelAnimationFrame(fxRaf); fxRaf = null; } if (tickId) { clearInterval(tickId); tickId = null; } fxPulse = 0; }   // out of sight: no frame, no second, and coming back is a cause again
function fxActive(doc) {   // the hall is seen: its tab is up, and its drawer is open or its section is on the glass
  const dr = doc.getElementById('unit0-drawer');
  if (doc.hidden) return false;
  if (dr) return !dr.hidden;
  return Boolean(doc.getElementById('hall')) && fxVisible;
}
function drawFx(doc, now = performance.now()) {
  const cv = doc.getElementById('hall-fx');
  if (!cv || !fxActive(doc)) { stopFx(); return; }
  const ctx = cv.getContext?.('2d'); if (!ctx) return;
  const dpr = Math.min(doc.defaultView?.devicePixelRatio || 1, 2), size = Math.max(240, Math.min(720, Math.round((cv.clientWidth || 320) * dpr)));
  if (cv.width !== size || cv.height !== size) { cv.width = size; cv.height = size; }
  const S = size / 900, since = Math.max(0, (now - fxPulse) / 1000), isDrawer = Boolean(doc.getElementById('unit0-drawer')), warm = isDrawer && st.side === 'warm', pulse = Math.max(0, 1 - since / 0.85);
  const R_IN = isDrawer ? 109 : 114, R_OUT = 362, SPAN = R_OUT - R_IN, N_WAVES = 3, SPEED = 0.28;
  ctx.setTransform(S, 0, 0, S, 0, 0); ctx.clearRect(0, 0, 900, 900); ctx.globalCompositeOperation = 'lighter';
  const waves = [];
  for (let i = 0; i < N_WAVES; i++) {
    const phase = since * SPEED - i / N_WAVES;   // NOTHING AT REST COSTS ANYTHING (Nov 27 2026): one sweep a cause (the hall coming into sight, his hand), its three waves a third of a crossing apart, then the still; they crossed for ever, 60 frames a second
    if (phase >= 0 && phase < 1) waves.push({ r: warm ? R_IN + phase * SPAN : R_OUT - phase * SPAN, phase, env: Math.sin(phase * Math.PI) });
  }
  if (pulse > 0.01) {
    const p = 1 - pulse;
    waves.push({ r: warm ? R_IN + p * SPAN : R_OUT - p * SPAN, phase: p, env: pulse, boost: true });
  }
  // 1. Solana-Aligned Hex-Lattice Resonance (held on-chain hexagons flare brightest as each wave passes)
  const hexes = HEX.slice(0, fxCap), hasFocus = isDrawer && st.k != null;
  for (let i = 0; i < hexes.length; i++) {
    const [d, hx, hy, h0] = hexes[i], held = i < fxSeats;
    let hit = 0;
    for (const w of waves) {
      const band = w.boost ? 48 : 38, delta = Math.abs(d - w.r);
      if (delta < band) { const s = 1 - delta / band; hit += s * s * w.env * (w.boost ? 0.65 : 0.42); }
    }
    if (hit < 0.03) continue;
    const inSector = !hasFocus || h0 === st.k || ((h0 - st.k + 12) % 12 === 1) || ((st.k - h0 + 12) % 12 === 1);
    const alpha = Math.min(0.82, hit * (held ? 1.45 : 0.65) * (inSector ? 1.05 : 0.5));
    ctx.beginPath();
    for (let j = 0; j < 6; j++) { const ha = Math.PI / 6 + j * Math.PI / 3, px = hx + 10.6 * Math.cos(ha), py = hy + 10.6 * Math.sin(ha); j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath();
    ctx.fillStyle = warm ? (held ? `rgba(240,207,116,${alpha.toFixed(3)})` : `rgba(242,132,115,${alpha.toFixed(3)})`) : (held || h0 === st.k ? `rgba(240,207,116,${alpha.toFixed(3)})` : `rgba(121,197,234,${alpha.toFixed(3)})`);
    ctx.fill();
  }
  // 2. Feathered Radial Wavefronts (inward into Spool for $POOL, outward from Oculus for $WARM)
  const rgbMain = warm ? '242,132,115' : '121,197,234', rgbGold = '240,207,116';
  for (const w of waves) {
    const r = w.r, wake = warm ? Math.max(R_IN, r - 44) : Math.min(R_OUT, r + 44), r0 = Math.min(r, wake), r1 = Math.max(r, wake);
    if (r1 - r0 > 2) {
      const grad = ctx.createRadialGradient(C[0], C[1], r0, C[0], C[1], r1);
      const peakOp = (w.env * (w.boost ? 0.28 : 0.16)).toFixed(3);
      if (warm) { grad.addColorStop(0, `rgba(${rgbMain},0)`); grad.addColorStop(0.78, `rgba(${rgbMain},${peakOp})`); grad.addColorStop(1, `rgba(${rgbGold},0)`); }
      else { grad.addColorStop(0, `rgba(${rgbGold},0)`); grad.addColorStop(0.22, `rgba(${rgbMain},${peakOp})`); grad.addColorStop(1, `rgba(${rgbMain},0)`); }
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(C[0], C[1], r1, 0, Math.PI * 2); ctx.arc(C[0], C[1], r0, 0, Math.PI * 2, true); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(C[0], C[1], r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${rgbMain},${(w.env * (w.boost ? 0.65 : 0.36)).toFixed(3)})`;
    ctx.lineWidth = w.boost ? 2.6 : 1.5; ctx.stroke();
    for (const k of fxTargets) {
      const a = ang(k), spread = hasFocus ? 0.36 : 0.26;
      ctx.beginPath(); ctx.arc(C[0], C[1], r, a - spread, a + spread);
      ctx.strokeStyle = `rgba(${rgbGold},${(w.env * (w.boost ? 0.9 : 0.72)).toFixed(3)})`;
      ctx.lineWidth = w.boost ? 4.2 : 2.8; ctx.lineCap = 'round'; ctx.stroke();
    }
  }
  // 3. Oculus Rim Flare & Outer Throne Glow
  let rimHit = 0, outerHit = 0;
  for (const w of waves) { rimHit += Math.max(0, 1 - Math.abs(w.r - R_IN) / 42) * w.env; outerHit += Math.max(0, 1 - Math.abs(w.r - 334) / 42) * w.env; }
  const oGlow = Math.min(0.85, 0.24 + rimHit * 0.55);
  ctx.beginPath(); ctx.arc(C[0], C[1], R_IN + 2, 0, Math.PI * 2);
  ctx.strokeStyle = warm ? `rgba(242,132,115,${oGlow.toFixed(3)})` : `rgba(240,207,116,${oGlow.toFixed(3)})`;
  ctx.lineWidth = 2.5 + rimHit * 3.5; ctx.stroke();
  if (outerHit > 0.05) {
    for (const k of fxTargets) {
      const [px, py] = at(334, ang(k)), fg = ctx.createRadialGradient(px, py, 8, px, py, 64);
      fg.addColorStop(0, warm ? `rgba(242,132,115,${(outerHit * 0.42).toFixed(3)})` : `rgba(240,207,116,${(outerHit * 0.42).toFixed(3)})`);
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(px, py, 64, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (!isDrawer) ctx.clearRect(338, 538, 224, 44);
  return since * SPEED < 2 - 1 / N_WAVES;   // a wave of the sweep is still to cross
}
function startFx(doc) {
  const cv = doc.getElementById('hall-fx'); if (!cv) return;
  const hall = !doc.getElementById('unit0-drawer') ? doc.getElementById('hall') : null;
  if (!fxBound) { fxBound = true; doc.addEventListener?.('visibilitychange', () => { paintRebase(doc); startFx(doc); }); }   // NOTHING OUT OF SIGHT COUNTS (Nov 27 2026): the count and the waves stop with the tab and go on when it is back
  if (hall && !fxIO && doc.defaultView?.IntersectionObserver) {
    fxIO = new doc.defaultView.IntersectionObserver((es) => {
      fxVisible = Boolean(es[0]?.isIntersecting);
      if (fxVisible) { paintRebase(doc); startFx(doc); } else stopFx();
    });
    fxIO.observe(hall);
  }
  if (!fxActive(doc)) return;
  if (!tickId && doc.defaultView?.setInterval) tickId = doc.defaultView.setInterval(() => paintRebase(doc), 1000);   // the count's one second, started wherever the hall comes into sight (it froze when the hall scrolled away and back)
  if (!fxPulse) fxPulse = performance.now() - 850;   // just come into sight: one sweep, without the bright ring his hand leaves
  if (fxRaf) return;
  const reduced = doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { drawFx(doc, Infinity); return; }
  const step = (now) => { fxRaf = drawFx(doc, now) ? doc.defaultView?.requestAnimationFrame?.(step) ?? null : null; };   // a frame only while a wave crosses; a render at rest draws the still once
  fxRaf = doc.defaultView?.requestAnimationFrame?.(step) ?? null;
}
function paintRebase(doc) {
  const tm = doc.getElementById('hall-o-timer'), bar = doc.getElementById('hall-o-bar'), ep = doc.getElementById('hall-o-epoch');
  if (!tm || !fxActive(doc)) { stopFx(); return; }
  const snap = getPantheonStore(doc.defaultView).get(), known = snap.epoch != null;   // no slot read yet: dashes and an empty bar, never a count of the page's own
  tm.textContent = known ? fmtClock(snap.rebaseSec) : '--:--:--';
  if (bar) bar.style.width = known ? `${Math.max(2, Math.min(100, snap.epochPct)).toFixed(1)}%` : '0';
  if (ep && st.side === 'pool') ep.textContent = known ? `Epoch #${snap.epoch} · ${snap.epochPct.toFixed(0)}%` : 'Solana epoch';
}
function paintIncentives(doc, snap, isDrawer) {
  const $ = (id) => doc.getElementById(id), set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
  const warm = isDrawer && st.side === 'warm', { seats, capacity, vaultSol, hasChain } = snap;
  $('hall-tab-pool')?.classList.toggle('is-on', !warm); $('hall-tab-pool')?.setAttribute('aria-selected', String(!warm));
  $('hall-tab-warm')?.classList.toggle('is-on', warm); $('hall-tab-warm')?.setAttribute('aria-selected', String(warm));
  const ph = $('hall-pitch-h'), pp = $('hall-pitch-p'), cta = $('u0d-full'), v1 = $('hall-v1'), v2 = $('hall-v2'), v3 = $('hall-v3'), v4 = $('hall-v4');
  if (warm) {
    if (ph) ph.innerHTML = 'Solve it once.<br><em class="is-warm">Prompt-2-Mine $WARM.</em>';
    if (pp) pp.innerHTML = 'Burn compute on your <b>Hexagon</b>. When other Swarmies reuse your traces, your <b>$WARM</b> boost scales to 3×.';
    set('hall-k1', 'Year 1 Fuel Pool'); set('hall-v1', '57.1%'); set('hall-s1', 'funded by SOL yield'); if (v1) v1.className = 'is-warm';
    set('hall-k2', 'Trace Reuse Boost'); set('hall-v2', '1× → 3×'); set('hall-s2', 'Sybil-proof · reuse only'); if (v2) v2.className = 'is-gold';
    set('hall-k3', 'Back to $POOL'); set('hall-v3', '2.50%'); set('hall-s3', '250 bps fund share'); if (v3) v3.className = 'is-ice';
    set('hall-k4', 'Live Floor'); set('hall-v4', `${seats} / ${capacity}`); set('hall-o-epoch', hasChain ? 'Solana hexes held' : 'Hexagons active'); if (v4) v4.className = '';
    if (isDrawer && cta) { cta.innerHTML = 'Mint your Hexagon · Mine $WARM <span aria-hidden="true">→</span>'; cta.href = './warm.html?ride'; }
    set('hall-trust', '10 USDC · Spam = 1× (< cost) · Reused traces scale to 3×');
  } else {
    if (ph) ph.innerHTML = isDrawer ? 'Solana is fast.<br><em>It is not yet smart.</em>' : 'Solana is fast. <em>It is not yet smart.</em>';
    if (pp) pp.innerHTML = 'Use your SOL to bring <b>collective RSI</b> to Solana. Keep 100% of your SOL — its yield fuels <b>$WARM</b> &amp; Swarmy.';
    set('hall-k1', isDrawer ? 'Year 1 $POOL Share' : 'Year 1 $POOL'); set('hall-v1', '57.1%'); set('hall-s1', '4/7 of 3Y spool'); if (v1) v1.className = 'is-gold';
    set('hall-k2', isDrawer ? 'Conviction Boost' : 'Conviction'); set('hall-v2', '1× → 3×'); set('hall-s2', isDrawer ? 'liquid · every epoch' : 'liquid · no lock'); if (v2) v2.className = 'is-ice';
    set('hall-k3', isDrawer ? 'Epoch Emission' : 'Per Epoch'); set('hall-v3', '0.313%'); set('hall-s3', isDrawer ? 'of $POOL / epoch' : 'of $POOL'); if (v3) v3.className = '';
    set('hall-k4', 'Live Vault'); set('hall-v4', vaultSol ?? '—'); if (v4) v4.className = '';
    if (isDrawer && cta) { cta.innerHTML = 'Stake SOL · Claim $POOL <span aria-hidden="true">→</span>'; cta.href = Number.isInteger(st.k) ? `./after-the-mint.html?side=pool&throne=${st.k}#hall` : './after-the-mint.html?side=pool#hall'; }
    set('hall-trust', 'Keep 100% of your SOL · Zero lockup · Fuel collective RSI');
  }
}
export function renderHall(doc, h = null, f = null) {
  const store = getPantheonStore(doc.defaultView);
  if (h) store.publishChain(h);
  if (f) store.publishFloor(f);
  const snap = store.get();
  const $ = (id) => doc.getElementById(id), live = $('hall-live'), floor = $('hall-floor'); if (!live || !floor) return;
  const { g, P, chairs, uid, seats, capacity, heldRiders, floor: liveFloor, seatedCount, litHouses, vaultSol, hasChain } = snap;
  const prog = P?.PROGRAM_ID?.toBase58?.() || '', name = (id) => esc(titled(g?.registries.get(uid(id))?.name || `Swarm ${id}`)), lam = (l) => `${+(l / 1e9).toPrecision(3)} SOL`, set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
  if (!$('unit0-drawer')) {
    st.side = 'pool';
    const qRaw = new URLSearchParams(doc.defaultView?.location?.search || '').get('throne'), qThrone = qRaw == null || qRaw === '' ? NaN : Number(qRaw);
    if (st.k == null && Number.isInteger(qThrone) && qThrone >= 0 && qThrone < 12) st.k = qThrone;
    fxTargets = st.k != null ? [st.k] : (litHouses.length ? litHouses : [2]); fxCap = capacity; fxSeats = seats;
    floor.innerHTML = HEX.slice(0, capacity).map(([, x, y], i) => { const m = heldRiders[i] ?? null, held = i < seats, col = m?.metal === 'gold' ? '#f0cf74' : '#79c5ea'; return `<path d="${poly(6, x, y, 11.5, Math.PI / 6)}" fill="${col}" fill-opacity="${held ? .66 : .16}" stroke="#12324b"/>`; }).join('') + `<path id="hall-arc" d="M192 420 A258 258 0 0 0 708 420" fill="none"/><text class="td" letter-spacing="1.5"><textPath href="#hall-arc" startOffset="50%" text-anchor="middle">${hasChain ? `THE META SWARM · ${seats} OF ${capacity} SEATS HELD` : `THE META SWARM · ${capacity} SEATS`}</textPath></text>`;
    live.innerHTML = SIGNS.map((sign, k) => { const [x, y] = at(330, ang(k)), c = chairs[k], focused = st.k === k, inner = `<path d="${poly(5, x, y, 56, ang(k))}" fill="${c ? '#142537' : focused ? '#162d4b' : '#0e1c2d'}" stroke="${c || focused ? '#ebb22c' : '#12324b'}" stroke-width="${c || focused ? 2.2 : 1.4}"/><text x="${x.toFixed(1)}" y="${(y + (c ? -2 : 9)).toFixed(1)}" text-anchor="middle" class="tg" fill="${c || focused ? '#f0cf74' : '#93a7b3'}">${sign}</text>${c ? `<text x="${x.toFixed(1)}" y="${(y + 18).toFixed(1)}" text-anchor="middle" class="tp">${name(c.root).slice(0, 14)}</text><text x="${x.toFixed(1)}" y="${(y + 32).toFixed(1)}" text-anchor="middle" class="tn">${lam(c.fees)}</text>` : ''}`; return c ? `<a class="throne is-seated" href="./polis.html?civ=${esc(c.root)}${prog ? `&amp;program=${esc(prog)}` : ''}">${inner}</a>` : `<g class="throne is-empty" aria-hidden="true">${inner}</g>`; }).join('');
    set('hall-m-thrones', hasChain ? `${seatedCount} of 12` : '—'); set('hall-m-floor', hasChain ? `${seats} of ${capacity}` : '—'); set('hall-m-vault', vaultSol ?? '—');
    paintIncentives(doc, snap, false); paintRebase(doc); startFx(doc);
    if (!doc.defaultView?.__herSimBound) { if (doc.defaultView) doc.defaultView.__herSimBound = true; doc.defaultView?.addEventListener('her-door-sim', () => { fxPulse = performance.now(); startFx(doc); }); }
    return;
  }
  const dr = $('unit0-drawer'), warm = st.side === 'warm', targets = st.k == null ? litHouses : [st.k];
  fxTargets = targets; fxCap = capacity; fxSeats = seats;
  dr?.classList.toggle('is-warm', warm);
  $('hall-oc-ring')?.setAttribute('stroke', warm ? '#f28473' : '#ebb22c');
  floor.innerHTML = HEX.slice(0, capacity).map(([, x, y, h0], i) => { const m = heldRiders[i] ?? null, page = m ? liveFloor?.pageOf?.(m) : null, held = i < seats, gold = m?.metal === 'gold', lit = held && targets.includes(h0), col = warm ? (held ? '#f0cf74' : '#f28473') : lit ? (gold ? '#f0cf74' : '#79c5ea') : held ? (gold ? '#c4a365' : '#79c5ea') : '#12324b'; return `<path${page ? ` data-href="${esc(page)}"` : ''} d="${poly(6, x, y, 11.5, Math.PI / 6)}" fill="${col}" fill-opacity="${warm ? (held ? .84 : .22) : held ? .66 : .16}" stroke="#0e1c2d" stroke-width="1"/>`; }).join('');
  if ($('hall-beams')) $('hall-beams').innerHTML = '';
  live.innerHTML = SIGNS.map((sign, k) => { const [x, y] = at(334, ang(k)), c = chairs[k], lit = targets.includes(k), sel = st.k === k, sealed = !!c || k === 2, accent = warm ? '#f28473' : '#f0cf74'; return `<g class="throne${st.hover === k ? ' is-hover' : ''}${sel ? ' is-selected' : ''}" data-k="${k}"><path d="${poly(5, x, y, 54, ang(k))}" fill="${lit ? (warm ? '#2a1a26' : '#183257') : sealed ? '#132a4f' : '#0e1c2d'}" stroke="${sel ? '#eef6fa' : lit ? accent : sealed ? '#4080ec' : '#1b3854'}" stroke-width="${sel ? 3 : lit ? 2.2 : sealed ? 1.8 : 1.4}"/><text x="${x.toFixed(1)}" y="${(y + (c || k === 2 ? 2 : 10)).toFixed(1)}" text-anchor="middle" class="tg" fill="${lit ? accent : sealed ? '#eef6fa' : '#93a7b3'}">${sign}</text>${c ? `<text x="${x.toFixed(1)}" y="${(y + 23).toFixed(1)}" text-anchor="middle" class="tp">${name(c.root).slice(0, 12)}</text>` : k === 2 ? `<text x="${x.toFixed(1)}" y="${(y + 23).toFixed(1)}" text-anchor="middle" class="tp">Nefertiti</text>` : ''}</g>`; }).join('');
  const th = $('hall-thesis'), cur = st.k == null ? null : chairs[st.k], metaParts = [`${litHouses.length} of 12 houses lit`, `${seats} of ${capacity} hexagons`];
  if (vaultSol) metaParts.push(`${vaultSol} vaulted`);
  set('hall-meta-line', metaParts.join(' · '));
  set('hall-pool-lbl', st.k == null ? (warm ? '⬡ HEXAGONS · $WARM' : '♊︎ NEFERTITI') : `${SIGNS[st.k]} · ${cur ? name(cur.root).slice(0, 11).toUpperCase() : st.k === 2 ? 'GENESIS' : 'OPEN HOUSE'}`);
  if (th) th.textContent = st.k == null ? (warm ? 'Hexagons burn $WARM & compound SwarmTrace — reused traces boost up to 3×.' : '♊︎ Nefertiti · Genesis House. Tap any pentagon to inspect its throne.') : cur ? `${SIGNS[st.k]} held by ${titled(g?.registries.get(uid(cur.root))?.name || `Swarm ${cur.root}`)} · ${lam(cur.fees)} fees this season.` : st.k === 2 ? '♊︎ Nefertiti · Sealed Genesis House anchoring the Meta Swarm.' : `${SIGNS[st.k]} Open House — unclaimed. Top fee-earning Wishing Well takes this throne.`;
  paintIncentives(doc, snap, true); paintRebase(doc); startFx(doc);
  if (!live.dataset.bound) { live.dataset.bound = '1'; const emit = (d) => doc.defaultView?.dispatchEvent(new doc.defaultView.CustomEvent('unit0-house', { detail: { ...d, from: '2d' } })); const markHover = (k) => { st.hover = k; live.querySelectorAll('[data-k]').forEach((el) => el.classList.toggle('is-hover', +el.dataset.k === k)); }; live.onclick = (e) => { const t = e.target.closest('[data-k]'); if (!t) return; const k = +t.dataset.k; st.k = st.k === k ? null : k; fxPulse = performance.now(); renderHall(doc); emit({ active: st.k, spin: st.k }); }; live.onmouseover = (e) => { const t = e.target.closest('[data-k]'), k = t ? +t.dataset.k : null; if (k !== st.hover) { markHover(k); emit({ hover: k }); } }; live.onmouseleave = () => { if (st.hover != null) { markHover(null); emit({ hover: null }); } }; doc.defaultView?.addEventListener('unit0-house', (e) => { if (e.detail?.from === '3d' && 'hover' in e.detail) markHover(e.detail.hover); if (e.detail?.active === null && e.detail?.from === 'drawer-close') { st.k = null; stopFx(); } }); floor.onclick = (e) => { const p = e.target.closest('[data-href]')?.getAttribute('data-href'); if (p) doc.defaultView?.location?.assign(p); }; $('hall-tab-pool')?.addEventListener('click', () => { if (st.side !== 'pool') { st.side = 'pool'; fxPulse = performance.now(); renderHall(doc); } }); $('hall-tab-warm')?.addEventListener('click', () => { if (st.side !== 'warm') { st.side = 'warm'; fxPulse = performance.now(); renderHall(doc); } }); }
}
