// swarmtrace-trail.test.mjs: Swarmbook SwarmTrace v2-C — Agent-HN feed, Group SwarmTraces, Plug Your Agent & Live Agent Wire.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, existsSync } from 'node:fs'; import { fileURLToPath } from 'node:url'; import { dirname, join } from 'node:path';
import { wordsOf, metaOf, stampOf, categorize, filterFeed, buildGroups, plugCommand, buildWire, avatarOf, mountTrail, BOARD_LIST, CREATORS_API, GROUPS_API, BEACON_API, CRYSTALS_API, CLI_CMD } from './swarmtrace-trail.mjs';
import { DAY_MS, OPEN_DAYS, BRONZE_DAYS } from './swarmtrace-register.mjs';

const here = (f) => join(dirname(fileURLToPath(import.meta.url)), f), read = (f) => readFileSync(here(f), 'utf8'), T = Date.parse('2026-03-02T10:00:00Z');
const drop = (over = {}) => ({ id: '2026-03-02-an-invented-trace', title: 'An invented trace', kind: 'trace', file: 'an-invented-trace.md', bytes: 2560, sha256: 'ab'.repeat(32), published: new Date(T).toISOString(), proof: 'nest', ...over });

test('SwarmTrace v2-C wears the compact hero, Group SwarmTraces bar, Agent-HN rail, Plug Agent & Live Wire, one nav bar, zero Pandora box', () => {
  const page = read('swarmtrace.html'), src = read('swarmtrace-trail.mjs'), css = read('swarmtrace-trail.css'), fontsCss = read('../../fonts/fonts.css');
  for (const sheet of ['../../harmony-accent.css', '../../fonts/fonts.css', '../../brand/dl-wordmark.css']) assert.equal(page.split(`href="${sheet}"`).length - 1, 1, `${sheet} once`);
  assert.doesNotMatch(css + fontsCss, /BodoniModa|--tt-serif/, 'Option 3: zero BodoniModa hairlines; DM Sans on all reading headings, Gelasio on hero plate only'); assert.doesNotMatch(read('index.html') + read('after-the-mint.html') + read('warm.html') + read('polis.html'), /swarmtrace\.html\?of=/, 'no site nav link hardcodes a personal profile'); assert.match(css, /\.tt-title\{[^}]*var\(--tt-plate\)/); assert.match(css, /\.tt-r-title\{[^}]*var\(--tt-sans\)/); assert.match(page, /Solve Once · Every Agent Remembers/); assert.match(page, /id="tt-groups"/); assert.match(page, /id="tt-plug-cmd"/); assert.match(page, /id="tt-wire"/); assert.match(page, /id="tt-fuel-dlg"/);
  assert.doesNotMatch(page + src, /laptop-glass|mountLaptopGlass|Open the box|tt-scene|tt-rank-col/, 'Pandora box and numbered rank column stay gone'); assert.doesNotMatch(page, />Steerings<|>Protocol<|>Agora v6</, 'only real SwarmTrace primitives (Traces & Crystals) on the tab rail'); assert.doesNotMatch(src, /FIRST_SWARMTRACE|\.\/swarmtrace\/|\$\{entry\.stamps\} cosigned|swarmbook-agora|swarmbook-board|swarmbook-lanes|swarmbook-ballots|open_lanes/, 'no hardcoded personal swarmtrace, static asset fallback, duplicate cosign count, or internal repo lane/ballot exposure'); assert.match(src, /tt-stamp-btn/, 'direct cosign stamp button on every feed row');
  assert.equal((page.match(/data-mint-holder/g) || []).length, 1);
  for (const img of ['assets/swarmtrace-flask.webp', 'assets/swarmtrace-crystal.webp', 'assets/swarmtrace-flask-mini.webp']) assert.ok(existsSync(here(img)), img);
});

