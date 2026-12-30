// Runs after `vite build`: renders the home page to static HTML so visitors (and Google) see content
// before any JavaScript runs. Also writes app.html, an empty shell for /admin and /review/* pages.
import { readFileSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const { render } = await import(pathToFileURL(join(root, "dist-ssr", "entry-server.js")).href);

// Preload the self-hosted font so headings don't wait for the stylesheet to discover it.
const font = readdirSync(join(dist, "assets")).find((f) => f.startsWith("montserrat-latin-wght-normal") && f.endsWith(".woff2"));
const fontTag = font ? `<link rel="preload" as="font" type="font/woff2" href="/assets/${font}" crossorigin />` : "";

const withFont = template.replace("<!--preload-->", fontTag);
writeFileSync(join(dist, "index.html"), withFont.replace("<!--app-->", render()));

// Shell for client-only pages: no hero preload, not indexed.
const shell = withFont
  .replace(/<link rel="preload" as="image"[^>]*>/, "")
  .replace("<!--app-->", "")
  .replace("<head>", '<head>\n    <meta name="robots" content="noindex" />');
writeFileSync(join(dist, "app.html"), shell);

rmSync(join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Pre-rendered home page${font ? " (font preloaded)" : ""}.`);
