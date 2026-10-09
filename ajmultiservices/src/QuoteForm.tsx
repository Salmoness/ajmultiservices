import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { contact } from "@/site";

const serviceOptions = ["Interior", "Exterior", "Commercial", "Other"];

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-1.5 block w-full border border-line bg-white px-3.5 py-3 text-base text-ink placeholder:text-body/50 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [service, setService] = useState("Interior");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!data.phone?.trim() && !data.email?.trim()) {
      setError("Please add a phone number or an email so we can reach you.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "We couldn't send your request.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't send your request.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start justify-center bg-white p-6 sm:p-10" role="status">
        <CheckCircle2 className="h-10 w-10 text-blue" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-extrabold">Request received</h3>
        <p className="mt-2 leading-7 text-body">
          Thanks for reaching out. We'll contact you soon to set up your free estimate. If it's urgent, call us at{" "}
          <a href={contact.phoneHref} className="font-bold text-blue">{contact.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 bg-white p-6 sm:p-8 lg:p-10" noValidate={false}>
      <fieldset>
        <legend className="text-sm font-semibold">What needs painting?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {serviceOptions.map((opt) => (
            <label
              key={opt}
              className={`cursor-pointer border-2 px-4 py-2 text-sm font-bold transition-colors ${service === opt ? "border-blue bg-blue text-white" : "border-line text-ink hover:border-blue"}`}
            >
              <input type="radio" name="serviceChoice" value={opt} checked={service === opt} onChange={() => setService(opt)} className="sr-only" />
              {opt}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="q-name" className="text-sm font-semibold">Name</label>
        <input id="q-name" name="name" required minLength={2} autoComplete="name" className={field} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="q-phone" className="text-sm font-semibold">Phone</label>
          <input id="q-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(407) 000-0000" className={field} />
        </div>
        <div>
          <label htmlFor="q-email" className="text-sm font-semibold">Email</label>
          <input id="q-email" name="email" type="email" autoComplete="email" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="q-message" className="text-sm font-semibold">Project details</label>
        <textarea
          id="q-message"
          name="message"
          required
          minLength={10}
          rows={4}
          placeholder="Rooms or areas, approximate size, any repairs needed, when you'd like it done"
          className={field}
        />
      </div>

      {/* Hidden from people; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="q-company">Company</label>
        <input id="q-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p className="border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {error} You can also call <a href={contact.phoneHref} className="font-bold underline">{contact.phone}</a> or email{" "}
          <a href={`mailto:${contact.email}`} className="font-bold underline">{contact.email}</a>.
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-sun w-full py-4 text-base disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send my request"}
      </button>
      <p className="text-xs text-body">We'll only use your details to reply about your project.</p>
    </form>
  );
}
