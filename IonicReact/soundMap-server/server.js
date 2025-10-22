import express from 'express';
import cors from 'cors';
import { WebSocketServer } from 'ws';
import { createServer } from 'http';
import { createDbConnection } from './db_setup.js';

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Creezi UN SINGUR server HTTP
const server = createServer(app);
const wss = new WebSocketServer({ server });

// ✅ Pornești serverul (REST + WS pe același port)
server.listen(3000, () => console.log('Server + WS running on http://localhost:3000'));

const db = await createDbConnection();

// --- REST API routes ---
app.get('/profile', async (_, res) => {
  let sounds = await db.all('SELECT * FROM SoundTracks');

  sounds = sounds.map(track => ({
    ...track,
    isCollected: Boolean(track.isCollected),
    weekEdition: Boolean(track.weekEdition),
    collectedAt: track.collectedAt ? new Date(track.collectedAt) : undefined,
    releaseDate: new Date(track.releaseDate)
  }));

  res.json(sounds);
});

app.get('/profile/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const track = await db.get('SELECT * FROM SoundTracks WHERE id = ?', [id]);

    if (!track) {
      return res.status(404).json({ error: `Track with id ${id} not found` });
    }

    track.isCollected = Boolean(track.isCollected);
    track.weekEdition = Boolean(track.weekEdition);
    track.collectedAt = track.collectedAt ? new Date(track.collectedAt) : undefined;
    track.releaseDate = new Date(track.releaseDate);

    res.json(track);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: 'Failed to fetch track' });
  }
});

app.put('/profile/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const {
      title,
      artist,
      rarity,
      latitude,
      longitude,
      collectedAt,
      isCollected,
      releaseDate,
      imageUrl,
      weekEdition
    } = req.body;

    const result = await db.run(
      `UPDATE SoundTracks
       SET title = ?, artist = ?, rarity = ?, latitude = ?, longitude = ?, 
           collectedAt = ?, isCollected = ?, releaseDate = ?, imageUrl = ?, weekEdition = ?
       WHERE id = ?`,
      [
        title,
        artist,
        rarity,
        latitude,
        longitude,
        collectedAt ?? null,
        isCollected ? 1 : 0,
        releaseDate,
        imageUrl,
        weekEdition ? 1 : 0,
        id
      ]
    );

    if (result.changes === 0) {
      return res.status(404).json({ error: `Track with id ${id} not found` });
    }

    const updatedTrack = await db.get('SELECT * FROM SoundTracks WHERE id = ?', [id]);
    res.json(updatedTrack);
    broadcast({ event: 'updated', payload: { item: updatedTrack } });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: 'Failed to update track' });
  }
});

app.post('/profile', async (req, res) => {
  const {
    title,
    artist,
    rarity,
    latitude,
    longitude,
    collectedAt,
    isCollected,
    releaseDate,
    imageUrl,
    weekEdition
  } = req.body;

  const result = await db.run(
    `INSERT INTO SoundTracks (
      title, artist, rarity, latitude, longitude,
      collectedAt, isCollected, releaseDate, imageUrl, weekEdition
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title,
      artist,
      rarity,
      latitude,
      longitude,
      collectedAt ?? null,
      isCollected ? 1 : 0,
      releaseDate,
      imageUrl,
      weekEdition ? 1 : 0
    ]
  );

  const newSound = await db.get('SELECT * FROM SoundTracks WHERE id = ?', [result.lastID]);
  res.status(201).json(newSound);

  // ✅ Notificare WS
  broadcast({ event: 'created', payload: { item: newSound } });
});

// ✅ Broadcast WebSocket
const broadcast = data =>
  wss.clients.forEach(client => {
    if (client.readyState === 1) {
      client.send(JSON.stringify(data));
    }
  });
