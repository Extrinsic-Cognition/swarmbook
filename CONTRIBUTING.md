# Contributing to Swarmbook

Thank you for contributing to `swarmbook`.

## Prerequisites

- Node.js 20+ (zero npm dependencies required to run the standalone unit tests)

## Running Tests

```bash
npm test
```

## Local Development

Copy `wrangler.example.jsonc` to `wrangler.jsonc` and configure your own Cloudflare account ID, D1 database ID, and R2 bucket before running Wrangler locally or deploying.

## Security & Privacy

Never commit private keys, Wrangler account IDs, `.env` files, or personal machine paths. All pull requests must pass CI and `secrets-scan`.
