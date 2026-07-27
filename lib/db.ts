import "server-only";
import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(path.join(dataDir, "blog.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL DEFAULT '',
    content TEXT NOT NULL DEFAULT '',
    cover_image TEXT,
    seo_title TEXT,
    seo_description TEXT,
    published INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  -- Visit counter. No IP address is ever stored — only the page path, a
  -- country derived locally from the request IP (discarded right after
  -- lookup), the date, and an OPTIONAL visitor token. The token is a random
  -- id generated client-side and only ever sent if the visitor accepted the
  -- cookie consent banner; without consent it stays NULL and the row only
  -- contributes to anonymous pageview counts, never to unique-visitor counts.
  CREATE TABLE IF NOT EXISTS visits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    path TEXT NOT NULL,
    country TEXT NOT NULL DEFAULT 'XX',
    visitor_token TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_visits_created_at ON visits(created_at);
`);

// Migration for databases created before visitor_token existed.
const visitColumns = db.prepare("PRAGMA table_info(visits)").all() as { name: string }[];
if (!visitColumns.some((c) => c.name === "visitor_token")) {
  db.exec("ALTER TABLE visits ADD COLUMN visitor_token TEXT");
}

export default db;
