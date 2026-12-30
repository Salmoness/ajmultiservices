import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import Home from "./Home";

// Used only at build time by scripts/prerender.mjs to turn the home page into static HTML.
export function render() {
  return renderToString(
    <StrictMode>
      <Home />
    </StrictMode>,
  );
}
