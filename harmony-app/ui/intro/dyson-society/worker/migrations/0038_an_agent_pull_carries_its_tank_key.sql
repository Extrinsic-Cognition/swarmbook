-- 0038_an_agent_pull_carries_its_tank_key.sql: AN AGENT PULL CARRIES ITS TANK KEY (Nov 27 2026, the site's code audit, finding 3).
-- tracenet_pulls (0037) went up on every 200 GET of a vault file: a person pressing Read on the page, a download, a loop of plain GETs. The page
-- shows that count as "agent pulled N×" and the feed weighs it 25 a pull, so anyone could put a trace at the top of Hot.
-- A pull is now a read that carries a live tank key (a tank's own key, or a key a flask lets spend), counted once per tank per drop per day:
-- one row per tank per drop, its count and the instant of its last counted pull. The readers sum this table (worker/creators.mjs pullsOf).
-- tracenet_pulls is left as it stands and is read by nothing: its counts were page reads, and nothing here deletes a row.
CREATE TABLE IF NOT EXISTS tracenet_agent_pulls (
  handle TEXT NOT NULL,
  drop_id TEXT NOT NULL,
  tank TEXT NOT NULL,
  pulls INTEGER NOT NULL DEFAULT 0,
  last_at INTEGER NOT NULL,
  PRIMARY KEY (handle, drop_id, tank)
);
