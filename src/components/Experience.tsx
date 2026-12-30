import { useState } from "react";
import { timeline } from "../data";

export default function Experience() {
  const [selectedId, setSelectedId] = useState(timeline[0].id);
  const selected = timeline.find(e => e.id === selectedId) ?? timeline[0];

  // Two copies of the list make the scroll loop seamless; the second copy is hidden from keyboards and screen readers.
  const row = (copy: number) => timeline.map(e => (
    <button
      key={`${copy}-${e.id}`}
      className={`strip-card ${e.id === selectedId ? "active" : ""}`}
      onClick={() => setSelectedId(e.id)}
      aria-pressed={e.id === selectedId}
      tabIndex={copy === 1 ? -1 : 0}
      aria-hidden={copy === 1}
    >
      <span className={`badge-box ${e.kind}`}>{e.badge}</span>
      <span className="strip-text">
        <strong>{e.org}</strong>
        <small>{e.kind === "education" ? "Education" : "Experience"} · {e.dates}</small>
      </span>
    </button>
  ));

  return (
    <section id="experience" className="section alt">
      <div className="container">
        <h2>Experience and education</h2>
        <p className="muted">Hover to pause the scroll. Click any card to see the details.</p>
      </div>
      <div className="strip">
        <div className="strip-track">{row(0)}{row(1)}</div>
      </div>
      <div className="container">
        <article className="detail" key={selected.id}>
          <header>
            <span className={`kind ${selected.kind}`}>{selected.kind === "education" ? "Education" : "Experience"}</span>
            <h3>{selected.title}</h3>
            <p className="muted">{selected.org} · {selected.dates}</p>
          </header>
          <ul>{selected.points.map(p => <li key={p}>{p}</li>)}</ul>
          <div className="chips">{selected.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
        </article>
      </div>
    </section>
  );
}
