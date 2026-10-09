import crypto from "crypto";

// Protects admin-only API routes. The admin page sends the password in the x-admin-key header;
// it must match ADMIN_PASSWORD in backend/.env.
export default function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return res.status(503).json({ error: "Admin password is not set. Add ADMIN_PASSWORD to backend/.env." });
  }
  const given = String(req.get("x-admin-key") || "");
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  if (!crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}
