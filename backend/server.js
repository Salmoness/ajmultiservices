import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import compression from "compression";
import cors from "cors";
import "dotenv/config";
import reviewRoutes from "./routes/reviews.js";
import quoteRoutes from "./routes/quotes.js";

const app = express();
const PORT = process.env.PORT || 5001;
const isProd = process.env.NODE_ENV === "production";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dist = path.join(__dirname, "../ajmultiservices/dist");

const allowedOrigins = [
  "https://ajmultiservicesllc.com",
  "https://www.ajmultiservicesllc.com",
  "http://localhost:5173",
];

// Behind a reverse proxy (nginx, Cloudflare, etc.) so req.ip is the visitor's address.
app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(compression());
app.use(express.json({ limit: "20kb" }));
app.use(cors({ origin: allowedOrigins }));

// API routes answer 503 instead of hanging while the database is unavailable.
app.use("/api", (req, res, next) => {
  if (req.path === "/health" || mongoose.connection.readyState === 1) return next();
  res.status(503).json({ error: "Service temporarily unavailable. Please call or email us instead." });
});
app.use("/api/reviews", reviewRoutes);
app.use("/api/quotes", quoteRoutes);
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", db: mongoose.connection.readyState === 1 ? "up" : "down" });
});
app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

if (isProd) {
  // Hashed build files never change, so browsers can keep them for a year. HTML is always re-checked.
  app.use(
    express.static(dist, {
      index: "index.html",
      setHeaders(res, filePath) {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        } else if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "no-cache");
        } else {
          res.setHeader("Cache-Control", "public, max-age=2592000");
        }
      },
    }),
  );

  // Client-side pages get the app shell; anything else is a real 404 (missing files no longer return the home page).
  app.use((req, res) => {
    const isPage = req.method === "GET" && !path.extname(req.path);
    const known = req.path === "/admin" || /^\/review\/[^/]+\/?$/.test(req.path);
    if (!isPage) return res.status(404).type("text").send("Not found");
    res.setHeader("Cache-Control", "no-cache");
    res.status(known ? 200 : 404).sendFile(path.join(dist, "app.html"));
  });
}

// Start the website right away; the database connects (and reconnects) in the background.
app.listen(PORT, () => console.log(`Server running on http://127.0.0.1:${PORT} (${isProd ? "production" : "development"})`));

mongoose.connection.on("connected", () => console.log("MongoDB connected"));
mongoose.connection.on("disconnected", () => console.warn("MongoDB disconnected"));

async function connectDb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
  } catch (err) {
    console.error("Mongo connection error, retrying in 15s:", err.message);
    setTimeout(connectDb, 15000);
  }
}
connectDb();
