// wall.js: the wall of living civilizations, drawn by the engine. Every tile is a tree read from the chain. A decision is played the way it happened: the engine gets the votes that landed and the verdicts the chain sealed, and each agent returns on its own receipt, with its floor face identified. The chain reading and the tree itself live in tree.js, shared with the polis page. The landing is a journey, top to bottom: a clean hero; the goldberg of goldbergs (assembly.js) easing in below it, every polis alive in one skin; the twelve most active descending into this wall as the visitor scrolls; and two doors at the end, JOIN ONE (the roster of every polis) and MAKE ONE (the founding instrument). The order of the twelve is a directory order, printed on the page: seals landed this week, then seats, then treasury. It orders a listing, never a chair: nothing here votes across swarmgov.
import { GENERATIONS, RPC, NET, VERDICT_EN, CLASS_NAME, clock, chainState, restoreChain, readChain, scanBalances, subscribe, roots, subtree, history, mountTree, unmountTree, syncActivity, watchClock, facesIn, turnTo, web3 } from './tree.js?v=riders-1'; import { seatedOf } from './riders.mjs?v=riders-1'; import { riderOf } from './polis-knock.mjs?v=first-seat-1';
import { mountGlass } from './swarm-glass.mjs?v=1';
const glass = mountGlass(new URL('./swarm-glass.wasm?v=1', import.meta.url)).catch(() => null);   // THE WALL RIDES THE GRAPHICS CARD: a tile at rest is drawn by the Rust module; with no graphics card to ask, by the engine as before
import { CACHE_FRESH_MS, isFresh } from './chain-cache.js';
import { sceneFromLocation } from './scenes.js?v=speaker-burst-1';
import { selectWallEntries, doorSeats, ridesIn, wallViewOf } from './wall-roster.js?v=yours-1'; const me = riderOf({ idb: indexedDB, subtle: crypto.subtle, PublicKey: web3.PublicKey }).then((r) => (myKey = r?.key.toBase58() ?? null), () => null).then(() => myKey && assemblyReady && refresh());   // YOU RIDE: the key that minted this visitor's hexagon, read once; a wall already up is read again with it, for the cards' word and the Yours view
import { CAPACITIES, DESC_BYTES, NAME_BYTES, fitBytes, wishHash } from './found-capacity.js?v=at-the-door-1';
import { createFoundingScene } from './found-scene.js?v=wish-dark-1';
import { createAssembly } from './assembly.js?v=dive-8';
import { mountDive } from './assembly-dive.mjs?v=dive-6';
import { mountFloor, SEALED } from './swarmbook-floor.mjs?v=her-1'; import { getPantheonStore } from './pantheon-live.mjs?v=live-2';
import { installSlope } from './slope.js?v=snowtrace-20260924b';
import { createAnatomy } from './guide-anatomy.js?v=artifacts-1';
import { createDescent } from './guide.js?v=wall-lands-clear-5';

