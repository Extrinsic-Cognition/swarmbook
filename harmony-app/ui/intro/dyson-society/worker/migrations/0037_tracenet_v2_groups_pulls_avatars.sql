-- 0037_tracenet_v2_groups_pulls_avatars.sql:
-- 1. Public Group Tracenets (multi-rider pools with a single agent feed URL: /api/premint/creators/groups/<slug>)
-- 2. Agent pull metering per drop (updated on every 200 GET of /vault/<handle>/<id>/<file>)
-- 3. Auto Twitter CDN profile image persisted in sr_x_avatars when signing in with X (never alters sr_x columns)
CREATE TABLE IF NOT EXISTS tracenet_groups (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  created_by TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS tracenet_group_members (
  slug TEXT NOT NULL,
  handle TEXT NOT NULL,
  added_at INTEGER NOT NULL,
  PRIMARY KEY (slug, handle)
);
CREATE INDEX IF NOT EXISTS tracenet_group_members_handle ON tracenet_group_members(handle);
CREATE TABLE IF NOT EXISTS tracenet_pulls (
  handle TEXT NOT NULL,
  drop_id TEXT NOT NULL,
  sha256 TEXT NOT NULL,
  pulls INTEGER NOT NULL DEFAULT 0,
  last_at INTEGER NOT NULL,
  PRIMARY KEY (handle, drop_id)
);
CREATE INDEX IF NOT EXISTS tracenet_pulls_last ON tracenet_pulls(last_at DESC);
CREATE TABLE IF NOT EXISTS sr_x_avatars (
  x_id TEXT PRIMARY KEY,
  handle TEXT NOT NULL,
  tank TEXT NOT NULL,
  avatar TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
