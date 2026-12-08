import seatWasm from './swarmgov-seat.wasm'; import { createHandler } from './premint.mjs'; export { DropsLive } from './drops-live.mjs';
export default { fetch: createHandler({ seatWasm }) };
