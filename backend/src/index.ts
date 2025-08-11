import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Simple health
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// TODO: Implement /auth/url and /auth/callback
app.get("/api/auth/url", (_req, res) => {
  res.json({ message: "Implement /api/auth/url to return Slack OAuth URL" });
});

// TODO: Implement message send and schedule
app.post("/api/messages/send", (_req, res) => {
  res.json({ message: "Implement sending a message to Slack" });
});

app.post("/api/messages/schedule", (_req, res) => {
  res.json({ message: "Implement scheduling a message" });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