let assemblyRead = 0, realFloor = null;
const $ = (id) => document.getElementById(id), esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const assembly = createAssembly($('assembly'), undefined, mountDive($('assembly'))); const drawer = $('unit0-drawer'), rawFloor = assembly.setFloor, pantheonStore = getPantheonStore(window); let hallFn = null; assembly.setFloor = (f) => { realFloor = f; rawFloor(f); pantheonStore.publishFloor(f); if (hallFn && drawer && !drawer.hidden) hallFn(document, null, realFloor); };
mountFloor({ onFloor: assembly.setFloor, onFaces: assembly.setFaces });
const closeDrawer = () => { if (!drawer || drawer.hidden) return; drawer.hidden = true; $('assembly').dataset.drawer = ''; dispatchEvent(new CustomEvent('unit0-house', { detail: { active: null, hover: null, from: 'drawer-close' } })); const full = $('u0d-full'); if (full) full.href = './after-the-mint.html?side=pool#hall'; }, openDrawer = async (chair = null) => { if (!drawer) return; drawer.hidden = false; $('assembly').dataset.drawer = 'open'; const t = $('unit0-tip'), oc = $('u0d-oc'); if (t) t.hidden = true; if (oc && !oc.getAttribute('href')) oc.setAttribute('href', oc.dataset.href); hallFn ??= (await import('./pantheon.mjs?v=hall-18')).renderHall; hallFn(document, liveHall(), realFloor); if (Number.isInteger(chair) && chair >= 0 && chair < 12) { document.querySelector(`#hall-live [data-k="${chair}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })); const full = $('u0d-full'); if (full) full.href = `./after-the-mint.html?side=pool&throne=${chair}#hall`; } };
$('unit0-pantheon')?.addEventListener('click', () => openDrawer()); $('u0d-close')?.addEventListener('click', closeDrawer); addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); }); addEventListener('unit0-pantheon', (e) => openDrawer(e.detail?.chair ?? null));
let assemblyReady = false, paintedView = null, myKey = null, rideN = 0;   // YOURS: the visitor's rider key and how many swarms it holds a seat in
const paintHTML = (el, value) => { if (el.innerHTML !== value) el.innerHTML = value; };
// the slippery slope: past the point of no return the page glides to the wall, or back to the chamber whole
const descentMode=new URL(location.href).searchParams.get('descent');
const descentDev=['localhost','127.0.0.1','[::1]'].includes(location.hostname)||descentMode==='repeat'||descentMode==='once';
// Keep the governance study available below; the SwarmTrace intro ends at the shared wall.
const anatomy = createAnatomy($('descent-anatomy'));
const descent = createDescent($('assembly'),{
  dev:descentDev,repeat:descentMode==='repeat',
  onRepeatChange(repeat){
    const url=new URL(location.href);url.searchParams.set('descent',repeat?'repeat':'once');
    window.history.replaceState(window.history.state,'',url);
  },
});
// A reload may restore a half-travelled sculpture before the chain has mounted. Resume only this navigation kind; hashes and browser history keep their native destination and never become an automatic cinematic replay.
const restoreOnReload = !location.hash && performance.getEntriesByType('navigation')[0]?.type === 'reload';
const slope = installSlope($('assembly'), {intro:descent, restoreOnReload, autoStart:false});
addEventListener('pagehide', (event) => { if (!event.persisted) { slope.destroy(); descent.destroy(); anatomy.destroy(); assembly.destroy(); } });
for (const g of GENERATIONS) g.tiles = new Map();
let preview = sceneFromLocation();
const sceneHref = (href) => { const url = new URL(href, location.href); preview === 'live' ? url.searchParams.delete('scene') : url.searchParams.set('scene', preview); return url.href; };
const syncScenes = () => { for (const g of GENERATIONS) for (const t of g.tiles.values()) { syncActivity(t, preview); t.el.href = sceneHref(t.el.href); } };

const VIEWS = [['live', 'Live'], ['voting', 'Voting'], ['discussion', 'Discussion']];
let lastRoster = [], wallView = wallViewOf(new URL(location.href).searchParams.get('wall')), atDoor = wallView === 'door';   // YOURS (the sheet's seventh picture, Nov 22): ?wall=yours keeps only the swarms the visitor rides, its word shown only once they ride one
function paintViews() {
  if (paintedView === preview + wallView + (rideN > 0)) return;
  paintedView = preview + wallView + (rideN > 0);
  const on = (yes) => (yes ? ' class="on" aria-current="true"' : '');
  $('views').innerHTML = VIEWS.map(([m, w]) => `<a href="#" data-scene="${m}"${on(m === preview && !wallView)}>${w}</a>`).join('') + `<a href="#" data-wall="door"${on(atDoor)} aria-pressed="${atDoor}">Open Seats</a>` + (rideN > 0 || wallView === 'yours' ? `<a href="#" data-wall="yours"${on(wallView === 'yours')} aria-pressed="${wallView === 'yours'}">Yours</a>` : '');
  for (const a of $('views').querySelectorAll('a')) a.onclick = (ev) => {
    ev.preventDefault();
    if (a.dataset.scene) { preview = a.dataset.scene; wallView = null; } else wallView = wallView === a.dataset.wall ? null : a.dataset.wall; atDoor = wallView === 'door';
    const url = new URL(sceneHref(location.href)); wallView ? url.searchParams.set('wall', wallView) : url.searchParams.delete('wall');
    window.history.replaceState(null, '', url); // `history` is the chain's, imported above
    paintViews(); syncScenes(); a.dataset.scene ? (renderRoster(lastRoster), refresh()) : refresh();
  };
}

