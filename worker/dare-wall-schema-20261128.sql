-- Dare Wall database (Cloudflare D1). By Astra. Built with Claude Opus 5.5 (claude-opus-5-5), 2026-11-28.
-- No IP, location or ISP column, on purpose. See dare-wall-20261128.js for what each column holds.
CREATE TABLE IF NOT EXISTS meta (
  key   TEXT PRIMARY KEY,
  value INTEGER NOT NULL
);
INSERT OR IGNORE INTO meta (key, value) VALUES ('count', 0);

CREATE TABLE IF NOT EXISTS wall (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  n        INTEGER NOT NULL,   -- which number they were ("idiot #n")
  ts       INTEGER NOT NULL,   -- when, in milliseconds
  device   TEXT NOT NULL,      -- e.g. "iPhone", "Pixel 8", "Windows PC"
  os       TEXT NOT NULL,      -- e.g. "iOS"
  browser  TEXT NOT NULL,      -- e.g. "Safari"
  battery  INTEGER,            -- 0 to 100, or empty
  charging INTEGER,            -- 1, 0, or empty
  token    TEXT NOT NULL       -- SHA-256 of the removal token only that visitor holds
);