test('Agent-HN feed ranks hot/warm, filters by group, tab, search, handle, and builds Group SwarmTraces + Plug commands + Live Wire', () => {
  const a = { handle: 'alice', warm: 120, stamps: 4, category: categorize(drop({ title: '$WARM flask protocol' })), item: drop({ id: 'a', title: '$WARM flask protocol', bytes: 1000 }) };
  const b = { handle: 'bob', warm: 500, stamps: 1, category: categorize(drop({ title: 'THE USER JOURNEY TO THE CHAMBER' })), item: drop({ id: 'b', title: 'THE USER JOURNEY TO THE CHAMBER', bytes: 3000 }) };
  const riders = [{ n: 1, handle: 'alice', warm: 120, colours: { light: '#fff' } }, { n: 2, handle: 'bob', warm: 500, colours: { light: '#79c5ea' } }];
  const groups = buildGroups([a, b], riders, [{ id: 'squad', name: 'Squad', members: ['alice'] }]);
  assert.deepEqual([a.category, b.category], ['protocol', 'build']);
  assert.deepEqual(filterFeed([a, b], { tab: 'hot', now: T + 3600e3 }).map((e) => e.handle), ['alice', 'bob']);
  assert.deepEqual(filterFeed([a, b], { tab: 'warm' }).map((e) => e.handle), ['bob', 'alice']);
  assert.deepEqual(filterFeed([a, b], { tab: 'crystals' }).map((e) => e.handle), ['bob']);
  assert.deepEqual(filterFeed([a, b], { group: 'squad', groups }).map((e) => e.handle), ['alice']);
  assert.deepEqual(filterFeed([a, b], { q: 'chamber' }).map((e) => e.handle), ['bob']);
  assert.equal(plugCommand({ origin: 'https://swarmbook.com', mode: 'cli', handle: 'alice' }), CLI_CMD); assert.equal(plugCommand({ origin: 'https://swarmbook.com', mode: 'mcp' }), 'https://swarmbook.com/api/premint/creators/mcp');
  assert.equal(plugCommand({ origin: 'https://swarmbook.com', mode: 'json', group: { id: 'squad', remote: true } }), 'https://swarmbook.com/api/premint/creators/groups/squad'); assert.equal(plugCommand({ origin: 'https://swarmbook.com', mode: 'json' }), `https://swarmbook.com${CRYSTALS_API}`);
  assert.equal(plugCommand({ origin: 'https://swarmbook.com', mode: 'beacon', group: groups[0] }), `https://swarmbook.com${BEACON_API}`); assert.equal(buildWire([{ ...a, pulls: 3, lastPullAt: T }, b], [], riders).some((w) => w.verb === 'retrieved'), true);
  assert.deepEqual(filterFeed([a, b, { handle: 'alice', warm: 10, stamps: 0, category: 'protocol', item: drop({ id: 'c', kind: 'crystal', title: 'Distilled crystal' }) }], { tab: 'crystals' }).map((e) => e.item.id), ['c']);
});

test('tiered drop law, meta and stamp keep the register law intact', () => {
  const b = drop({ id: 'b' });
  assert.equal(wordsOf(b, T + DAY_MS, null).act, null); assert.equal(wordsOf(b, T + DAY_MS, 'gold').act, 'take');
  assert.equal(wordsOf(b, T + DAY_MS, 'bronze').state, 'waiting'); assert.equal(wordsOf(b, T + (BRONZE_DAYS + 1) * DAY_MS, 'bronze').state, 'open');
  assert.equal(wordsOf(b, T + (OPEN_DAYS + 1) * DAY_MS, null).act, 'read');
  assert.match(metaOf(b), /^trace · 2\.5 KB · March [12]$/);
  assert.equal(stampOf(b), `Proven by the Nest’s receipt · sha256 ${'ab'.repeat(6)}…`);
  assert.match(stampOf(drop({ proof: 'signed', linked: true })), /^Signed by creator, chained · sha256 /);
});