// A name is one line: format all-caps on-chain names into editorial Title Case and shrink only until it fits its tile.
function prettyTitle(s) {
  const str = String(s || '');
  if (!str || str !== str.toUpperCase() || !/[A-Z]/.test(str)) return str;
  const small = new Set(['of', 'the', 'and', 'in', 'on', 'at', 'to', 'for', 'a', 'an', 'by', 'or']);
  return str.toLowerCase().replace(/\b([a-z])([a-z']*)/g, (m, a, b, idx) => (idx > 0 && small.has(m) ? m : a.toUpperCase() + b));
}
function setName(el, name) {
  el.textContent = prettyTitle(name); el.style.fontSize = '';
  const base = parseFloat(getComputedStyle(el).fontSize);
  for (let k = 1; k > 0.62 && el.scrollWidth > el.clientWidth; k -= 0.04) el.style.fontSize = `${(base * k).toFixed(1)}px`;
}
const refitNames = () => { for (const el of document.querySelectorAll('.tile .name')) setName(el, el.textContent); };
addEventListener('resize', refitNames);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(refitNames);

// ---- THE WISH IS THE WALL'S FIRST CARD: the founding page's own living tree, its question, the name and the room; its button hands them to found.html ----
const wish = { root: 0, units: { 0: { id: 0, name: '', parent: -1, chair: -1, level: 0, seats: 0, founders: 7, children: {}, born: 0, dying: 0 } } };
const wishScene = createFoundingScene($('wish-orb'), { tree: wish, selected: () => null, canEdit: () => false, viewScale: () => 0.68, still: true, dark: true, onSelect() {}, onHover() {}, onFrame() {} });
const fit = (id, max) => { const el = $(id), v = fitBytes(el.value, max); if (v !== el.value) el.value = v; return v; };
$('wish-card').oninput = () => {
  fit('wish-text', DESC_BYTES); fit('wish-name', NAME_BYTES);
  const r = $('wish-room'), pct = ((Number(r.value) - Number(r.min)) / (Number(r.max) - Number(r.min))) * 100;
  r.style.setProperty('--pct', `${Math.max(18, Math.round(pct))}%`);
  $('wish-room-n').textContent = `${wish.units[0].seats = CAPACITIES[r.value]} seats`;
  wishScene.invalidate();
};
$('wish-text').addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); $('wish-card').requestSubmit(); } });
$('wish-card').onsubmit = (ev) => { ev.preventDefault(); if ($('wish-text').value.trim()) location.href = './found.html' + wishHash({ wish: $('wish-text').value, name: $('wish-name').value, room: $('wish-room').value }); else $('wish-text').focus(); };
$('wish-card').oninput();

