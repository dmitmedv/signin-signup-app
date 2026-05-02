import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(__dirname, '..', 'data', 'app.db');

const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at INTEGER NOT NULL DEFAULT (unixepoch())
  )
`);

export interface UserRow {
  id: string;
  email: string;
  password_hash: string;
  created_at: number;
}

export const stmts = {
  findByEmail: db.prepare<[string], UserRow>('SELECT * FROM users WHERE email = ?'),
  findById:    db.prepare<[string], UserRow>('SELECT * FROM users WHERE id = ?'),
  insert:      db.prepare<[string, string, string]>(
    'INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)'
  ),
};

export default db;
