import express from "express";
import Quote from "../models/Quote.js";
import requireAdmin from "../middleware/requireAdmin.js";
import { sendQuoteEmail } from "../lib/mailer.js";

const router = express.Router();

// Simple per-visitor limit: 5 requests per hour.
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

router.post("/", async (req, res) => {
  try {
    const body = req.body || {};
    // Hidden "company" field: people never see it, bots fill it in. Pretend success.
    if (clean(body.company, 200)) return res.json({ success: true });
    if (tooMany(req.ip)) return res.status(429).json({ error: "Too many requests. Please call us instead." });

    const quote = {
      name: clean(body.name, 120),
      phone: clean(body.phone, 40),
      email: clean(body.email, 200),
      service: clean(body.service, 40),
      message: clean(body.message, 4000),
    };

    if (quote.name.length < 2) return res.status(400).json({ error: "Please add your name." });
    if (!quote.phone && !quote.email) return res.status(400).json({ error: "Please add a phone number or an email." });
    if (quote.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quote.email)) return res.status(400).json({ error: "That email address doesn't look right." });
    if (quote.message.length < 10) return res.status(400).json({ error: "Please tell us a little more about the project." });

    const saved = await Quote.create(quote);
    res.json({ success: true });

    // Email after responding, so a slow mail server never delays the visitor.
    sendQuoteEmail(quote)
      .then((sent) => sent && Quote.updateOne({ _id: saved._id }, { emailed: true }))
      .catch((err) => console.error("Quote email failed:", err.message));
  } catch (err) {
    console.error("QUOTE ERROR:", err);
    res.status(500).json({ error: "We couldn't send your request." });
  }
});

router.get("/", requireAdmin, async (_req, res) => {
  const quotes = await Quote.find().sort({ createdAt: -1 }).limit(200);
  res.json(quotes);
});

export default router;
