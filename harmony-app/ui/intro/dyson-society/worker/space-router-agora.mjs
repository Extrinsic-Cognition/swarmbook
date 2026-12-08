// space-router-agora.mjs: Production Cloudflare Worker doors for Unit 0 Hex Chat and per-society
// Cosmic Agora salon chat (x-seat or rate-limited browser x-guest passkey), Futarchy Road Market,
// Cast-a-Wish DISCUSSIO leases (x-seat only), DropsLive WS push, and 5-event K-factor funnel.
import { verifySeatProof } from '../app/dl-direct-protocol.mjs';
import { sayAgora } from './drops-live.mjs';

export const HEX_CHAT_PATH = '/space-router/v1/hex-chat', POLIS_CHAT_PATH = '/space-router/v1/polis-chat';
export const POLIS_MARKET_PATH = '/space-router/v1/polis-market', POLIS_WISH_PATH = '/space-router/v1/polis-wish';
export const FUNNEL_PATH = '/space-router/v1/funnel';
export const FUNNEL_EVENTS = new Set(['visit', 'paint', 'chat', 'mint', 'share']);
export const AGORA_PATHS = new Set([HEX_CHAT_PATH, POLIS_CHAT_PATH, POLIS_MARKET_PATH, POLIS_WISH_PATH, FUNNEL_PATH]);
export const GUEST_LIMIT = 6, GUEST_WINDOW_MS = 60_000;
const GUEST_RE = /^[A-Za-z0-9_-]{12,64}$/, REF_RE = /^[A-Za-z0-9_-]{1,24}$/;

const json = (data, status = 200, extra = {}) => Response.json(data, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...extra } });
const clampStr = (v, max, fallback = '') => (typeof v === 'string' ? v.trim().slice(0, max) : '') || fallback;
const cleanCiv = (v) => (/^\d{1,24}$/.test(String(v ?? '0').trim()) ? String(v ?? '0').trim() : '0');
const cleanRef = (v) => { const s = typeof v === 'string' ? v.trim() : ''; return REF_RE.test(s) ? s : null; };
const cleanColor = (v) => (typeof v === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(v.trim()) ? v.trim() : '#f0cf74');
const shortAddr = (a) => (a && a.length > 10 ? `${a.slice(0, 4)}…${a.slice(-4)}` : a || 'Rider');

async function readJson(request) {
  try {
    const text = await request.text();
    if (text.length > 4096) return null;
    const v = JSON.parse(text);
    return v && typeof v === 'object' ? v : null;
  } catch { return null; }
}

