import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { services } from "@/site";
import { Img } from "@/Img";

function Sticker() {
  return (
    <div className="sticker" role="img" aria-label="Based in Orlando, Central Florida">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" fill="#ffc72c" />
        <circle cx="100" cy="100" r="88" fill="none" stroke="#15181e" strokeWidth="2" strokeDasharray="2 5" />
        <defs><path id="cp" d="M100,100 m-68,0 a68,68 0 1,1 136,0 a68,68 0 1,1 -136,0" /></defs>
        <g className="ring">
          <text fontFamily="Montserrat,sans-serif" fontWeight="800" fontSize="14.5" fill="#15181e">
            <textPath href="#cp" textLength="424" lengthAdjust="spacing">BASED IN ORLANDO • CENTRAL FLORIDA • </textPath>
          </text>
        </g>
        <circle cx="100" cy="100" r="44" fill="#15181e" />
        <path d="M100 72s-17 15-17 28a17 17 0 0 0 34 0c0-13-17-28-17-28z" fill="#ffc72c" />
        <circle cx="100" cy="100" r="6" fill="#15181e" />
        <text x="100" y="134" textAnchor="middle" fontFamily="Montserrat,sans-serif" fontWeight="800" fontSize="11" fill="#ffc72c" letterSpacing="1">FL</text>
      </svg>
    </div>
  );
}

function Carousel({ i, onOpen }: { i: number; onOpen: (k: number) => void }) {
  const s = services[i];
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  const go = (d: number) => {
    const t = ref.current;
    if (!t) return;
    const n = s.photos.length;
    const next = (Math.round(t.scrollLeft / t.clientWidth) + d + n) % n;
    t.scrollTo({ left: next * t.clientWidth, behavior: "smooth" });
  };
  return (
    <div className="car">
      <div
        className="track"
        ref={ref}
        tabIndex={0}
        aria-label={`${s.title} photos`}
        onScroll={(e) => setK(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {s.photos.map((p, j) => (
          <button key={p.src} type="button" className="shot" onClick={() => onOpen(j)} aria-label={`Enlarge photo: ${p.alt}`}>
            <Img photo={p} sizes="(min-width: 1080px) 33vw, (min-width: 700px) 55vw, 100vw" />
          </button>
        ))}
      </div>
      <span className="count" aria-hidden="true">{k + 1} / {s.photos.length}</span>
      <span className="dots" aria-hidden="true">{s.photos.map((p, j) => <i key={p.src} className={j === k ? "on" : undefined} />)}</span>
      <div className="cnav">
        <button type="button" aria-label="Previous photo" onClick={() => go(-1)}><ChevronLeft className="h-5 w-5" /></button>
        <button type="button" aria-label="Next photo" onClick={() => go(1)}><ChevronRight className="h-5 w-5" /></button>
      </div>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const [view, setView] = useState<[number, number] | null>(null); // [service, photo] in the enlarged view
  const lbRef = useRef<HTMLDialogElement>(null);
  const segRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const touch = useRef({ x: 0, y: 0 });

  const open = (i: number, k: number) => {
    setView([i, k]);
    lbRef.current?.showModal();
  };
  const step = (d: number) =>
    setView((v) => (v ? [v[0], (v[1] + d + services[v[0]].photos.length) % services[v[0]].photos.length] : v));
  const pick = (i: number) => {
    setActive(i);
    // If the pinned switch is in use, bring the card's top back into view.
    const seg = segRef.current, cards = cardsRef.current;
    if (seg && cards && seg.getBoundingClientRect().top < 80) {
      window.scrollTo({ top: cards.getBoundingClientRect().top + window.scrollY - 140, behavior: "smooth" });
    }
  };
  const current = view ? services[view[0]].photos[view[1]] : null;

  return (
    <section className="svc band" id="services">
      <div className="wrap">
        <Sticker />
        <p className="eb" style={{ color: "var(--blue)" }}>What we paint</p>
        <h2>Services</h2>
        <div className="seg" ref={segRef} role="tablist" aria-label="Choose a service">
          {services.map((s, i) => (
            <button key={s.key} type="button" role="tab" id={`sg-${s.key}`} aria-controls={`svc-${s.key}`} aria-selected={i === active} onClick={() => pick(i)}>
              {s.short}
            </button>
          ))}
        </div>
        <div className="cards" ref={cardsRef}>
          {services.map((s, i) => (
            <article key={s.key} id={`svc-${s.key}`} className={`card${i === active ? " on" : ""}`} aria-labelledby={`h-${s.key}`}>
              <Carousel i={i} onOpen={(k) => open(i, k)} />
              <div className="in">
                <h3 id={`h-${s.key}`}>{s.title}</h3>
                <p>{s.blurb}</p>
                <p className="grp">{s.group}</p>
                <a className="lnk" href="#quote">Get a quote <ArrowRight className="inline h-4 w-4" /></a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={lbRef}
        className="lb"
        aria-label="Enlarged photo"
        onClose={() => setView(null)}
        onClick={(e) => e.target === e.currentTarget && lbRef.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
          else if (dy > 80) lbRef.current?.close();
        }}
      >
        {view && current && (
          <figure>
            <img key={current.src} src={`/work/${current.src}.webp`} alt={current.alt} />
            <figcaption>
              <span>{services[view[0]].title} · {view[1] + 1} of {services[view[0]].photos.length}</span>
              <span className="b">
                <button type="button" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft className="m-auto h-5 w-5" /></button>
                <button type="button" aria-label="Next photo" onClick={() => step(1)}><ChevronRight className="m-auto h-5 w-5" /></button>
                <button type="button" className="x" aria-label="Close" onClick={() => lbRef.current?.close()}><X className="m-auto h-5 w-5" /></button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
