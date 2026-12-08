// worker/ride-invite.mjs: Real 3/12 -> 12/12 web invite attribution (D1 her_births) + dynamic /r/<code> X/TG/Discord OG card (R2 VAULT).
import { isHerCode } from '../app/dl-her-friends.mjs';
import { TWELVE, WISHES } from '../app/dl-her-wishes.mjs';

export const RIDE_INVITE_PATH = '/space-router/v1/ride-invite';
export const RIDE_INVITE_CLAIM_PATH = '/space-router/v1/ride-invite/claim';
export const RIDE_SHORT_PREFIX = '/r/';

const json = (data, status = 200) => Response.json(data, {
  status,
  headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
});
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const metaKey = (code) => `ride-invites/${code}.json`;
const ogKey = (code) => `ride-invites/${code}-og.png`;
const pentagonsFor = (born) => Math.min(TWELVE, WISHES + Math.max(0, Number(born) || 0));

function decodeImageDataUrl(dataUrl) {
  if (typeof dataUrl !== 'string') return null;
  const m = /^data:image\/(png|jpeg);base64,([A-Za-z0-9+/=]{16,560000})$/.exec(dataUrl.trim());
  if (!m) return null;
  try {
    const kind = m[1];
    const bin = atob(m[2]);
    if (bin.length > 400_000) return null;
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    if (kind === 'png' && (bytes[0] !== 0x89 || bytes[1] !== 0x50 || bytes[2] !== 0x4e || bytes[3] !== 0x47)) return null;
    if (kind === 'jpeg' && (bytes[0] !== 0xff || bytes[1] !== 0xd8)) return null;
    return { bytes, contentType: `image/${kind}` };
  } catch {
    return null;
  }
}

async function countBorn(db, code) {
  if (!db) return 0;
  try {
    const row = await db.prepare('SELECT COUNT(*) AS n FROM her_births WHERE ref = ?').bind(code).first();
    return Math.max(0, Number(row?.n) || 0);
  } catch { return 0; }
}
async function trackFunnel(db, event, actor, ref, atMs) {
  if (!db) return;
  await db.prepare('INSERT INTO sr_funnel_events(event, actor, ref, at) VALUES (?1, ?2, ?3, ?4)').bind(event, actor, ref, atMs).run().catch(() => {});
}

function cleanHerFragment(frag) {
  if (typeof frag !== 'string') return '';
  const f = frag.trim();
  return /^#her=1\.[0-9A-Za-z.-]{10,160}$/.test(f) ? f : '';
}

