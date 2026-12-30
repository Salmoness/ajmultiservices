import { useEffect, useState } from "react";
import { Star } from "lucide-react";

type Review = { _id: string; name: string; rating: number; text: string };

// Shows real, approved reviews from the review-link system. The section stays hidden until there is at least one.
export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/reviews", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => Array.isArray(data) && setReviews(data.slice(0, 6)))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="bg-mist py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow text-blue">Reviews</p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">What our customers say</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r._id} className="flex flex-col bg-white p-6 lg:p-8">
              <div className="flex gap-0.5 text-sun" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < r.rating ? "" : "opacity-25"}`} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-7 text-body">“{r.text}”</blockquote>
              <p className="mt-5 text-sm font-bold">{r.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
