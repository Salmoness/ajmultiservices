import { useEffect, useRef, useState } from "react";
import { ArrowRight, Mail, Phone, X } from "lucide-react";
import { contact, process, serviceTowns, smallJobs, trustPoints } from "@/site";
import Services from "@/Services";
import Stories from "@/Stories";
import Reviews from "@/Reviews";
import QuoteForm from "@/QuoteForm";
import { Img } from "@/Img";
import "@/home.css";

// Same order as the sections on the page.
const navLinks = [
  { href: "#area", label: "Service area" },
  { href: "#services", label: "Services" },
  { href: "#small", label: "Small jobs" },
  { href: "#process", label: "How we work" },
  { href: "#projects", label: "Projects" },
  { href: "#quote", label: "Contact" },
];

function Header() {
  const menuRef = useRef<HTMLDialogElement>(null);
  const close = () => menuRef.current?.close();
  return (
    <>
      <header className="hdr">
        <div className="wrap">
          <a href="#top" aria-label="AJ Painting Services, back to top">
            <img src="/brand/logo-horizontal-white.svg" alt="AJ Painting Services" width="2016" height="333" style={{ height: 34, width: "auto" }} />
          </a>
          <nav className="nav" aria-label="Main">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <div className="hact">
            <a className="btn sun hq-btn" href="#quote">Free quote</a>
            <button type="button" className="menu-btn" aria-label="Open menu" aria-haspopup="dialog" aria-controls="menu" onClick={() => menuRef.current?.showModal()}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={menuRef}
        className="msheet"
        id="menu"
        aria-label="Menu"
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) close();
        }}
      >
        <div className="mtop">
          <img src="/brand/logo-horizontal-white.svg" alt="AJ Painting Services" width="2016" height="333" />
          <button type="button" className="mx" aria-label="Close menu" onClick={close}><X className="h-5 w-5" /></button>
        </div>
        <nav aria-label="Sections">
          {navLinks.map((l, i) => (
            <a key={l.href} href={l.href}><span>{String(i + 1).padStart(2, "0")}</span>{l.label}</a>
          ))}
        </nav>
        <div className="mfoot">
          <a className="btn sun" href="#quote">Get a free quote <ArrowRight className="h-4 w-4" /></a>
          <a className="btn ghost" href={contact.phoneHref}>Call {contact.phone}</a>
        </div>
      </dialog>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <img
        className="bg"
        src="/img/garage-doors-960.webp"
        srcSet="/img/garage-doors-960.webp 960w, /img/garage-doors-1600.webp 1600w"
        sizes="100vw"
        alt=""
        width="1600"
        height="1200"
        fetchPriority="high"
      />
      <div className="wrap">
        <div>
          <p className="eb" style={{ color: "var(--sun)" }}>Orlando &amp; Central Florida</p>
          <h1 style={{ marginTop: 18 }}>
            Interior and exterior painting, <span className="hl">done right</span> the first time.
          </h1>
          <p>Careful prep, clean lines and a crew that respects your home. Get a free written quote for your next project.</p>
          <div className="cta">
            <a className="btn sun" href="#quote">Get a free quote <ArrowRight className="h-4 w-4" /></a>
            <a className="btn ghost" href={contact.phoneHref}><Phone className="h-4 w-4" /> Call {contact.phone}</a>
          </div>
          <div className="stats">
            <div><b>Homes</b><span>Kitchens, doors, exteriors</span></div>
            <div><b>Businesses</b><span>Retail, offices, roofs</span></div>
            <div><b>Any size</b><span>One door to a full building</span></div>
          </div>
        </div>
        <div className="mosaic">
          <Img className="a" photo={{ src: "kitchen-finished", alt: "Finished kitchen with repainted gray cabinets" }} sizes="(min-width: 860px) 45vw, 80vw" priority />
          <Img className="b" photo={{ src: "door-finished", alt: "Front door painted deep green" }} sizes="(min-width: 860px) 20vw, 38vw" />
          <span className="chip">Real AJ projects</span>
        </div>
      </div>
    </section>
  );
}

const trustIcons: Record<(typeof trustPoints)[number]["icon"], React.ReactNode> = {
  estimate: <><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>,
  home: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>,
  roller: <><rect x="4" y="3" width="13" height="6" /><path d="M17 6h3v5h-8v3" /><rect x="10" y="14" width="4" height="7" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
};

const Pin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

