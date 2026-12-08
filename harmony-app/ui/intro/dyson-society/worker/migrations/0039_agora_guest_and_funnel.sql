-- 0039_agora_guest_and_funnel.sql: Rate-limit buckets for browser x-guest Agora chat + 5-event funnel & /r/<code> K-factor tracking.
CREATE TABLE IF NOT EXISTS sr_agora_limits (
  bucket TEXT PRIMARY KEY,
  hits INTEGER NOT NULL,
  window_start INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sr_funnel_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event TEXT NOT NULL CHECK (event IN ('visit', 'paint', 'chat', 'mint', 'share')),
  actor TEXT NOT NULL,
  ref TEXT,
  at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sr_funnel_event_at ON sr_funnel_events(event, at DESC);
CREATE INDEX IF NOT EXISTS sr_funnel_ref ON sr_funnel_events(ref, event);
