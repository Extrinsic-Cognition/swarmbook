// drops-live.mjs: Hibernating WebSocket Durable Object (DropsLive) pushing live mints ({drops}), Agora events ({agora}), and SwarmTrace drops/stamps ({swarmtrace}) to open pages.
import { LIVE_PATH } from '../app/dl-drops-live.mjs';

export { LIVE_PATH };
const ROW = 'SELECT n, signature, tier, at_ms FROM sr_drops WHERE signature = ?1', hall = (env) => env.DROPS_LIVE.get(env.DROPS_LIVE.idFromName('drops'));
export const liveDoor = (request, env) => (env.DROPS_LIVE ? hall(env).fetch(request) : new Response('Not here.', { status: 404 }));
export async function sayDrop(env, signature) { try { const row = env.DROPS_LIVE ? await env.DB.prepare(ROW).bind(signature).first() : null; if (row) await hall(env).fetch('https://hall/say', { method: 'POST', body: JSON.stringify({ drops: [row] }) }); } catch { /* said at the next opening */ } }
export async function sayAgora(env, civ, event) { try { if (env?.DROPS_LIVE) await hall(env).fetch('https://hall/say', { method: 'POST', body: JSON.stringify({ agora: { civ: String(civ), ...event } }) }); } catch { /* fallback */ } }
export async function saySwarmTrace(env, event) { try { if (env?.DROPS_LIVE) await hall(env).fetch('https://hall/say', { method: 'POST', body: JSON.stringify({ swarmtrace: event }) }); } catch { /* fallback */ } }
export class DropsLive {
  constructor(state) { this.state = state; try { state.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); } catch { /* a runtime without it: a ping wakes it */ } }
  async fetch(request) {   // '/say' only from this Worker (liveDoor hands a page's own request, whose path is LIVE_PATH)
    if (request.method === 'POST' && new URL(request.url).pathname === '/say') { const m = await request.text(); for (const ws of this.state.getWebSockets()) { try { ws.send(m); } catch { /* gone */ } } return new Response('said'); }
    if (request.headers.get('upgrade') !== 'websocket') return new Response('A websocket, please.', { status: 426 });
    const [page, held] = Object.values(new WebSocketPair()); this.state.acceptWebSocket(held); return new Response(null, { status: 101, webSocket: page });
  }
  webSocketMessage() {}   // a page says nothing but 'ping', answered asleep
  webSocketClose(ws, code, reason) { try { ws.close(code, reason); } catch { /* closed */ } }
}
