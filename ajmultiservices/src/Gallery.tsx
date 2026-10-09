import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { projects } from "@/site";

export default function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false); // the large photo is only requested once someone opens it
  const current = projects[index];

  const open = (i: number) => {
    setIndex(i);
    setIsOpen(true);
    dialogRef.current?.showModal();
  };
  const step = (d: number) => setIndex((i) => (i + d + projects.length) % projects.length);

  return (
    <section id="work" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-blue">Our work</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Recent projects</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-body">Tap a photo to see it larger.</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:grid-rows-2">
          {projects.map((p, i) => (
            <li key={p.id} className={i === 0 ? "col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
              <button
                type="button"
                onClick={() => open(i)}
                className={`group relative block w-full overflow-hidden bg-mist ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-full" : "aspect-[4/5] lg:aspect-[4/3]"}`}
                aria-label={`View photo: ${p.title}`}
              >
                <img
                  src={`/img/${p.image}-960.webp`}
                  srcSet={`/img/${p.image}-480.webp 480w, /img/${p.image}-960.webp 960w`}
                  sizes={i === 0 ? "(min-width: 1024px) 33vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
                  alt=""
                  width="960"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent px-4 pt-10 pb-3 text-left text-sm font-bold text-white">
                  {p.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-white"
        onClose={() => setIsOpen(false)}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={current.title}
      >
        {isOpen && <figure className="relative">
          <img
            src={`/work/${current.image}.webp`}
            alt={current.title}
            className="max-h-[82vh] w-auto max-w-[92vw] object-contain"
          />
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm font-semibold">
            <span>{current.title}</span>
            <span className="flex gap-2">
              <button type="button" onClick={() => step(-1)} className="bg-white/10 p-2 hover:bg-white/20" aria-label="Previous photo"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => step(1)} className="bg-white/10 p-2 hover:bg-white/20" aria-label="Next photo"><ChevronRight className="h-5 w-5" /></button>
              <button type="button" onClick={() => dialogRef.current?.close()} className="bg-sun p-2 text-ink" aria-label="Close"><X className="h-5 w-5" /></button>
            </span>
          </figcaption>
        </figure>}
      </dialog>
    </section>
  );
}
