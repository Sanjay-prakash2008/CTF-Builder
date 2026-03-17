import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('ctf.db');

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'player',
    score INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS challenges (
    id TEXT PRIMARY KEY,
    title TEXT,
    description TEXT,
    category TEXT,
    points INTEGER,
    difficulty TEXT,
    flag TEXT
  );

  CREATE TABLE IF NOT EXISTS solves (
    id TEXT PRIMARY KEY,
    challenge_id TEXT,
    user_id TEXT,
    timestamp INTEGER,
    FOREIGN KEY(challenge_id) REFERENCES challenges(id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

// Seed initial data if empty
const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number };
if (userCount.count === 0) {
  db.prepare('INSERT INTO users (id, username, password, role) VALUES (?, ?, ?, ?)').run(
    'admin-1', 'admin', 'admin123', 'admin'
  );
  
  db.prepare('INSERT INTO challenges (id, title, description, category, points, difficulty, flag) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
    'ch-1', 'Welcome to the Arena', 'Find the flag in the source code!', 'Web', 100, 'Easy', 'CTF{w3lc0m3_t0_th3_g4m3}'
  );
}

export default db;
