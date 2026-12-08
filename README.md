# Swarmbook

The web social, economic and Open Traces surface for **Extrinsic Cognition**: a zero-framework Cloudflare Worker with D1, R2 and Durable Objects, paired with Solana wallets and Stripe.

## Layout

The files keep the paths they have in the monorepo they are cut from, so every relative import resolves as it does there and nothing is rewritten.

```
harmony-app/ui/intro/dyson-society/
  worker/        the Cloudflare Worker: routes, D1 migrations (worker/migrations/), drops, referrals, the Space Router's billing
  app/           the pages: the Swarmbook views (swarmbook-*.mjs), the SwarmTrace creator pages (swarmtrace*.mjs),
                 the SwarmGov and $WARM views, the Solana wallet flows (Phantom, Solflare, Backpack)
  lab/           the figures and scenes the pages load
  js/            the SwarmGov client the pages call
harmony-app/ui/intro/room/        the 3D and procedural modules the pages import (three.js is vendored under room/procedural/, MIT)
harmony-app/ui/intro/{brand,fonts,swarmgov}/, harmony-app/ui/*.js   the shared look and engines the pages import
tools/canvas-wire/                DER and attestation helpers the worker imports
```

## External Media & Prebuilt Binaries

Large media (`.mp4`, `.m4a`, `.dmg`) are served from an R2 bucket and are not in git. Three intentionally omitted files can be referenced at runtime:
- `app/wasm/swarmgov-door.wasm` (built from the `swarmgov/door` crate in the `swarmgov` repository via `swarmgov/door/build.sh`)
- `room/wasm/harmony-scene.wasm` (built from a scene crate outside these four repositories)
- The unboxing film record read by `lab/unboxing.js`

Four prebuilt WebAssembly modules are included as compiled binaries without Rust source in this repository:
- `worker/swarmgov-seat.wasm` (source lives in `swarmgov/seat-wasm` in the `swarmgov` repository)
- `app/swarm-glass.wasm`, `app/wasm/harmony-mint.wasm`, and `app/vendor/reactor_wasm_bg.wasm` (prebuilt binaries whose source crates live outside these four repositories)

Media that is not licensed for redistribution is excluded (`app/warm-media/` stills/masks/timing files and three models in `lab/`: `athena.hades.glb`, `seiya.hades.glb`, `cloth-trellis.sagittarius.glb`); views referencing them (`app/index.html`, `app/warm.html`, `lab/film-guided-athena.js`, `lab/golden-sagittarius.mjs`, and the 11 open-referenced modules listed in the cut manifest) gracefully degrade when those assets are absent.

## Configuration & Tests

Copy `wrangler.example.jsonc` to `wrangler.jsonc` and fill in your Cloudflare account ID, D1 database ID, and R2 bucket before deploying.

Node 20 or newer:

```bash
npm test
# or:
node --test harmony-app/ui/intro/dyson-society/worker/*.test.mjs \
  harmony-app/ui/intro/dyson-society/app/*.test.mjs
```

Every test file in this repository runs from it alone. The monorepo's tests that read files this repository does not hold (the live deploy configuration, the site's build, the scene module's sources) stay there.

## Licence

AGPL-3.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)); commercial licensing is available from Extrinsic Cognition, Inc. Vendored third-party files keep their own licence headers.
