-- 0038_the_cosmic_agora.sql: Persistent Unit 0 Hex Chat + per-society Cosmic Agora salon chat,
-- live Futarchy Road Market positions, and Cast-a-Wish DISCUSSIO leases.
CREATE TABLE IF NOT EXISTS sr_hex_chat (
  id TEXT PRIMARY KEY,
  who TEXT NOT NULL,
  text TEXT NOT NULL,
  face INTEGER,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sr_hex_chat_at ON sr_hex_chat(at DESC);

CREATE TABLE IF NOT EXISTS sr_polis_chat (
  id TEXT PRIMARY KEY,
  civ TEXT NOT NULL,
  who TEXT NOT NULL,
  color TEXT NOT NULL,
  text TEXT NOT NULL,
  priv INTEGER NOT NULL DEFAULT 0,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sr_polis_chat_civ_at ON sr_polis_chat(civ, at DESC);

CREATE TABLE IF NOT EXISTS sr_polis_market (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  civ TEXT NOT NULL,
  side TEXT NOT NULL CHECK (side IN ('pass', 'fail')),
  amount_sol REAL NOT NULL,
  pass_prob REAL NOT NULL,
  who TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sr_polis_market_civ_id ON sr_polis_market(civ, id ASC);

CREATE TABLE IF NOT EXISTS sr_polis_wishes (
  id TEXT PRIMARY KEY,
  civ TEXT NOT NULL,
  who TEXT NOT NULL,
  text TEXT NOT NULL,
  started_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sr_polis_wishes_civ_start ON sr_polis_wishes(civ, started_at DESC);