export function rideInviteDoor({ clock = () => Math.floor(Date.now() / 1000) } = {}) {
  return async function handle(request, env, url) {
    const path = url.pathname;

    // 1. Dynamic OG card image: GET /r/<CODE>/og.png
    const ogMatch = /^\/r\/([0-9A-Z]{10})\/og\.png$/.exec(path);
    if (ogMatch && (request.method === 'GET' || request.method === 'HEAD')) {
      const code = ogMatch[1];
      if (!isHerCode(code)) return new Response('Not found', { status: 404 });
      const obj = env?.VAULT ? await env.VAULT.get(ogKey(code)).catch(() => null) : null;
      if (obj) {
        return new Response(request.method === 'HEAD' ? null : obj.body, {
          status: 200,
          headers: {
            'content-type': obj.httpMetadata?.contentType || 'image/jpeg',
            'cache-control': 'public, max-age=30, must-revalidate',
            'x-content-type-options': 'nosniff',
          },
        });
      }
      return Response.redirect(new URL('/app/assets/the-holy-page-card-x.jpg', url).href, 302);
    }

    // 2. Dynamic share landing + OG preview page: GET /r/<CODE>
    const shortMatch = /^\/r\/([0-9A-Z]{10})\/?$/.exec(path);
    if (shortMatch && (request.method === 'GET' || request.method === 'HEAD')) {
      const code = shortMatch[1];
      if (!isHerCode(code)) return Response.redirect(new URL('/app/warm.html?ride', url).href, 302);
      const [born, metaObj, hasOg] = await Promise.all([
        countBorn(env?.DB, code),
        env?.VAULT ? env.VAULT.get(metaKey(code)).then((o) => (o ? o.json() : null)).catch(() => null) : null,
        env?.VAULT ? env.VAULT.head(ogKey(code)).then(Boolean).catch(() => false) : false,
      ]);
      if (request.method === 'GET') await trackFunnel(env?.DB, 'visit', `r:${code}:${clock()}`, code, clock() * 1000);
      const pentagons = pentagonsFor(born);
      const nextSlot = Math.min(TWELVE, pentagons + 1);
      const frag = cleanHerFragment(metaObj?.fragment || '');
      const nextN = Number(url.searchParams.get('next'));
      const nextQ = Number.isInteger(nextN) && nextN > 0 ? `&next=${nextN}` : '';
      const dest = `${url.origin}/app/warm.html?ride&inv=${code}${nextQ}${frag}`;
      const ogImg = hasOg
        ? `${url.origin}/r/${code}/og.png?v=${pentagons}-${metaObj?.updatedAt || 0}`
        : `${url.origin}/app/assets/the-holy-page-card-x.jpg`;
      const title = pentagons >= TWELVE
        ? `12/12 Swarm Crown · Swarmbook`
        : `Slot ${nextSlot}/12 Open · Claim Your Hex on Swarmbook`;
      const desc = `${pentagons}/12 pentagons charged. Paint your Lyssajudron, claim your spot on Swarmbook, and unlock free AI wishes.`;
      const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Swarmbook · The Dyson Society">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(`${url.origin}/r/${code}`)}">
<meta property="og:image" content="${esc(ogImg)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(ogImg)}">
<meta http-equiv="refresh" content="0;url=${esc(dest)}">
<style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:#08060d;color:#f5efe0;font:600 15px/1.4 system-ui,sans-serif}a{color:#f0cf74;text-decoration:none;padding:12px 24px;border:1px solid rgba(240,207,116,.5);border-radius:999px}</style>
</head>
<body>
<a href="${esc(dest)}">Enter Swarmbook · Claim Slot ${nextSlot}/12 →</a>
</body>
</html>`;
      return new Response(request.method === 'HEAD' ? null : html, {
        status: 200,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
        },
      });
    }

    // 3. Read invite status: GET /space-router/v1/ride-invite?code=<CODE>
    if (path === RIDE_INVITE_PATH && request.method === 'GET') {
      const code = String(url.searchParams.get('code') || '').trim().toUpperCase();
      if (!isHerCode(code)) return json({ error: { message: 'Invalid invite code.' } }, 400);
      const born = await countBorn(env?.DB, code);
      const pentagons = pentagonsFor(born);
      return json({
        ok: true,
        code,
        born,
        pentagons,
        nextSlot: pentagons < TWELVE ? pentagons + 1 : null,
        url: `${url.origin}/r/${code}`,
      });
    }

    // 4. Register / update invite card & OG PNG: POST /space-router/v1/ride-invite
    if (path === RIDE_INVITE_PATH && request.method === 'POST') {
      if (request.headers.get('origin') && request.headers.get('origin') !== url.origin) {
        return json({ error: { message: 'Invalid origin.' } }, 403);
      }
      let body;
      try {
        const txt = await request.text();
        if (txt.length > 600_000) return json({ error: { message: 'Payload too large.' } }, 413);
        body = JSON.parse(txt);
      } catch {
        return json({ error: { message: 'Invalid JSON.' } }, 400);
      }
      const code = String(body?.code || '').trim().toUpperCase();
      if (!isHerCode(code)) return json({ error: { message: 'Invalid invite code.' } }, 400);
      const fragment = cleanHerFragment(body?.fragment || '');
      const img = decodeImageDataUrl(body?.ogPng);
      const born = await countBorn(env?.DB, code);
      const pentagons = pentagonsFor(born);
      const updatedAt = clock();
      if (env?.VAULT) {
        const ops = [env.VAULT.put(metaKey(code), JSON.stringify({ code, fragment, updatedAt }), { httpMetadata: { contentType: 'application/json' } })];
        if (img) ops.push(env.VAULT.put(ogKey(code), img.bytes, { httpMetadata: { contentType: img.contentType } }));
        await Promise.all(ops).catch(() => {});
      }
      await trackFunnel(env?.DB, 'share', code, code, updatedAt * 1000);
      return json({ ok: true, code, born, pentagons, nextSlot: pentagons < TWELVE ? pentagons + 1 : null, url: `${url.origin}/r/${code}`, ogImage: `${url.origin}/r/${code}/og.png?v=${pentagons}-${updatedAt}` });
    }

    // 5. Claim friend birth attribution: POST /space-router/v1/ride-invite/claim { ref, code }
    if (path === RIDE_INVITE_CLAIM_PATH && request.method === 'POST') {
      if (request.headers.get('origin') && request.headers.get('origin') !== url.origin) {
        return json({ error: { message: 'Invalid origin.' } }, 403);
      }
      if (!env?.DB) return json({ error: { message: 'Database unavailable.' } }, 503);
      let body;
      try {
        const txt = await request.text();
        if (txt.length > 1024) return json({ error: { message: 'Payload too large.' } }, 413);
        body = JSON.parse(txt);
      } catch {
        return json({ error: { message: 'Invalid JSON.' } }, 400);
      }
      const ref = String(body?.ref || '').trim().toUpperCase();
      const code = String(body?.code || '').trim().toUpperCase();
      if (!isHerCode(ref) || !isHerCode(code) || ref === code) {
        return json({ error: { message: 'Invalid referral pair.' } }, 400);
      }
      try {
        const at = clock(), res = await env.DB.prepare('INSERT OR IGNORE INTO her_births(code, ref, born_at) VALUES(?, ?, ?)').bind(code, ref, at).run();
        const counted = Number(res?.meta?.changes || 0) === 1, born = await countBorn(env.DB, ref);
        if (counted) await trackFunnel(env.DB, 'mint', code, ref, at * 1000);
        return json({ ok: true, counted, ref, born, pentagons: pentagonsFor(born) });
      } catch {
        return json({ error: { message: 'Could not record invite.' } }, 503);
      }
    }

    return null;
  };
}
