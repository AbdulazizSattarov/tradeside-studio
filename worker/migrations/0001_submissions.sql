CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  business TEXT NOT NULL,
  trade TEXT,
  website TEXT,
  message TEXT,
  country TEXT,
  is_bot INTEGER NOT NULL DEFAULT 0,
  emailed INTEGER NOT NULL DEFAULT 0
);
