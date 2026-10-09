import express from "express";
import mongoose from "mongoose";
import crypto from "crypto";
import Review from "../models/Review.js";
import ReviewLink from "../models/ReviewLink.js";
import requireAdmin from "../middleware/requireAdmin.js";

const router = express.Router();

const siteUrl = () =>
  process.env.NODE_ENV === "production" ? "https://ajmultiservicesllc.com" : "http://localhost:5173";

// Public: approved reviews shown on the website.
router.get("/", async (_req, res) => {
  const reviews = await Review.find({ approved: true }).select("name rating text createdAt").sort({ createdAt: -1 }).limit(12);
  res.set("Cache-Control", "public, max-age=300");
  res.json(reviews);
});

// Admin: reviews waiting for approval.
router.get("/pending", requireAdmin, async (_req, res) => {
  const reviews = await Review.find({ approved: false }).sort({ createdAt: -1 }).limit(100);
  res.json(reviews);
});

router.patch("/:id/approve", requireAdmin, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const review = await Review.findByIdAndUpdate(req.params.id, { approved: true }, { new: true });
  if (!review) return res.status(404).json({ error: "Review not found" });
  res.json({ success: true });
});

router.delete("/:id", requireAdmin, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  await Review.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// Admin: create a one-time review link to send to a customer.
router.post("/create-link", requireAdmin, async (req, res) => {
  try {
    const maxUses = Math.min(Math.max(parseInt(req.body?.maxUses, 10) || 1, 1), 10);
    const days = Math.min(Math.max(parseInt(req.body?.expiresInDays, 10) || 0, 0), 90);

    const token = crypto.randomBytes(16).toString("hex");
    const expiresAt = days ? new Date(Date.now() + days * 24 * 60 * 60 * 1000) : null;
    const link = await ReviewLink.create({ token, maxUses, expiresAt, active: true });

    res.json({
      token: link.token,
      reviewUrl: `${siteUrl()}/review/${link.token}`,
      maxUses: link.maxUses,
      expiresAt: link.expiresAt,
    });
  } catch (err) {
    console.error("CREATE LINK ERROR:", err);
    res.status(500).json({ error: "Could not create review link" });
  }
});

// Public: a customer submits a review through their link. Reviews wait for approval before showing.
router.post("/:token", async (req, res) => {
  try {
    const { token } = req.params;
    const name = typeof req.body?.name === "string" ? req.body.name.trim().slice(0, 80) : "";
    const text = typeof req.body?.text === "string" ? req.body.text.trim().slice(0, 2000) : "";
    const rating = Number(req.body?.rating);

    if (name.length < 2 || text.length < 4 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ error: "Please fill in your name, a rating and a short review." });
    }

    const link = await ReviewLink.findOne({ token, active: true });
    if (!link) return res.status(404).json({ error: "This review link isn't valid." });
    if (link.expiresAt && link.expiresAt < new Date()) return res.status(410).json({ error: "This review link has expired." });
    if (link.uses >= link.maxUses) return res.status(403).json({ error: "This review link has already been used." });

    await Review.create({ name, rating, text, token });
    link.uses += 1;
    await link.save();
    res.json({ success: true });
  } catch (err) {
    console.error("REVIEW ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
