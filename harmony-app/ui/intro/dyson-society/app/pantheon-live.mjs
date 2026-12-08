// pantheon-live.mjs · UNIFIED REAL-TIME SOLANA PANTHEON SINGLETON: one shared state & subscription bridge for every Pantheon view (Societies drawer + Stake hall), aligning hex floor seats, 12 zodiac thrones, Fund vault balance, and Solana epoch clock from the live chain.
export const EPOCH_SLOTS = 432000;
export const SLOT_SECONDS = 0.4;

/** pantheonSnapshot(raw): pure normalization of live Solana chain + optional rider floor into one canonical Pantheon model, at `now` (ms). */
export function pantheonSnapshot({ g = null, p = null, subtree = null, uid = (id) => String(id), clock = null, floor = null, now = Date.now() } = {}) {
  const P = g?.P ?? null;
  const chairs = p?.chairs ?? Array(12).fill(null);
  const units = g && subtree ? subtree(g, '0') : [];
  const chainSeats = units.reduce((n, id) => n + Number(g.registries.get(id)?.totalSeats || 0), 0);
  const chainCap = P ? units.reduce((n, id) => n + (P.ladderHexagons?.(g.registries.get(id)?.rung || 0) || 0), 0) : 0;
  const heldRiders = floor?.held ?? [];
  const seats = Math.max(chainSeats, heldRiders.length);
  const capacity = Math.max(chainCap || 0, floor?.capacity || 0) || 30;
  const seatedCount = chairs.filter(Boolean).length;
  const litHouses = chairs.map((c, i) => (c || i === 2 ? i : -1)).filter((i) => i >= 0);
  const vaultLamports = g?.fund ? Number(g.fund.totalIn - g.fund.totalOut) : null;
  const vaultSol = vaultLamports != null ? `${(vaultLamports / 1e9).toFixed(4).replace(/\.?0+$/, '')} SOL` : null;
  const hasSlot = Number.isFinite(clock?.slot);
  let epoch = null, epochPct = null, rebaseSec = null;   // THE HALL SHOWS WHAT THE CHAIN HOLDS (Nov 27 2026): with no slot read the epoch is unknown and the hall says so; the page's own clock counted one down here
  if (hasSlot) {
    const elapsedSlots = (now - (clock.updated || now)) / (SLOT_SECONDS * 1000);
    const curSlot = clock.slot + Math.max(0, elapsedSlots);
    const inEp = curSlot % EPOCH_SLOTS;
    epoch = Math.floor(curSlot / EPOCH_SLOTS);
    epochPct = (inEp / EPOCH_SLOTS) * 100;
    rebaseSec = Math.max(0, (EPOCH_SLOTS - inEp) * SLOT_SECONDS);
  }
  return {
    g, p, P, subtree, uid, chairs, clock, floor,
    chainSeats, chainCap, heldRiders, seats, capacity,
    seatedCount, litHouses, vaultLamports, vaultSol,
    epoch, epochPct, rebaseSec, hasChain: Boolean(g),
  };
}

/** getPantheonStore(win): page-wide singleton holding live Solana chain state, floor riders and the slot clock (each view draws after it publishes; nothing listened, so no listeners are kept). */
export function getPantheonStore(win = typeof window !== 'undefined' ? window : globalThis) {
  if (win.__swarmbookPantheon) return win.__swarmbookPantheon;
  const raw = { g: null, p: null, subtree: null, uid: (id) => String(id), clock: null, floor: null };
  let wiredChain = false;
  const store = {
    get: () => pantheonSnapshot(raw),
    publishChain(next) {
      if (!next) return store.get();
      if ('g' in next) raw.g = next.g;
      if ('p' in next) raw.p = next.p;
      if ('subtree' in next && next.subtree) raw.subtree = next.subtree;
      if ('uid' in next && next.uid) raw.uid = next.uid;
      if ('clock' in next && next.clock) raw.clock = next.clock;
      return store.get();
    },
    publishFloor(floor) {
      if (floor) raw.floor = floor;
      return store.get();
    },
    /** attachRealtime({ generations, subscribe, clock, onRefresh }): binds the chain's account pushes once a page (the program's own subscription; NOTHING AT REST COSTS ANYTHING, Nov 27 2026: no poll of the slot, the count runs on from the last read). */
    attachRealtime({ generations = [], subscribe, clock, onRefresh } = {}) {
      if (clock) raw.clock = clock;
      if (wiredChain || typeof subscribe !== 'function') return;
      wiredChain = true;
      for (const g of generations) subscribe(g, () => { onRefresh?.(); });
    },
  };
  return (win.__swarmbookPantheon = store);
}
