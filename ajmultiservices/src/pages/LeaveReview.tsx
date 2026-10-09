import { useState, type FormEvent } from "react";
import { Check, Star } from "lucide-react";
import Shell, { inputClass } from "./Shell";

export default function LeaveReview({ token }: { token: string }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name") || "").trim();
    if (name.length < 2) return setError("Please add your name.");
    if (!rating) return setError("Please choose a star rating.");
    if (text.trim().length < 4) return setError("Please write a short review.");

    setSending(true);
    setError("");
    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(token)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, rating, text: text.trim() }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Submission failed");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setSending(false);
    }
  }

  return (
    <Shell>
      <div className="bg-white p-6 sm:p-8">
        {submitted ? (
          <div className="flex flex-col items-center py-8 text-center" role="status">
            <span className="flex h-14 w-14 items-center justify-center bg-blue text-white"><Check className="h-7 w-7" /></span>
            <h1 className="mt-5 text-2xl font-extrabold">Thank you for your review!</h1>
            <p className="mt-2 text-body">It has been sent to AJ Painting Services. You can close this page.</p>
          </div>
        ) : (
          <>
            <p className="eyebrow text-blue">AJ Painting Services</p>
            <h1 className="mt-3 text-2xl font-extrabold">How did we do?</h1>
            <p className="mt-2 text-sm text-body">Your feedback helps other homeowners and helps us improve.</p>
            <form onSubmit={onSubmit} className="mt-6 grid gap-5">
              <div>
                <label htmlFor="r-name" className="text-sm font-semibold">Your name</label>
                <input id="r-name" name="name" autoComplete="name" className={inputClass} />
              </div>
              <fieldset>
                <legend className="text-sm font-semibold">Rating</legend>
                <div className="mt-1 flex" onMouseLeave={() => setHover(null)}>
                  {[1, 2, 3, 4, 5].map((n) => {
                    const active = n <= (hover ?? rating);
                    return (
                      <button
                        key={n}
                        type="button"
                        onMouseEnter={() => setHover(n)}
                        onClick={() => setRating(n)}
                        aria-label={`${n} star${n > 1 ? "s" : ""}`}
                        aria-pressed={rating === n}
                        className="p-1"
                      >
                        <Star className={`h-8 w-8 ${active ? "text-sun" : "text-line"}`} fill="currentColor" />
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div>
                <label htmlFor="r-text" className="text-sm font-semibold">Your review</label>
                <textarea id="r-text" rows={5} value={text} onChange={(e) => setText(e.target.value)} className={inputClass} />
              </div>
              {error && <p className="border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{error}</p>}
              <button type="submit" disabled={sending} className="btn-sun w-full py-4 disabled:opacity-60">
                {sending ? "Sending…" : "Submit review"}
              </button>
            </form>
          </>
        )}
      </div>
    </Shell>
  );
}
