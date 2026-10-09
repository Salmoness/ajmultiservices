import { useEffect, useState } from "react";
import { ArrowRight, Building2, Check, House, Mail, MapPin, Menu, Phone, PaintRoller, X } from "lucide-react";
import { contact, process, serviceTowns, services, trustPoints } from "@/site";
import Gallery from "@/Gallery";
import Reviews from "@/Reviews";
import QuoteForm from "@/QuoteForm";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our work" },
  { href: "#process", label: "Process" },
  { href: "#quote", label: "Contact" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:px-8">
        <a href="#top" className="shrink-0" aria-label="AJ Painting Services, back to top">
          <img src="/brand/logo-horizontal-white.svg" alt="AJ Painting Services" width="2016" height="333" className="h-7 w-auto lg:h-9" />
        </a>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-soft lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-white">{l.label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-6 lg:flex">
          <a href={contact.phoneHref} className="text-sm font-bold whitespace-nowrap hover:text-sun">{contact.phone}</a>
          <a href="#quote" className="btn-sun">Free quote</a>
        </div>
        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="border-t border-white/10 bg-ink lg:hidden" aria-label="Mobile">
          <div className="grid px-4 py-2">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-3.5 font-semibold">
                {l.label}
              </a>
            ))}
            <a href={contact.phoneHref} className="py-3.5 font-bold text-sun">Call {contact.phone}</a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <img
        src="/img/hero-1100.webp"
        srcSet="/img/hero-640.webp 640w, /img/hero-1100.webp 1100w, /img/hero-1600.webp 1600w"
        sizes="100vw"
        alt=""
        width="1600"
        height="1143"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-ink/80 lg:bg-transparent lg:bg-linear-to-r lg:from-ink lg:from-30% lg:via-ink/75 lg:to-ink/20" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow text-sun">Orlando &amp; Central Florida</p>
          <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Interior and exterior painting, <span className="swipe whitespace-nowrap">done right</span> the first time.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-soft sm:text-lg">
            Careful prep, clean lines and a crew that respects your home. Get a free written quote for your next project.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#quote" className="btn-sun">Get a free quote <ArrowRight className="h-4 w-4" /></a>
            <a href={contact.phoneHref} className="btn-ghost"><Phone className="h-4 w-4" /> Call {contact.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustRow() {
  return (
    <section className="pattern-blue text-white" aria-label="Why homeowners choose AJ">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {trustPoints.map((t, i) => (
          <li
            key={t}
            className={`flex items-center gap-3 px-4 py-5 text-sm font-semibold sm:px-6 lg:px-8 lg:py-6 ${i % 2 === 0 ? "border-r border-white/15" : ""} ${i < 2 ? "border-b border-white/15 lg:border-b-0" : ""} lg:border-r lg:last:border-r-0`}
          >
            <span className="h-2 w-2 shrink-0 bg-sun" aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

const serviceIcons = { interior: House, exterior: PaintRoller, commercial: Building2 };

function Services() {
  return (
    <section id="services" className="bg-mist py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow text-blue">What we paint</p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Services</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {services.map((s) => {
            const Icon = serviceIcons[s.key];
            return (
              <article key={s.key} className="flex flex-col border-t-4 border-blue bg-white p-6 lg:p-8">
                <span className="flex h-12 w-12 items-center justify-center bg-blue/10 text-blue">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-body">{s.blurb}</p>
                <ul className="mt-5 grid gap-2.5 text-sm text-body">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
                <a href="#quote" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-blue hover:underline">
                  Get a quote <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="bg-ink py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <p className="eyebrow text-sun">How we work</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">A simple process, done carefully</h2>
            <p className="mt-5 leading-7 text-soft">
              AJ Painting Services is a locally owned Central Florida company run by {contact.owner}. We focus on the
              basics that make paint last: proper prep, good materials, and a clean site at the end of every day.
            </p>
            <a href="#quote" className="btn-sun mt-8">Start with a free estimate</a>
          </div>
          <ol className="grid gap-px bg-white/10 sm:grid-cols-2">
            {process.map((step, i) => (
              <li key={step.title} className="bg-ink p-6 lg:p-8">
                <span className="text-4xl font-extrabold text-sun" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ServiceArea() {
  return (
    <section className="border-y border-line bg-white py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-12 lg:px-8">
        <h2 className="flex shrink-0 items-center gap-2 text-lg font-extrabold">
          <MapPin className="h-5 w-5 text-blue" aria-hidden="true" /> Serving Central Florida
        </h2>
        <ul className="flex flex-wrap gap-2">
          {serviceTowns.map((t) => (
            <li key={t} className="border border-line px-3 py-1.5 text-sm font-medium text-body">{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section id="quote" className="bg-mist py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-8">
        <div>
          <p className="eyebrow text-blue">Free quote</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Tell us about your project</h2>
          <p className="mt-5 leading-7 text-body">
            Send a few details and we'll get back to you to set up a free estimate. Prefer to talk? Call or email us directly.
          </p>
          <div className="mt-8 grid gap-3">
            <a href={contact.phoneHref} className="group flex items-center gap-4 bg-white p-4 transition-colors hover:bg-white/70">
              <span className="flex h-11 w-11 items-center justify-center bg-blue text-white"><Phone className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs font-semibold tracking-wider text-body uppercase">Call or text</span>
                <span className="font-bold group-hover:text-blue">{contact.phone}</span>
              </span>
            </a>
            <a href={`mailto:${contact.email}`} className="group flex items-center gap-4 bg-white p-4 transition-colors hover:bg-white/70">
              <span className="flex h-11 w-11 items-center justify-center bg-blue text-white"><Mail className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold tracking-wider text-body uppercase">Email</span>
                <span className="block font-bold break-all group-hover:text-blue">{contact.email}</span>
              </span>
            </a>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink pb-24 text-soft lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="flex items-start gap-5">
          <img src="/brand/badge-white.svg" alt="" width="120" height="120" loading="lazy" className="h-24 w-24 shrink-0" />
          <div>
            <p className="font-extrabold text-white">{contact.business}</p>
            <p className="mt-2 text-sm leading-6">Interior, exterior and commercial painting across {contact.area.replace("Orlando, FL & ", "Orlando and ")}.</p>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-white uppercase">Contact</p>
          <ul className="mt-4 grid gap-2 text-sm">
            <li><a href={contact.phoneHref} className="hover:text-white">{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`} className="break-all hover:text-white">{contact.email}</a></li>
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

function MobileActionBar() {
  // Slides away while the quote section is on screen, so it never covers the form it points to.
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const quote = document.getElementById("quote");
    if (!quote) return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0.15 });
    io.observe(quote);
    return () => io.disconnect();
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgb(0_0_0/0.18)] transition-transform duration-300 motion-reduce:transition-none lg:hidden ${hidden ? "translate-y-full" : ""}`}
      inert={hidden}
    >
      <a href={contact.phoneHref} className="flex items-center justify-center gap-2 bg-blue py-4 text-sm font-extrabold text-white">
        <Phone className="h-4 w-4" /> Call
      </a>
      <a href="#quote" className="flex items-center justify-center bg-sun py-4 text-sm font-extrabold text-ink">Free quote</a>
    </div>
  );
}

export default function Home() {
  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-sun focus:px-4 focus:py-2 focus:font-bold">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <TrustRow />
        <Services />
        <Gallery />
        <Process />
        <Reviews />
        <ServiceArea />
        <Quote />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
