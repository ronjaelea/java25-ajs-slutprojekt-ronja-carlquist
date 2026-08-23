import { DatabaseSync } from 'node:sqlite';

export const db = new DatabaseSync('./data/scrum.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS Tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    person TEXT,
    status TEXT NOT NULL DEFAULT 'new',
    timestamp TEXT NOT NULL
  );
`);