import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import db from './src/database/db';
import { User, Challenge, Solve } from './src/shared/types';

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer);
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/challenges', (req, res) => {
    const challenges = db.prepare('SELECT id, title, description, category, points, difficulty FROM challenges').all();
    res.json(challenges);
  });

  app.post('/api/submit', (req, res) => {
    const { challengeId, flag, userId } = req.body;
    const challenge = db.prepare('SELECT * FROM challenges WHERE id = ?').get(challengeId) as any;
    
    if (challenge && challenge.flag === flag) {
      // Check if already solved
      const existing = db.prepare('SELECT * FROM solves WHERE challenge_id = ? AND user_id = ?').get(challengeId, userId);
      if (existing) {
        return res.status(400).json({ message: 'Already solved!' });
      }

      const solveId = Math.random().toString(36).substr(2, 9);
      db.prepare('INSERT INTO solves (id, challenge_id, user_id, timestamp) VALUES (?, ?, ?, ?)').run(
        solveId, challengeId, userId, Date.now()
      );
      
      db.prepare('UPDATE users SET score = score + ? WHERE id = ?').run(challenge.points, userId);
      
      const user = db.prepare('SELECT username FROM users WHERE id = ?').get(userId) as any;
      
      const solve: Solve = {
        id: solveId,
        challengeId,
        userId,
        username: user.username,
        points: challenge.points,
        timestamp: Date.now()
      };

      io.emit('newSolve', solve);
      res.json({ success: true, points: challenge.points });
    } else {
      res.status(400).json({ success: false, message: 'Incorrect flag' });
    }
  });

  app.get('/api/leaderboard', (req, res) => {
    const users = db.prepare('SELECT id, username, score, role FROM users WHERE role = "player" ORDER BY score DESC').all();
    res.json(users);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`CTF-Builder Server running on http://localhost:${PORT}`);
  });
}

startServer();