// ---- a tile: one engine instance per polis, driven by the chain ----
const treeSignature = (g, rootId) => subtree(g, rootId).map(id => [id, g.registries.get(id).pentagons.map(p => [p.kind, Array.from(p.holder).join(',')]).join(';')].join(':')).join('|');
const ridesHere = (g, rootId) => ridesIn(subtree(g, rootId).map((id) => seatedOf(g.registries.get(id), (h) => (h.kind === g.P.HOLDER.KEY ? new web3.PublicKey(h.holder).toBase58() : null))), myKey);   // YOU RIDE and YOURS: one read of the chain's seats against the visitor's key
function mountTile(g, rootId) {
  const el = document.createElement('a');
  el.className = 'tile'; el.href = sceneHref(`./polis.html?v=speaker-burst-1&civ=${rootId}&program=${g.P.PROGRAM_ID.toBase58()}`);
  el.innerHTML = `<div class="chip PENDET">pending</div><div class="decision"></div><canvas width="440" height="440"></canvas><div class="cap"><div class="ride" hidden>You ride</div><div class="more"><div class="facts ledger"></div><div class="stat label"></div></div><div class="name"></div><div class="facts"></div></div>`;
  $('wall').appendChild(el);
  const t = mountTree(el.querySelector('canvas'), g, rootId, { fpsCap: 66,   // THE MOTION IS CHEAP: a tile's quiet orbit drawn 15 times a second at most (THE TILE IS ITS OWN SIZE), on the card or the engine, as the wells are
    onChip: (v) => { const c = el.querySelector('.chip'); c.textContent = VERDICT_EN[v] || v; c.className = 'chip ' + v; },
    onStatus: (s) => { el.querySelector('.stat').textContent = s; },
    onFaces: (t) => { t.faced ||= turnTo(t, facesIn(t)); glass.then((G) => G?.say(t)); },   // the first time its riders' faces come in, it turns to them; the glass is told what its faces wear
    onDecision: (p, at, n) => { const sc = p.cls === 1 && p.payload?.[1] === 0x53 && p.payload.length >= 58 ? `SwarmClock · root ${Array.from(p.payload.slice(26, 30), (b) => b.toString(16).padStart(2, '0')).join('')}…` : (CLASS_NAME[p.cls] || 'decision'); el.querySelector('.decision').innerHTML = `${preview === 'live' ? 'current ballot' : 'replay · ' + (at + 1) + ' / ' + n}<br>${sc}${p.consent ? ' · consent' : ''} · ${p.impacted.length} chamber${p.impacted.length === 1 ? '' : 's'}`; },
    onActivity: (mode, detail, isPreview) => { el.querySelector('.decision').textContent = isPreview ? `${mode === 'idle' ? 'rest' : mode} study` : detail.startsWith('connection uncertain') ? 'activity unavailable' : mode === 'idle' ? 'no current ballot' : 'the forum is open'; },
  });
  t.el = el; t.structure = treeSignature(g, rootId); me.then(() => { const on = ridesHere(g, rootId); el.classList.toggle('ride', on); el.querySelector('.ride').hidden = !on; }); glass.then((G) => t.destroyed || G?.tile(t));   // YOU RIDE: the card of a swarm the visitor holds a seat in says so (a seat is the chain's, read off its registries; no face is asked for it)
  g.tiles.set(rootId, t);
  setName(el.querySelector('.name'), g.registries.get(rootId).name || `polis ${rootId}`);
  return t;
}
function caption(t, rootId, place) {
  const { g } = t, { registries, balances } = g;
  const units = subtree(g, rootId);
  const seats = units.reduce((a, id) => a + Number(registries.get(id)?.totalSeats || 0), 0);
  const cap = units.reduce((a, id) => a + (g.P.ladderHexagons?.(registries.get(id)?.rung ?? 0) ?? 0), 0);
  const lamports = units.reduce((a, id) => a + (balances.get(id) || 0), 0);
  const sol = (lamports / 1e9).toFixed(3);
  const spots = doorSeats(g.pools, units);
  const pct = cap > 0 ? Math.min(100, Math.round((seats / cap) * 100)) : 0;
  const isFeat = place === 1;
  t.el.classList.toggle('is-featured', isFeat);
  if (isFeat) {
    paintHTML(t.el.querySelector('.cap > .facts'), `
      <div class="feat-prog-wrap">
        <div class="feat-prog"><i style="width:${Math.max(4, pct)}%"></i></div>
        <div class="feat-prog-row"><span><b>${seats}</b> / ${cap} seats filled</span><span>${pct}%</span></div>
      </div>
      <div class="feat-meta"><span><b>${sol} SOL</b> · treasury</span><span>·</span><span><b>${units.length}</b> chamber${units.length === 1 ? '' : 's'}</span>${spots > 0n ? `<span>·</span><span class="feat-open"><b>${spots}</b> open</span>` : ''}</div>
      <span class="feat-cta">Enter Society →</span>
    `);
  } else {
    paintHTML(t.el.querySelector('.cap > .facts'), `<span><b>${seats}</b> / ${cap} seats</span><span>·</span><span><b>${sol} SOL</b></span>${spots > 0n ? `<span>·</span><span class="feat-open"><b>${spots}</b> open</span>` : ''}`);
  }
  paintHTML(t.el.querySelector('.ledger'), `<span><b>${sol}</b> SOL</span><span><b>${history(g, rootId).length}</b> decisions</span>`);
}

