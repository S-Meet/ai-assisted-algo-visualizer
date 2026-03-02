import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const db = new Database("app.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  );
  CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    algorithm TEXT,
    comparisons INTEGER,
    swaps INTEGER,
    time_ms INTEGER,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/register", (req, res) => {
    const { username, password } = req.body;
    try {
      const stmt = db.prepare("INSERT INTO users (username, password) VALUES (?, ?)");
      const info = stmt.run(username, password);
      res.json({ success: true, userId: info.lastInsertRowid });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    const stmt = db.prepare("SELECT * FROM users WHERE username = ? AND password = ?");
    const user = stmt.get(username, password);
    if (user) {
      res.json({ success: true, user });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.post("/api/progress", (req, res) => {
    const { userId, algorithm, comparisons, swaps, timeMs } = req.body;
    try {
      const stmt = db.prepare(
        "INSERT INTO progress (user_id, algorithm, comparisons, swaps, time_ms) VALUES (?, ?, ?, ?, ?)"
      );
      stmt.run(userId, algorithm, comparisons, swaps, timeMs);
      res.json({ success: true });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get("/api/progress/:userId", (req, res) => {
    const { userId } = req.params;
    const stmt = db.prepare("SELECT * FROM progress WHERE user_id = ? ORDER BY completed_at DESC");
    const progress = stmt.all(userId);
    res.json({ progress });
  });

  app.get("/api/stats/:userId", (req, res) => {
    const { userId } = req.params;
    const stmt = db.prepare(`
      SELECT 
        algorithm, 
        COUNT(*) as attempts, 
        MIN(time_ms) as best_time,
        MIN(comparisons) as best_comparisons
      FROM progress 
      WHERE user_id = ? 
      GROUP BY algorithm
    `);
    const stats = stmt.all(userId);
    res.json({ stats });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
