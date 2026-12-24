import "dotenv/config";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import { ChatMessage, ContactMessage } from "./models/PortfolioData.js";

const app = express();
const port = Number(process.env.PORT) || 5000;
const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.disable("x-powered-by");
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
      imgSrc: ["'self'", "data:", "blob:"],
      connectSrc: ["'self'"],
    },
  },
}));
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: "16kb" }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
});
app.use("/api", apiLimiter);

function requireDatabase(_req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: "The service is temporarily unavailable. Please try again later." });
  }
  next();
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.post("/api/contact", requireDatabase, async (req, res, next) => {
  const { name, email, message } = req.body ?? {};
  if (
    typeof name !== "string" || name.trim().length < 1 || name.trim().length > 100 ||
    typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof message !== "string" || message.trim().length < 10 || message.trim().length > 5000
  ) {
    return res.status(400).json({ error: "Please provide a name, valid email, and message of at least 10 characters." });
  }
  try {
    await ContactMessage.create({ name: name.trim(), email: email.trim(), message: message.trim() });
    return res.status(201).json({ message: "Thanks for reaching out. Your message has been received." });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/chat", rateLimit({
  windowMs: 60 * 1000,
  limit: 12,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many messages. Please wait a moment and try again." },
}), requireDatabase, async (req, res, next) => {
  const { message, history } = req.body ?? {};
  if (typeof message !== "string" || message.trim().length < 1 || message.length > 1000) {
    return res.status(400).json({ error: "Please enter a message of up to 1,000 characters." });
  }
  if (!process.env.LLM_API_KEY) {
    return res.status(503).json({ error: "The AI assistant is not configured yet. Please use the contact form instead." });
  }
  const safeHistory = Array.isArray(history)
    ? history.filter((item) => item && ["user", "assistant"].includes(item.role) && typeof item.content === "string")
      .slice(-8).map((item) => ({ role: item.role, content: item.content.slice(0, 1000) }))
    : [];
  const conversationId = typeof req.get("x-conversation-id") === "string" && /^[a-zA-Z0-9-]{8,80}$/.test(req.get("x-conversation-id"))
    ? req.get("x-conversation-id")
    : crypto.randomUUID();

  try {
    const endpoint = `${(process.env.LLM_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "")}/chat/completions`;
    const llmResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.LLM_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.LLM_MODEL || "gpt-4o-mini",
        temperature: 0.5,
        max_tokens: 300,
        messages: [
          {
            role: "system",
            content: "You are a concise, friendly assistant for Dinesh Prusty's portfolio. Dinesh is a MERN stack developer and AI enthusiast. Skills include React.js, JavaScript, TypeScript, Node.js, Express.js, MongoDB, REST APIs, and AI integrations. His workflow is: understand the audience and problem, shape the user journey/data/API, build the React and MERN implementation, then refine through testing, accessibility, performance, and feedback. The displayed project cards are concepts/prototypes, not verified shipped or client work. Do not invent employment history, awards, or accomplishments. For details not on the site, say so and suggest using the contact form.",
          },
          ...safeHistory,
          { role: "user", content: message.trim() },
        ],
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!llmResponse.ok) {
      console.error("LLM provider returned status", llmResponse.status);
      return res.status(502).json({ error: "The assistant couldn’t respond just now. Please try again shortly." });
    }
    const payload = await llmResponse.json();
    const reply = payload.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      return res.status(502).json({ error: "The assistant returned an empty response. Please try again." });
    }
    await ChatMessage.create([
      { conversationId, role: "user", content: message.trim() },
      { conversationId, role: "assistant", content: reply.trim() },
    ]);
    return res.json({ reply: reply.trim(), conversationId });
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      return res.status(504).json({ error: "The assistant took too long to respond. Please try again." });
    }
    return next(error);
  }
});

app.use(express.static(fileURLToPath(new URL("../dist", import.meta.url))));

app.use((error, _req, res, _next) => {
  console.error("API request failed:", error.message);
  res.status(500).json({ error: "An unexpected error occurred. Please try again later." });
});

async function start() {
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI is required. Copy .env.example to .env and configure MongoDB.");
    process.exitCode = 1;
    return;
  }
  await mongoose.connect(process.env.MONGODB_URI);
  app.listen(port, () => console.log(`Portfolio API listening on http://localhost:${port}`));
}

start().catch((error) => {
  console.error("Could not start the API:", error.message);
  process.exitCode = 1;
});