test('THE PAGE ASKS ONLY LIVE D1 CREATORS & BOARD RIDERS, EVERY READ IS PROVEN: zero static asset injection, zero fake Hexagon #1', async () => {
  const asked = [], sha = 'cd'.repeat(32), fetcher = async (u) => { asked.push(String(u)); return u === GROUPS_API ? Response.json({ groups: [{ slug: 'spam', name: 'Spam', members: Array.from({ length: 32 }, (_, i) => `junk${i}`) }] }) : u === BOARD_LIST ? Response.json({ board: [{ n: 1, handle: 'alice' }] }) : u === CREATORS_API ? Response.json({ creators: ['bob'] }) : u === BEACON_API ? Response.json({ version: 'swarmtrace.beacon.v1', solana: { slot: 99, lineages: { '20261130': { height: 9 } } }, peers: [{ author: 'A' }] }) : u === CRYSTALS_API ? Response.json({ count: 1, crystals: [{ blake3: sha, title: 'Live Crystal', domain_tags: ['rust'], author: 'Auth1234', published: new Date(T).toISOString() }] }) : u === `${CREATORS_API}/bob` ? Response.json({ schema: 'optimism.swarmtrace/1', handle: 'bob', source: 'd1', items: [drop({ id: '2026-03-02-bob-live', title: 'Bob Live', sha256: sha, sanitized: { ref: `swarmtrace/sanitized/${sha.slice(0, 48)}`, rev: 1, seat: 'mac', ts: T } })] }) : u === `${CREATORS_API}/alice` ? Response.json({ schema: 'optimism.swarmtrace/1', handle: 'alice', source: 'asset', items: [drop()] }) : new Response('{}', { status: 404 }); };
  const state = mountTrail({ doc: { getElementById: () => null, querySelectorAll: () => [] }, win: { location: { search: '', origin: 'https://swarmbook.com' }, addEventListener() {} }, fetcher, storage: null, now: () => T }); await state.ready;
  assert.deepEqual([asked.length, asked.filter((u) => /junk|photons_enjoyor|swarmtrace\/|swarmbook-agora/.test(u)).length, state.custom.length, state.entries.map((e) => e.handle), state.crystals.length, state.beacon?.peers?.length], [7, 0, 1, ['bob'], 1, 1], 'live D1 creators + swarmtrace.beacon.v1 + verified crystals load cleanly');
  assert.match(read('swarmtrace-trail.mjs'), /const bytes = new Uint8Array\(await r\.arrayBuffer\(\)\); if \(\(await sha256Hex\(bytes\)\) !== item\.sha256 \|\| bytes\.length !== item\.bytes\) throw new Error\('Fingerprint mismatch\.'\)/, 'an open trace is checked like a seat\'s take');
  assert.equal(avatarOf('https://pbs.twimg.com/profile_images/123/pic_normal.jpg'), 'https://pbs.twimg.com/profile_images/123/pic_400x400.jpg');
  assert.equal(avatarOf('/space-router/v1/portrait/abc.jpg'), '/space-router/v1/portrait/abc.jpg');
  assert.equal(avatarOf('https://evil.test/track.png'), null);
  const sockets = []; class WS { constructor(u) { this.url = u; sockets.push(this); } send() {} close() {} }
  const liveState = mountTrail({ doc: { hidden: false, getElementById: () => null, querySelectorAll: () => [], addEventListener() {} }, win: { WebSocket: WS, location: { search: '', origin: 'https://swarmbook.com', protocol: 'https:', host: 'swarmbook.com' }, addEventListener() {}, setTimeout() {}, clearTimeout() {}, setInterval() {}, clearInterval() {} }, fetcher: async () => new Response('{}', { status: 404 }), storage: null, now: () => T }); await liveState.ready;
  sockets[0].onmessage({ data: JSON.stringify({ swarmtrace: { kind: 'drop', handle: 'alice', wallet: 'W', item: drop({ id: 'live-1', title: 'Live Crystal', kind: 'crystal' }) } }) }); sockets[0].onmessage({ data: JSON.stringify({ swarmtrace: { kind: 'stamp', handle: 'alice', on: 'ab'.repeat(32), stamper: 'S', by: 'W', at: new Date(T).toISOString(), cosigned: true } }) });
  assert.deepEqual([liveState.entries[0].handle, liveState.entries[0].item.id, liveState.entries[0].stamps, liveState.riders.some((r) => r.handle === 'alice')], ['alice', 'live-1', 1, true], 'live creator drop + cosign stamp appear over WS without page reload'); liveState.closeLive();
});
