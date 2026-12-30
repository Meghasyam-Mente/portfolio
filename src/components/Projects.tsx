import { useMemo, useState } from "react";
import { projects, type Project } from "../data";

function Card({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="project">
      <div className="project-head">
        <h3>{p.title}</h3>
        <span className={`status ${p.status.replace(" ", "-").toLowerCase()}`}>{p.status}</span>
      </div>
      <p>{p.summary}</p>
      {open && <ul>{p.details.map(d => <li key={d}>{d}</li>)}</ul>}
      <div className="chips">{p.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
      <div className="project-actions">
        <button className="btn-ghost small" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Hide details" : "Details"}</button>
        {p.github && <a className="btn-main small" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
        {p.demo && <a className="btn-main small" href={p.demo} target="_blank" rel="noreferrer">Live demo</a>}
      </div>
    </div>
  );
}

export default function Projects() {
  const [tag, setTag] = useState("All");
  const tags = useMemo(() => ["All", ...Array.from(new Set(projects.flatMap(p => p.tags)))], []);
  const shown = projects.filter(p => tag === "All" || p.tags.includes(tag));
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects by tag">
          {tags.map(t => <button key={t} className={`filter ${t === tag ? "on" : ""}`} onClick={() => setTag(t)}>{t}</button>)}
        </div>
        <div className="project-grid">{shown.map(p => <Card key={p.title} p={p} />)}</div>
      </div>
    </section>
  );
}