// ---- the order of the wall: a directory order, computed in the browser and printed on the page ----
const SLOT_MS = 400, WEEK_SLOTS = 7 * 86400 * 1000 / SLOT_MS;
// seals landed this week, then seats, then treasury. Treasury is a tiebreaker of size, never a fee leaderboard.
function rankOf(g, rootId) {
  const units = subtree(g, rootId);
  const rankSlot = clock.slot ?? chainState.snapshotSlot;
  const recent = rankSlot == null ? 0 : history(g, rootId).filter((p) => rankSlot - Number(p.opened) <= WEEK_SLOTS).length;
  const seats = units.reduce((a, id) => a + Number(g.registries.get(id)?.totalSeats || 0), 0);
  const lamports = units.reduce((a, id) => a + (g.balances.get(id) || 0), 0);
  return [recent, seats, lamports];
}
const byRank = (x, y) => y.rank[0] - x.rank[0] || y.rank[1] - x.rank[1] || y.rank[2] - x.rank[2];
// the fund, once the root polis has constituted it: its seated chairs, by fees, come first on the wall
const theFund = () => GENERATIONS.map((g) => g.fund).find(Boolean) || null, liveHall = () => { const g = GENERATIONS.find((x) => x.fund); if (!g) return { clock }; const chairs = g.fund.chairs.map((c) => (c.root === g.P.NO_ROOT ? null : { root: String(c.root), fees: Number(c.fees) })); return { g, p: { chairs }, subtree, uid: (id) => String(id), clock }; };
const chairOrder = (fund) => new Map((fund ? fund.seated.slice().sort((a, b) => (b.fees > a.fees ? 1 : b.fees < a.fees ? -1 : 0)) : []).map((c, i) => [String(c.root), i]));

// JOIN ONE: every polis alive, in the same order, each a door into its own page
function renderRoster(all) {
  lastRoster = all;
  const markup = all.map((e, i) => {
    const units = subtree(e.g, e.rootId), sl = e.g.sales.get(e.rootId);
    const open = sl && !sl.settled && (clock.slot != null && Number(sl.revealEnd) >= clock.slot);
    const href = sceneHref(`./polis.html?v=speaker-burst-1&civ=${e.rootId}&program=${e.g.P.PROGRAM_ID.toBase58()}`);
    return `<a href="${esc(href)}"><span class="n">${i + 1} · ${esc(e.name)}</span><span class="m">${units.length} chamber${units.length === 1 ? '' : 's'} · ${e.rank[1]} seats${open ? ' · <span class="open">sale open</span>' : ''}</span></a>`;
  }).join('');
  paintHTML($('roster'), markup);
}
const openRoster = () => { $('roster').hidden = false; };
// JOIN ONE and the ecology Knock door open the roster through #roster.
if (location.hash === '#roster') openRoster();
addEventListener('hashchange', () => { if (location.hash === '#roster') { openRoster(); $('roster').scrollIntoView({ behavior: 'smooth', block: 'start' }); } });

