import nodemailer from "nodemailer";

// Emails each new quote request to the business inbox through Gmail.
// Needs GMAIL_USER and GMAIL_APP_PASSWORD in backend/.env (a Google "app password", not the normal password).
// Without them, requests are still saved and visible on the /admin page.
const user = process.env.GMAIL_USER;
const pass = process.env.GMAIL_APP_PASSWORD;
const to = process.env.QUOTE_NOTIFY_TO || user;

const transporter = user && pass ? nodemailer.createTransport({ service: "gmail", auth: { user, pass } }) : null;

if (!transporter) console.warn("Quote emails are off: GMAIL_USER / GMAIL_APP_PASSWORD not set.");

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function sendQuoteEmail(q) {
  if (!transporter) return false;
  const lines = [
    ["Name", q.name],
    ["Phone", q.phone || "—"],
    ["Email", q.email || "—"],
    ["Service", q.service || "—"],
  ];
  await transporter.sendMail({
    from: `"AJ Painting website" <${user}>`,
    to,
    replyTo: q.email || undefined,
    subject: `New quote request: ${q.name}${q.service ? ` (${q.service})` : ""}`,
    text: `${lines.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${q.message}`,
    html: `<table style="font-family:Arial,sans-serif;font-size:14px">${lines
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`)
      .join("")}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-line">${esc(q.message)}</p>`,
  });
  return true;
}
