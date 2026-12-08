// worker/ride-invite.test.mjs: Unit tests for /r/<code> dynamic OG card + real 3/12 -> 4/12 D1 attribution.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { d1 } from './d1-on-sqlite.mjs';
import { rideInviteDoor, RIDE_INVITE_PATH, RIDE_INVITE_CLAIM_PATH } from './ride-invite.mjs';
import { agoraDoor, FUNNEL_PATH } from './space-router-agora.mjs';

const PNG_1X1 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

function makeEnv() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync(new URL('./migrations/0009_her_births.sql', import.meta.url), 'utf8'));
  sqlite.exec(readFileSync(new URL('./migrations/0039_agora_guest_and_funnel.sql', import.meta.url), 'utf8'));
  const store = new Map();
  const VAULT = {
    async put(key, val, opts) { store.set(key, { val, opts }); },
    async get(key) {
      const hit = store.get(key);
      if (!hit) return null;
      return {
        body: hit.val,
        httpMetadata: hit.opts?.httpMetadata,
        async json() { return JSON.parse(String(hit.val)); },
      };
    },
    async head(key) { return store.has(key) ? { key } : null; },
  };
  return { DB: d1(sqlite), VAULT, store };
}

test('ride-invite: registers /r/<code> + OG PNG, serves dynamic OG tags, attributes friend 3/12 -> 4/12, blocks self-ref & dupes', async () => {
  const env = makeEnv();
  const door = rideInviteDoor({ clock: () => 1795800000 });
  const origin = 'https://swarmbook.com';
  const CODE_A = '23456789AB';
  const CODE_B = 'CDEFGHJKMN';
  const frag = '#her=1.E5C267.F4EFE6.2B58C8.E5C267.9EF87A.FF7733.v.star.0.-.23456789AB';

  // 1. Register sharer A with custom 1200x630 PNG OG card
  const regRes = await door(
    new Request(`${origin}${RIDE_INVITE_PATH}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin },
      body: JSON.stringify({ code: CODE_A, fragment: frag, ogPng: PNG_1X1 }),
    }),
    env,
    new URL(`${origin}${RIDE_INVITE_PATH}`),
  );
  assert.equal(regRes.status, 200);
  const regJson = await regRes.json();
  assert.deepEqual([regJson.ok, regJson.born, regJson.pentagons, regJson.nextSlot, regJson.url], [true, 0, 3, 4, `${origin}/r/${CODE_A}`]);

  // 2. GET /r/<CODE_A> renders dynamic OG meta tags + redirects to ?ride&inv=CODE_A#her=...
  const rRes = await door(new Request(`${origin}/r/${CODE_A}`), env, new URL(`${origin}/r/${CODE_A}`));
  assert.equal(rRes.status, 200);
  const html = await rRes.text();
  assert.match(html, /Slot 4\/12 Open/);
  assert.match(html, new RegExp(`/r/${CODE_A}/og\\.png\\?v=3`));
  assert.match(html, new RegExp(`warm\\.html\\?ride&amp;inv=${CODE_A}#her=1\\.`));

  // 3. GET /r/<CODE_A>/og.png returns real PNG bytes
  const ogRes = await door(new Request(`${origin}/r/${CODE_A}/og.png`), env, new URL(`${origin}/r/${CODE_A}/og.png`));
  assert.equal(ogRes.status, 200);
  assert.equal(ogRes.headers.get('content-type'), 'image/png');

  // 4. Self-referral is refused (400)
  const selfRes = await door(
    new Request(`${origin}${RIDE_INVITE_CLAIM_PATH}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin },
      body: JSON.stringify({ ref: CODE_A, code: CODE_A }),
    }),
    env,
    new URL(`${origin}${RIDE_INVITE_CLAIM_PATH}`),
  );
  assert.equal(selfRes.status, 400);

  // 5. Friend B finishes painting -> 3/12 becomes 4/12!
  const claimRes = await door(
    new Request(`${origin}${RIDE_INVITE_CLAIM_PATH}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin },
      body: JSON.stringify({ ref: CODE_A, code: CODE_B }),
    }),
    env,
    new URL(`${origin}${RIDE_INVITE_CLAIM_PATH}`),
  );
  assert.equal(claimRes.status, 200);
  const claimJson = await claimRes.json();
  assert.deepEqual([claimJson.counted, claimJson.born, claimJson.pentagons], [true, 1, 4]);

  // 6. Duplicate claim from Friend B is ignored (counted: false, stays 4/12)
  const dupeRes = await door(
    new Request(`${origin}${RIDE_INVITE_CLAIM_PATH}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin },
      body: JSON.stringify({ ref: CODE_A, code: CODE_B }),
    }),
    env,
    new URL(`${origin}${RIDE_INVITE_CLAIM_PATH}`),
  );
  const dupeJson = await dupeRes.json();
  assert.deepEqual([dupeJson.counted, dupeJson.born, dupeJson.pentagons], [false, 1, 4]);

  // 7. GET /r/<CODE_A>?next=7 preserves ?next=7 and strips crypto jargon from OG tags
  const r2Html = await (await door(new Request(`${origin}/r/${CODE_A}?next=7`), env, new URL(`${origin}/r/${CODE_A}?next=7`))).text();
  assert.match(r2Html, /Slot 5\/12 Open/);
  assert.match(r2Html, /4\/12 pentagons charged/);
  assert.match(r2Html, new RegExp(`warm\\.html\\?ride&amp;inv=${CODE_A}&amp;next=7#her=1\\.`));
  assert.doesNotMatch(r2Html, /\$WARM|on Solana/i);

  // 8. /r/<code> K-factor funnel records share, visits, and referred mint
  const funnel = await (await agoraDoor()(new Request(`${origin}${FUNNEL_PATH}?code=${CODE_A}`), env, new URL(`${origin}${FUNNEL_PATH}?code=${CODE_A}`))).json();
  assert.deepEqual([funnel.counts.share, funnel.counts.visit, funnel.counts.mint, funnel.kFactor.k], [1, 2, 1, 1]);
});
