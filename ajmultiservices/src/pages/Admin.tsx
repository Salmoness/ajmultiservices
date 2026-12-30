import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Copy, LogOut, RefreshCw, Star } from "lucide-react";
import Shell, { inputClass } from "./Shell";

type Quote = { _id: string; name: string; phone?: string; email?: string; service?: string; message: string; createdAt: string };
type Review = { _id: string; name: string; rating: number; text: string; createdAt: string };

const KEY_STORAGE = "aj-admin-key";

function readKey() {
  try { return sessionStorage.getItem(KEY_STORAGE) || ""; } catch { return ""; }
}
function saveKey(k: string) {
  try { k ? sessionStorage.setItem(KEY_STORAGE, k) : sessionStorage.removeItem(KEY_STORAGE); } catch { /* storage blocked */ }
}

async function api<T>(key: string, path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", "x-admin-key": key, ...(init.headers || {}) },
  });
  const body = await res.json().catch(() => ({}));
  if (res.status === 401) throw new Error("unauthorized");
  if (!res.ok) throw new Error(body.error || `Request failed (${res.status})`);
  return body as T;
}

const fmt = (d: string) => new Date(d).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });

export default function Admin() {
  const [key, setKey] = useState(readKey);
  const [loginError, setLoginError] = useState("");
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [pending, setPending] = useState<Review[]>([]);
  const [error, setError] = useState("");
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const logout = useCallback(() => { saveKey(""); setKey(""); }, []);

  const load = useCallback(async (k: string) => {
    setBusy(true);
    setError("");
    try {
      const [q, r] = await Promise.all([api<Quote[]>(k, "/api/quotes"), api<Review[]>(k, "/api/reviews/pending")]);
      setQuotes(q);
      setPending(r);
      return true;
    } catch (err) {
      if (err instanceof Error && err.message === "unauthorized") { logout(); return false; }
      setError(err instanceof Error ? err.message : "Could not load data");
      return true;
    } finally {
      setBusy(false);
    }
  }, [logout]);

  useEffect(() => { if (key) load(key); }, [key, load]);

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const k = String(new FormData(e.currentTarget).get("password") || "");
    setLoginError("");
    if (await load(k)) { saveKey(k); setKey(k); } else setLoginError("That password didn't work.");
  }

  async function createLink() {
    setError("");
    setCopied(false);
    try {
      const data = await api<{ reviewUrl: string }>(key, "/api/reviews/create-link", {
        method: "POST",
        body: JSON.stringify({ maxUses: 1, expiresInDays: 14 }),
      });
      setLink(data.reviewUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create link");
    }
  }

  async function copy() {
    try { await navigator.clipboard.writeText(link); setCopied(true); } catch { setCopied(false); }
  }

  async function moderate(id: string, action: "approve" | "delete") {
    try {
      await api(key, action === "approve" ? `/api/reviews/${id}/approve` : `/api/reviews/${id}`, { method: action === "approve" ? "PATCH" : "DELETE" });
      setPending((p) => p.filter((r) => r._id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update review");
    }
  }

  if (!key) {
    return (
      <Shell>
        <form onSubmit={login} className="bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-extrabold">Admin</h1>
          <label htmlFor="a-pass" className="mt-6 block text-sm font-semibold">Password</label>
          <input id="a-pass" name="password" type="password" autoComplete="current-password" required className={inputClass} />
          {loginError && <p className="mt-3 text-sm text-red-700" role="alert">{loginError}</p>}
          <button type="submit" className="btn-sun mt-6 w-full">Sign in</button>
        </form>
      </Shell>
    );
  }

  return (
    <Shell wide>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold">Admin</h1>
        <div className="flex gap-2">
          <button type="button" onClick={() => load(key)} className="inline-flex items-center gap-2 border border-line bg-white px-3 py-2 text-sm font-semibold">
            <RefreshCw className={`h-4 w-4 ${busy ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button type="button" onClick={logout} className="inline-flex items-center gap-2 border border-line bg-white px-3 py-2 text-sm font-semibold">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
      {error && <p className="mt-4 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{error}</p>}

      <section className="mt-8 bg-white p-6">
        <h2 className="text-lg font-extrabold">Review link</h2>
        <p className="mt-1 text-sm text-body">Creates a one-time link (valid 14 days) to send to a customer after a job.</p>
        <button type="button" onClick={createLink} className="btn-sun mt-4">Create review link</button>
        {link && (
          <div className="mt-4 flex gap-2">
            <input readOnly value={link} className={`${inputClass} mt-0 text-sm`} aria-label="Review link" onFocus={(e) => e.currentTarget.select()} />
            <button type="button" onClick={copy} className="inline-flex shrink-0 items-center gap-2 bg-blue px-4 text-sm font-bold text-white">
              <Copy className="h-4 w-4" /> {copied ? "Copied" : "Copy"}
            </button>
          </div>
        )}
      </section>

      <section className="mt-6 bg-white p-6">
        <h2 className="text-lg font-extrabold">Reviews waiting for approval ({pending.length})</h2>
        <p className="mt-1 text-sm text-body">Approved reviews appear on the website.</p>
        <ul className="mt-4 grid gap-3">
          {pending.length === 0 && <li className="text-sm text-body">Nothing waiting.</li>}
          {pending.map((r) => (
            <li key={r._id} className="border border-line p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold">{r.name}</p>
                <span className="flex text-sun" aria-label={`${r.rating} stars`}>
                  {Array.from({ length: r.rating }, (_, i) => <Star key={i} className="h-4 w-4" fill="currentColor" />)}
                </span>
              </div>
              <p className="mt-2 text-sm text-body">{r.text}</p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => moderate(r._id, "approve")} className="bg-blue px-3 py-1.5 text-sm font-bold text-white">Approve</button>
                <button type="button" onClick={() => moderate(r._id, "delete")} className="border border-line px-3 py-1.5 text-sm font-semibold">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 bg-white p-6">
        <h2 className="text-lg font-extrabold">Quote requests ({quotes.length})</h2>
        <ul className="mt-4 grid gap-3">
          {quotes.length === 0 && <li className="text-sm text-body">No requests yet.</li>}
          {quotes.map((q) => (
            <li key={q._id} className="border border-line p-4 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-base font-bold">{q.name} {q.service && <span className="ml-1 bg-mist px-2 py-0.5 text-xs font-semibold text-blue">{q.service}</span>}</p>
                <span className="text-xs text-body">{fmt(q.createdAt)}</span>
              </div>
              <p className="mt-1 flex flex-wrap gap-x-4">
                {q.phone && <a href={`tel:${q.phone}`} className="font-semibold text-blue">{q.phone}</a>}
                {q.email && <a href={`mailto:${q.email}`} className="font-semibold text-blue">{q.email}</a>}
              </p>
              <p className="mt-2 whitespace-pre-line text-body">{q.message}</p>
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
