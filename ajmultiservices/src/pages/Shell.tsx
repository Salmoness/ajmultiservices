import type { ReactNode } from "react";

// Simple branded frame for the standalone pages (leave a review, admin, not found).
export default function Shell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className="min-h-screen bg-mist">
      <header className="bg-ink">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-4">
          <a href="/" aria-label="AJ Painting Services home">
            <img src="/brand/logo-horizontal-white.svg" alt="AJ Painting Services" width="2016" height="333" className="h-7 w-auto" />
          </a>
        </div>
      </header>
      <main className={`mx-auto px-4 py-10 sm:py-16 ${wide ? "max-w-5xl" : "max-w-lg"}`}>{children}</main>
    </div>
  );
}

export const inputClass =
  "mt-1.5 block w-full border border-line bg-white px-3.5 py-3 text-base text-ink focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20";
