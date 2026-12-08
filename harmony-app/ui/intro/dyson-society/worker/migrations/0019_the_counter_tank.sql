-- mined is its second tank, spent as credits once its dollars are gone: sr_tanks.warm_spent sums what it spent (warm - warm_spent is its balance), and a burn
-- row says what of its price was paid in $WARM. The hold names warm_spent, so a database behind this migration shuts the door before anything is sent.
ALTER TABLE sr_tanks ADD COLUMN warm_spent REAL NOT NULL DEFAULT 0;
ALTER TABLE sr_ledger ADD COLUMN warm_spent REAL;