function TrustAndArea() {
  return (
    <section className="area trust" id="area" aria-label="Why choose AJ and where we work">
      <div className="panel wide trustp">
        <ul>
          {trustPoints.map((t) => (
            <li key={t.title}>
              <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{trustIcons[t.icon]}</svg></span>
              <span><b>{t.title}</b><em>{t.text}</em></span>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap towns-wrap" style={{ paddingBottom: "clamp(40px,5vw,72px)" }}>
        <h2 className="eb" style={{ color: "var(--sun)", fontSize: 13, fontWeight: 700 }}>Serving Orlando and Central Florida</h2>
        <ul className="towns">
          {serviceTowns.map((t, i) => (
            <li key={t} className={i === 0 ? "hq" : undefined}><Pin />{t}{i === 0 && <small>Home base</small>}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SmallJobs() {
  return (
    <section className="small band" id="small">
      <div className="wrap grid">
        <div>
          <p className="eb">Small jobs welcome</p>
          <h2>One door or a whole building</h2>
          <p>No job is too small. We repaint single doors, trim, touch-ups and accent walls with the same prep and care as a full repaint.</p>
          <ul>{smallJobs.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <a className="btn sun" href="#quote" style={{ marginTop: 24 }}>Ask about a small job</a>
          <img className="seal" src="/brand/badge-outline-deepgray.svg" alt="" width="108" height="108" loading="lazy" />
        </div>
        {smallJobs.photos.map((p) => <Img key={p.src} photo={p} sizes="(min-width: 860px) 28vw, 50vw" />)}
        <Img className="xl" photo={smallJobs.widePhoto} sizes="20vw" />
      </div>
    </section>
  );
}

function HowWeWork() {
  const listRef = useRef<HTMLOListElement>(null);
  const [step, setStep] = useState(0);
  const onScroll = () => {
    const el = listRef.current;
    const li = el?.children[0] as HTMLElement | undefined;
    if (!el || !li) return;
    setStep(Math.min(process.length - 1, Math.round(el.scrollLeft / (li.offsetWidth + 12))));
  };
  return (
    <section className="proc band" id="process">
      <img className="wm" src="/brand/mark-white.svg" alt="" loading="lazy" />
      <div className="wrap grid">
        <div>
          <p className="eb" style={{ color: "var(--sun)" }}>How we work</p>
          <h2>A simple process, done carefully</h2>
          <p>
            AJ Painting Services is a locally owned Central Florida company run by {contact.owner}. We focus on the basics that make paint last:
            proper prep, good materials, and a clean site at the end of every day.
          </p>
          <figure className="crew" style={{ marginInline: 0, marginBottom: 0 }}>
            <Img photo={{ src: "crew-ladder", alt: "AJ painter on a ladder painting a store ceiling" }} sizes="(min-width: 860px) 38vw, 100vw" />
            <span>On the job</span>
          </figure>
        </div>
        <div className="plwrap">
          <ol className="pl" ref={listRef} onScroll={onScroll}>
            {process.map((s, i) => (
              <li key={s.title}>
                <Img photo={{ src: s.photo, alt: "" }} sizes="(min-width: 860px) 28vw, 84vw" />
                <span className="n" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="plbar" aria-hidden="true">
            <span>Step {step + 1} of {process.length}</span>
            <i><b style={{ width: `${((step + 1) / process.length) * 100}%` }} /></i>
            <em>Swipe →</em>
          </div>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="quote band" id="quote">
      <img src="/img/storefront-night-960.webp" srcSet="/img/storefront-night-960.webp 960w, /img/storefront-night-1600.webp 1600w" sizes="100vw" alt="" loading="lazy" />
      <div className="wrap grid">
        <div>
          <p className="eb" style={{ color: "var(--sun)" }}>Free quote</p>
          <h2>Tell us about your project</h2>
          <p>Send a few details and we'll get back to you to set up a free estimate. Prefer to talk? Call or email us directly.</p>
          <div className="qcontact">
            <a href={contact.phoneHref}><span className="qi"><Phone className="h-5 w-5" /></span><span><small>Call or text</small><b>{contact.phone}</b></span></a>
            <a href={`mailto:${contact.email}`}><span className="qi"><Mail className="h-5 w-5" /></span><span><small>Email</small><b className="break-all">{contact.email}</b></span></a>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-soft">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr] lg:px-8">
        <div className="flex items-start gap-5 md:col-span-2 lg:col-span-1">
          <img src="/brand/badge-white.svg" alt="" width="120" height="120" loading="lazy" className="h-24 w-24 shrink-0" />
          <div>
            <img src="/brand/logo-horizontal-white.svg" alt={contact.business} width="2016" height="333" loading="lazy" className="h-8 w-auto" />
            <p className="mt-3 text-sm leading-6">Interior, exterior and commercial painting across {contact.area.replace("Orlando, FL & ", "Orlando and ")}.</p>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-white uppercase">Contact</p>
          <ul className="mt-4 grid gap-2 text-sm">
            <li><a href={contact.phoneHref} className="hover:text-white">{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a></li>
            <li>{contact.area}</li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-white uppercase">Explore</p>
          <ul className="mt-4 grid gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-white">{l.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {contact.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Phones only: slides up once the hero is out of view, and steps aside while the quote form is on screen.
function MobileActionBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero");
    const quote = document.getElementById("quote");
    if (!hero || !quote) return;
    const vis = { hero: true, quote: false };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (vis[e.target.id as "hero" | "quote"] = e.isIntersecting));
        setShow(!vis.hero && !vis.quote);
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    io.observe(hero);
    io.observe(quote);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`mbar${show ? " show" : ""}`} inert={!show} aria-label="Quick contact">
      <a className="btn ghost" href={contact.phoneHref}><Phone className="h-4 w-4" /> Call</a>
      <a className="btn sun" href="#quote">Free quote <ArrowRight className="h-4 w-4" /></a>
    </div>
  );
}

export default function Home() {
  return (
    <div id="top" className="home">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-sun focus:px-4 focus:py-2 focus:font-bold">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <TrustAndArea />
        <Services />
        <SmallJobs />
        <HowWeWork />
        <Stories />
        <Reviews />
        <Quote />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
