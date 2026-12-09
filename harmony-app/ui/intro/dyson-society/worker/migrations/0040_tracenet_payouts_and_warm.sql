-- 0040_tracenet_payouts_and_warm.sql · CREATOR PAYOUTS, 30% HOUSE CUT, AND $WARM MINING ON TANK SUBSCRIPTIONS
-- (g10, phase:g10.2026-11-09, worker/swarmtrace-tank.mjs): every Space Router tank subscription takes the house's
-- 30% cut (TANK.share), credits the creator's 70% payout into the creator's Space Router tank, and mines $WARM for
-- minted fan tanks alongside the $10 starter pack (MINTED). Fan identities stay private in tracenet_access alone.
CREATE TABLE IF NOT EXISTS tracenet_payouts (
  id TEXT PRIMARY KEY,
  handle TEXT NOT NULL,
  creator_tank TEXT NOT NULL,
  gross_usd REAL NOT NULL,
  house_usd REAL NOT NULL,
  creator_usd REAL NOT NULL,
  warm REAL NOT NULL DEFAULT 0,
  paid_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS tracenet_payouts_handle ON tracenet_payouts(handle, paid_at);
