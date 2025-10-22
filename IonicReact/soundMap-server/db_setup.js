import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export async function createDbConnection() {
  const db = await open({
    filename: 'soundmap.db',
    driver: sqlite3.Database
  });

  await db.exec(`CREATE TABLE IF NOT EXISTS SoundTracks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title varchar(200),
    artist varchar(200),
    rarity varchar(200),
    latitude REAL,
      longitude REAL,
      collectedAt datetime,
      isCollected INTEGER,
      releaseDate datetime,
      imageUrl TEXT,
      weekEdition INTEGER
  )`);
  return db;
}