export function agoraDoor({ clockMs = () => Date.now(), guestLimit = GUEST_LIMIT, guestWindowMs = GUEST_WINDOW_MS } = {}) {
  async function requireSeat(request, url) {
    const verified = await verifySeatProof(request.headers.get('x-seat'), { host: url.host, origin: url.origin, now: clockMs() });
    return verified?.buyer || null;
  }

  async function takeRateLimit(db, bucket, now) {
    const row = await db.prepare('SELECT hits, window_start FROM sr_agora_limits WHERE bucket = ?1').bind(bucket).first().catch(() => null);
    if (!row || now - Number(row.window_start) >= guestWindowMs) {
      await db.prepare('INSERT OR REPLACE INTO sr_agora_limits(bucket, hits, window_start) VALUES (?1, 1, ?2)').bind(bucket, now).run().catch(() => {});
      return { ok: true, remaining: guestLimit - 1, retryAfterMs: 0 };
    }
    const hits = Number(row.hits) || 0;
    if (hits >= guestLimit) return { ok: false, remaining: 0, retryAfterMs: Math.max(1000, guestWindowMs - (now - Number(row.window_start))) };
    await db.prepare('UPDATE sr_agora_limits SET hits = ?1 WHERE bucket = ?2').bind(hits + 1, bucket).run().catch(() => {});
    return { ok: true, remaining: guestLimit - hits - 1, retryAfterMs: 0 };
  }

  async function requireSpeaker(request, url, db, rateLimit = true) {
    const seat = await requireSeat(request, url);
    if (seat) return { signer: seat, guest: false };
    const guest = (request.headers.get('x-guest') || '').trim();
    if (!GUEST_RE.test(guest)) return { error: json({ error: { message: 'Sign with your flask key (x-seat) or browser guest passkey (x-guest) to speak.' } }, 401) };
    const origin = request.headers.get('origin');
    if (origin && origin !== url.origin) return { error: json({ error: { message: 'Cross-origin guest request refused.' } }, 403) };
    if (rateLimit) {
      const now = clockMs(), ip = (request.headers.get('cf-connecting-ip') || '').trim();
      for (const b of ip ? [`g:${guest}`, `ip:${ip}`] : [`g:${guest}`]) {
        const lim = await takeRateLimit(db, b, now);
        if (!lim.ok) return { error: json({ error: { message: 'Guest chat rate limit reached. Try again shortly.' }, retryAfterMs: lim.retryAfterMs }, 429, { 'retry-after': String(Math.ceil(lim.retryAfterMs / 1000)) }) };
      }
    }
    return { signer: `guest:${guest.slice(0, 8)}`, guest: true };
  }

  async function recordFunnel(db, event, actor, ref, at) {
    if (!db || !FUNNEL_EVENTS.has(event)) return;
    await db.prepare('INSERT INTO sr_funnel_events(event, actor, ref, at) VALUES (?1, ?2, ?3, ?4)').bind(event, actor, ref, at).run().catch(() => {});
  }

  async function readFunnel(db, code = null) {
    const counts = { visit: 0, paint: 0, chat: 0, mint: 0, share: 0 }, unique = { visit: 0, paint: 0, chat: 0, mint: 0, share: 0 };
    const q = code
      ? db.prepare('SELECT event, COUNT(*) AS n, COUNT(DISTINCT actor) AS u FROM sr_funnel_events WHERE ref = ?1 GROUP BY event').bind(code)
      : db.prepare('SELECT event, COUNT(*) AS n, COUNT(DISTINCT actor) AS u FROM sr_funnel_events GROUP BY event');
    const { results = [] } = await q.all().catch(() => ({ results: [] }));
    for (const r of results) if (Object.hasOwn(counts, r.event)) { counts[r.event] = Number(r.n) || 0; unique[r.event] = Number(r.u) || 0; }
    const refVisitsRow = code
      ? await db.prepare("SELECT COUNT(*) AS n FROM sr_funnel_events WHERE event = 'visit' AND ref = ?1").bind(code).first().catch(() => null)
      : await db.prepare("SELECT COUNT(*) AS n FROM sr_funnel_events WHERE event = 'visit' AND ref IS NOT NULL").first().catch(() => null);
    const birthsRow = code
      ? await db.prepare('SELECT COUNT(*) AS n FROM her_births WHERE ref = ?1').bind(code).first().catch(() => null)
      : await db.prepare('SELECT COUNT(*) AS n FROM her_births').first().catch(() => null);
    const sharers = code ? (counts.share > 0 ? 1 : 0) : unique.share;
    const referredVisits = Number(refVisitsRow?.n) || 0, referredBirths = Number(birthsRow?.n) || 0;
    const k = sharers > 0 ? Number((referredBirths / sharers).toFixed(4)) : 0;
    const ratio = (a, b) => (b > 0 ? Number((a / b).toFixed(4)) : 0);
    return { ok: true, ...(code ? { code } : {}), counts, unique, conversion: { visitToChat: ratio(unique.chat, unique.visit), visitToMint: ratio(unique.mint, unique.visit), mintToShare: ratio(unique.share, unique.mint) }, kFactor: { sharers, referredVisits, referredBirths, k } };
  }

  async function readMarket(db, civ) {
    const { results = [] } = await db.prepare('SELECT side, amount_sol, pass_prob, at FROM sr_polis_market WHERE civ = ?1 ORDER BY id ASC LIMIT 200').bind(civ).all();
    const poolSol = Number(results.reduce((a, r) => a + Number(r.amount_sol || 0), 0).toFixed(4));
    const passProb = results.length ? Number(results[results.length - 1].pass_prob) : 0.5;
    const spark = results.length ? [0.5, ...results.map((r) => Number(r.pass_prob))].slice(-12) : [0.5, 0.5];
    const wish = await db.prepare('SELECT id, who, text, started_at AS startedAt, expires_at AS expiresAt FROM sr_polis_wishes WHERE civ = ?1 ORDER BY started_at DESC LIMIT 1').bind(civ).first();
    return { passProb, poolSol, trades: results.length, spark, activeWish: wish && Number(wish.expiresAt) > clockMs() ? wish : null };
  }

  return async function handle(request, env, url) {
    const path = url.pathname;
    if (!AGORA_PATHS.has(path)) return null;
    if (!env?.DB) return json({ error: { message: 'Agora database unavailable.' } }, 503);

    if (path === FUNNEL_PATH) {
      if (request.method === 'POST') {
        const who = await requireSpeaker(request, url, env.DB, false);
        if (who.error) return who.error;
        const b = await readJson(request);
        if (!b || !FUNNEL_EVENTS.has(b.event)) return json({ error: { message: 'Invalid funnel event.' } }, 400);
        const ref = cleanRef(b.ref), at = clockMs();
        await recordFunnel(env.DB, b.event, who.signer, ref, at);
        return json({ ok: true, event: b.event, actor: who.signer, ref, at });
      }
      if (request.method === 'GET') return json(await readFunnel(env.DB, cleanRef(url.searchParams.get('code'))));
      return json({ error: { message: 'Method not allowed.' } }, 405);
    }

    if (path === HEX_CHAT_PATH) {
      if (request.method === 'POST') {
        const sp = await requireSpeaker(request, url, env.DB, true);
        if (sp.error) return sp.error;
        const b = await readJson(request);
        if (!b) return json({ error: { message: 'Invalid JSON payload.' } }, 400);
        const text = clampStr(b.text, 72);
        if (!text) return json({ error: { message: 'Empty message.' } }, 400);
        const id = clampStr(b.id, 48, `m_${clockMs()}_${Math.random().toString(36).slice(2, 6)}`);
        const who = clampStr(b.who, 32, sp.guest ? `Guest ${sp.signer.slice(6, 10)}` : shortAddr(sp.signer));
        const face = Number.isInteger(b.face) ? b.face : null, at = clockMs();
        await env.DB.prepare('INSERT OR REPLACE INTO sr_hex_chat(id, who, text, face, at) VALUES (?1, ?2, ?3, ?4, ?5)').bind(id, who, text, face, at).run();
        await recordFunnel(env.DB, 'chat', sp.signer, cleanRef(b.ref), at);
        await sayAgora(env, 'unit0', { kind: 'hex-chat', message: { id, who, text, face, at } });
        return json({ ok: true, id, signer: sp.signer, guest: sp.guest });
      }
      if (request.method === 'GET') {
        const { results = [] } = await env.DB.prepare('SELECT id, who, text, face, at FROM sr_hex_chat ORDER BY at DESC LIMIT 20').all();
        return json({ messages: results.reverse() });
      }
      return json({ error: { message: 'Method not allowed.' } }, 405);
    }

    if (path === POLIS_CHAT_PATH) {
      if (request.method === 'POST') {
        const sp = await requireSpeaker(request, url, env.DB, true);
        if (sp.error) return sp.error;
        const b = await readJson(request);
        if (!b) return json({ error: { message: 'Invalid JSON payload.' } }, 400);
        const text = clampStr(b.text, 160);
        if (!text) return json({ error: { message: 'Empty message.' } }, 400);
        const civ = cleanCiv(b.civ), id = clampStr(b.id, 48, `pc_${clockMs()}_${Math.random().toString(36).slice(2, 6)}`);
        const who = clampStr(b.who, 32, sp.guest ? `Guest ${sp.signer.slice(6, 10)}` : shortAddr(sp.signer));
        const color = cleanColor(b.color), priv = b.priv ? 1 : 0, at = clockMs();
        await env.DB.prepare('INSERT OR REPLACE INTO sr_polis_chat(id, civ, who, color, text, priv, at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)').bind(id, civ, who, color, text, priv, at).run();
        await recordFunnel(env.DB, 'chat', sp.signer, cleanRef(b.ref), at);
        await sayAgora(env, civ, { kind: 'chat', message: { id, who, color, text, priv: Boolean(priv), at } });
        return json({ ok: true, id, signer: sp.signer, guest: sp.guest });
      }
      if (request.method === 'GET') {
        const civ = cleanCiv(url.searchParams.get('civ'));
        const { results = [] } = await env.DB.prepare('SELECT id, who, color, text, priv, at FROM sr_polis_chat WHERE civ = ?1 ORDER BY at DESC LIMIT 24').bind(civ).all();
        return json({ messages: results.reverse().map((r) => ({ ...r, priv: Boolean(r.priv) })) });
      }
      return json({ error: { message: 'Method not allowed.' } }, 405);
    }

    if (path === POLIS_MARKET_PATH) {
      if (request.method === 'POST') {
        const signer = await requireSeat(request, url);
        if (!signer) return json({ error: { message: 'Sign with your flask key (x-seat) to trade.' } }, 401);
        const b = await readJson(request);
        if (!b) return json({ error: { message: 'Invalid JSON payload.' } }, 400);
        const civ = cleanCiv(b.civ), side = b.side === 'fail' ? 'fail' : 'pass';
        const amountSol = Math.max(0.01, Math.min(5, Number(b.amountSol) || 0.05)), who = clampStr(b.who, 32, shortAddr(signer));
        const prev = await readMarket(env.DB, civ);
        const nextProb = side === 'pass' ? Math.min(0.94, Number((prev.passProb + 0.03).toFixed(2))) : Math.max(0.08, Number((prev.passProb - 0.03).toFixed(2)));
        const now = clockMs(), msgId = `mk_${now}_${Math.random().toString(36).slice(2, 6)}`;
        const msgText = `${who} backed ${side.toUpperCase()} (${amountSol.toFixed(2)} SOL) · PASS ${Math.round(nextProb * 100)}¢`;
        await env.DB.batch([
          env.DB.prepare('INSERT INTO sr_polis_market(civ, side, amount_sol, pass_prob, who, at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)').bind(civ, side, amountSol, nextProb, who, now),
          env.DB.prepare('INSERT INTO sr_polis_chat(id, civ, who, color, text, priv, at) VALUES (?1, ?2, ?3, ?4, ?5, 0, ?6)').bind(msgId, civ, 'Road Market', side === 'pass' ? '#7cf0a8' : '#fb7185', msgText, now),
        ]);
        const market = await readMarket(env.DB, civ);
        await sayAgora(env, civ, { kind: 'market', market, message: { id: msgId, who: 'Road Market', color: side === 'pass' ? '#7cf0a8' : '#fb7185', text: msgText, priv: false, at: now } });
        return json({ ...market, signer });
      }
      if (request.method === 'GET') return json(await readMarket(env.DB, cleanCiv(url.searchParams.get('civ'))));
      return json({ error: { message: 'Method not allowed.' } }, 405);
    }

    if (path === POLIS_WISH_PATH) {
      if (request.method !== 'POST') return json({ error: { message: 'POST only.' } }, 405);
      const signer = await requireSeat(request, url);
      if (!signer) return json({ error: { message: 'Sign with your flask key (x-seat) to cast a wish.' } }, 401);
      const b = await readJson(request);
      if (!b) return json({ error: { message: 'Invalid JSON payload.' } }, 400);
      const text = clampStr(b.text, 280);
      if (!text) return json({ error: { message: 'Wish text is required.' } }, 400);
      const civ = cleanCiv(b.civ), who = clampStr(b.who, 32, shortAddr(signer)), now = clockMs();
      const lease = { id: `wish_${now}_${Math.random().toString(36).slice(2, 6)}`, civ, who, text, startedAt: now, expiresAt: now + 90_000 };
      await env.DB.batch([
        env.DB.prepare('INSERT INTO sr_polis_wishes(id, civ, who, text, started_at, expires_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)').bind(lease.id, civ, who, text, lease.startedAt, lease.expiresAt),
        env.DB.prepare('INSERT INTO sr_polis_chat(id, civ, who, color, text, priv, at) VALUES (?1, ?2, ?3, ?4, ?5, 1, ?6)').bind(lease.id, civ, who, '#f0cf74', `Wish: ${text}`, now),
      ]);
      await sayAgora(env, civ, { kind: 'wish', lease, message: { id: lease.id, who, color: '#f0cf74', text: `Wish: ${text}`, priv: true, at: now } });
      return json({ ok: true, lease, signer });
    }
    return null;
  };
}