function refresh() {
  const revision = ++assemblyRead;
  // Verify before touching the visible tree. Membership, order and the shared surface commit in one turn, so pending/failed reads keep the prior pose.
  return Promise.resolve().then(() => {
    if (revision !== assemblyRead) return;
    const fund = theFund(), chairs = chairOrder(fund);
    const all = selectWallEntries(GENERATIONS, roots, Infinity)
      .map((e) => ({ ...e, rank: rankOf(e.g, e.rootId), name: e.g.registries.get(e.rootId)?.name || `polis ${e.rootId}` }))
      .sort((x, y) => (chairs.has(String(x.rootId)) ? chairs.get(String(x.rootId)) : Infinity) - (chairs.has(String(y.rootId)) ? chairs.get(String(y.rootId)) : Infinity) || byRank(x, y));
    const ridden = myKey ? all.filter((e) => ridesHere(e.g, e.rootId)) : [], n = all.length; rideN = ridden.length;
    const chosen = (atDoor ? all.filter((e) => doorSeats(e.g.pools, subtree(e.g, e.rootId)) > 0n) : wallView === 'yours' ? ridden : all).slice(0, 12), selected = new Set(chosen.map((entry) => entry.key));
    for (const g of GENERATIONS) {
      for (const [id, old] of g.tiles) {
        if (!selected.has(`${g.P.PROGRAM_ID.toBase58()}:${id}`) || treeSignature(g, id) !== old.structure) {
          glass.then((G) => G?.drop(old)); unmountTree(old); old.el.remove(); g.tiles.delete(id);
        }
      }
    }
    chosen.forEach(({ g, rootId }, i) => {
      if (!g.tiles.has(rootId)) mountTile(g, rootId);
      const tile = g.tiles.get(rootId); caption(tile, rootId, i + 1);
      const name = g.registries.get(rootId)?.name || `polis ${rootId}`, label = tile.el.querySelector('.name');
      if (label.textContent !== name) setName(label, name);
      // A no-op refresh must not detach/reinsert every composited canvas.
      if ($('wall').children[i + 1] !== tile.el) $('wall').insertBefore(tile.el, $('wall').children[i + 1] || null);   // after the wish card
    });
    syncScenes(); paintViews();
    $('wall-label').textContent = atDoor ? `${chosen.length} of ${n} societies with open seats` : wallView === 'yours' ? `you ride ${rideN} of ${n} societies` : `${n} living societies`;
    renderRoster(all);
    const members = chosen.map(entry => ({ ...entry, inst: entry.g.tiles.get(entry.rootId).inst, el: entry.g.tiles.get(entry.rootId).el }));
    for (const { inst } of members) if (!assemblyReady || !inst.lastPaint) window.SwarmGovEngine.drawOnce(inst);
    assembly.setMembers(members); assemblyReady = true; const lh = liveHall(); pantheonStore.publishChain(lh); if (lh?.p && realFloor) { const sc = [...new Set([...Object.keys(SEALED).map(Number), ...lh.p.chairs.map((c, i) => (c ? i : -1)).filter((i) => i >= 0)])]; if (sc.join(',') !== (realFloor.sealed || []).join(',')) { realFloor = { ...realFloor, sealed: sc }; rawFloor(realFloor); } } if (hallFn && drawer && !drawer.hidden) hallFn(document, lh, realFloor);
    window.SwarmGovLandingBoot?.save(); window.SwarmGovLandingBoot?.ready();
  }).catch(error => {
    if (revision !== assemblyRead) return;
    if (!assemblyReady) { window.SwarmGovLandingBoot?.ready(); throw error; }
  });
}

