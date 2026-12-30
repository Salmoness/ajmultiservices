import { useState } from "react";
import { stories } from "@/site";
import { Img } from "@/Img";

// "From prep to finish": pick a project on the left (a switch above the photos on phones), see it on the right.
export default function Stories() {
  const [active, setActive] = useState(0);
  const [x, setX] = useState(50);
  const s = stories[active];
  return (
    <section className="stories band" id="projects">
      <div className="wrap">
        <p className="eb" style={{ color: "var(--blue)" }}>Project stories</p>
        <h2>From prep to finish</h2>
        <div className="pf">
          <div className="pick">
            <p className="hint">Pick a project to see it from prep to finish</p>
            <div className="list" role="tablist" aria-label="Projects">
              {stories.map((st, i) => (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="story-stage"
                  onClick={() => {
                    setActive(i);
                    setX(50);
                  }}
                >
                  <Img photo={{ src: st.thumb, alt: "" }} sizes="80px" />
                  <span>
                    <b className="full">{st.tab}</b>
                    <b className="short">{st.short}</b>
                    <small>{st.kind}</small>
                  </span>
                  <span className="go" aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </div>
          <div className="stage" id="story-stage" role="tabpanel" aria-live="polite">
            <p className="kind">{s.kind}</p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="vis" key={s.id}>
              {s.compare ? (
                <div className="cmp" style={{ "--x": `${x}%` } as React.CSSProperties}>
                  <Img photo={s.compare.after} sizes="(min-width: 860px) 55vw, 100vw" />
                  <Img className="top" photo={s.compare.before} sizes="(min-width: 860px) 55vw, 100vw" />
                  <span className="l l1">Prep</span>
                  <span className="l l2">Finished</span>
                  <div className="bar" />
                  <input type="range" min="0" max="100" value={x} onChange={(e) => setX(+e.target.value)} aria-label="Drag to compare prep and finished" />
                </div>
              ) : (
                <div className="steps">
                  {s.steps?.map((st) => (
                    <figure key={st.photo.src}>
                      <Img photo={st.photo} sizes="(min-width: 860px) 25vw, 78vw" />
                      <figcaption>{st.label}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
