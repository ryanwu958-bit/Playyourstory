CREATE TABLE IF NOT EXISTS gift_orders (
  id TEXT PRIMARY KEY NOT NULL,
  box TEXT NOT NULL,
  mode TEXT NOT NULL CHECK(mode IN ('live','test')),
  link_id TEXT,
  session_id TEXT UNIQUE,
  created_at INTEGER NOT NULL,
  expires_at INTEGER,
  paid_at INTEGER,
  checked_at INTEGER
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS gift_orders_cleanup ON gift_orders(created_at) WHERE paid_at IS NULL;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS gift_rate (
  bucket TEXT PRIMARY KEY NOT NULL,
  hits INTEGER NOT NULL,
  until_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS gift_rate_expiry ON gift_rate(until_at);