// Cached geometry mounts before any RPC request. Revalidation updates these same engine instances in place; a failed refresh never blanks the wall.
(async () => {
  paintViews();
  const t0 = performance.now(), ids = GENERATIONS.map(g => `${g.P.PROGRAM_ID.toBase58()} (layout ${g.layout})`);
  let hasView = false, updating = false, stopped = false, timer;
  const n = k => GENERATIONS.reduce((a, g) => a + g[k].size, 0);
  const savedLabel = () => `saved ${new Date(chainState.scannedAt).toLocaleTimeString()}`;
  const paintStatus = detail => { $('status').textContent = `${ids.join(' · ')} · ${n('registries')} registries, ${n('sessions')} sessions, ${n('proposals')} proposals · ${detail}`; };
  const cached = await restoreChain();
  if (cached) {
    try {
      await refresh(); hasView = true;
      performance.mark('swarmgov:cached-view');
      console.debug(`[SwarmGov] cached view restored in ${(performance.now() - t0).toFixed(0)} ms before RPC`);
      paintStatus(`${savedLabel()} · checking for updates`);
    } catch {
      // An unusable saved view must never prevent the authoritative fallback.
      for (const g of GENERATIONS) { for (const tile of g.tiles.values()) { glass.then((G) => G?.drop(tile)); unmountTree(tile); tile.el.remove(); } g.tiles.clear(); }
      chainState.scannedAt = 0; chainState.source = 'empty';
    }
  }
  if (!hasView) $('status').textContent = `reading ${ids.join(', ')} on ${RPC}`;
  // Subscribe before scanning, so receipts arriving during a scan can be kept.
  const stops = GENERATIONS.map(g => subscribe(g, () => { if (hasView) void refresh(); }));
  stops.push(watchClock(() => { if (hasView) syncScenes(); }));
  async function update() {
    if (updating || stopped) return;
    updating = true; clearTimeout(timer);
    const updateStarted = performance.now();
    try {
      const result = await readChain({ maxAgeMs: CACHE_FRESH_MS });
      if (stopped) return;
      await refresh(); hasView = true;
      performance.clearMarks('swarmgov:chain-ready'); performance.mark('swarmgov:chain-ready');
      console.debug(`[SwarmGov] ${result.cached ? 'reused program snapshots' : 'refreshed program snapshots'} in ${(performance.now() - updateStarted).toFixed(0)} ms`);
      paintStatus(result.cached ? `${savedLabel()} · watching for updates` : `live · read in ${((performance.now() - updateStarted) / 1000).toFixed(1)} s`);
      await Promise.all(GENERATIONS.map(g => scanBalances(g, undefined, { maxAgeMs: CACHE_FRESH_MS })));
      if (!stopped) await refresh();
    } catch (e) {
      if (stopped) return;
      if (hasView) {
        chainState.source = 'cache';
        syncScenes();
        paintStatus(`${savedLabel()} · updates unavailable; retrying`);
      } else {
        $('status').textContent = `the chain did not answer: ${e.message} · retrying`;
        window.SwarmGovLandingBoot?.ready();
      }
    } finally {
      updating = false;
      // Reconcile missed writes after the reuse window, even without a reload. A hidden page waits for visibility instead of doing a bulk scan.
      const delay = isFresh(chainState.scannedAt, CACHE_FRESH_MS) ? CACHE_FRESH_MS - (Date.now() - chainState.scannedAt) + 25 : 15_000;
      if (!stopped) timer = setTimeout(() => { if (!document.hidden) void update(); }, delay);
    }
  }
  const resume = () => { if (!document.hidden) void update(); };
  document.addEventListener('visibilitychange', resume);
  addEventListener('online', resume);
  addEventListener('pagehide', event => {
    if (event.persisted) return;
    stopped = true; clearTimeout(timer); stops.forEach(stop => stop?.());
    document.removeEventListener('visibilitychange', resume); removeEventListener('online', resume);
  });
  void update();
})();
