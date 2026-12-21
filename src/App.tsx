import { useEffect, useMemo, useState } from "react";
import { experience, profile, projects, skills, type Project } from "./data";

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  useEffect(() => { document.documentElement.setAttribute("data-bs-theme", theme); }, [theme]);
  return { theme, toggle: () => setTheme(t => (t === "light" ? "dark" : "light")) };
}

function RotatingRole({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI(n => (n + 1) % roles.length), 2200); return () => clearInterval(id); }, [roles.length]);
  return <span key={i} className="role-text">{roles[i]}</span>;
}

const badge = { Complete: "success", "In progress": "warning", Planned: "secondary" } as const;

function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card h-100 project-card">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h3 className="h5 mb-0">{p.title}</h3>
          <span className={`badge text-bg-${badge[p.status]}`}>{p.status}</span>
        </div>
        <p className="mb-2">{p.summary}</p>
        {open && <ul className="small ps-3">{p.details.map(d => <li key={d}>{d}</li>)}</ul>}
        <div className="mb-3">{p.tags.map(t => <span key={t} className="badge rounded-pill text-bg-light border me-1">{t}</span>)}</div>
        <div className="mt-auto d-flex gap-2">
          <button className="btn btn-sm btn-outline-primary" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Hide details" : "Details"}</button>
          {p.github && <a className="btn btn-sm btn-primary" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
          {p.demo && <a className="btn btn-sm btn-success" href={p.demo} target="_blank" rel="noreferrer">Live demo</a>}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [tag, setTag] = useState("All");
  const [query, setQuery] = useState("");
  const tags = useMemo(() => ["All", ...Array.from(new Set(projects.flatMap(p => p.tags)))], []);
  const shown = projects.filter(p => tag === "All" || p.tags.includes(tag));
  const q = query.trim().toLowerCase();

  return (
    <>
      <nav className="navbar navbar-expand sticky-top bg-body-tertiary border-bottom">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#top">{profile.name}</a>
          <div className="navbar-nav ms-auto flex-row gap-3 align-items-center">
            <a className="nav-link" href="#projects">Projects</a>
            <a className="nav-link" href="#skills">Skills</a>
            <a className="nav-link" href="#experience">Experience</a>
            <a className="nav-link" href="#contact">Contact</a>
            <button className="btn btn-sm btn-outline-secondary" onClick={toggle} aria-label="Toggle light and dark theme">{theme === "light" ? "Dark" : "Light"}</button>
          </div>
        </div>
      </nav>

      <header id="top" className="hero text-center">
        <div className="container py-5">
          <h1 className="display-4 fw-bold">{profile.name}</h1>
          <p className="display-6">I am a <RotatingRole roles={profile.roles} /></p>
          <p className="lead mx-auto hero-tagline">{profile.tagline}</p>
          <a className="btn btn-primary btn-lg me-2" href="#projects">See my projects</a>
          <a className="btn btn-outline-secondary btn-lg" href="#contact">Get in touch</a>
        </div>
      </header>

      <main className="container">
        <section id="projects" className="py-5">
          <h2 className="mb-3">Projects</h2>
          <div className="mb-4 d-flex flex-wrap gap-2" role="group" aria-label="Filter projects by tag">
            {tags.map(t => <button key={t} className={`btn btn-sm ${t === tag ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setTag(t)}>{t}</button>)}
          </div>
          <div className="row g-4">{shown.map(p => <div key={p.title} className="col-md-6 col-lg-4"><ProjectCard p={p} /></div>)}</div>
        </section>

        <section id="skills" className="py-5">
          <h2 className="mb-3">Skills</h2>
          <input className="form-control mb-4" style={{ maxWidth: 360 }} placeholder="Search skills (try SQL or React)" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search skills" />
          {Object.entries(skills).map(([group, items]) => {
            const hits = items.filter(s => s.toLowerCase().includes(q));
            return hits.length === 0 ? null : (
              <div key={group} className="mb-3"><h3 className="h6 text-body-secondary">{group}</h3>
                {hits.map(s => <span key={s} className="badge text-bg-primary me-2 mb-2 fs-6 fw-normal">{s}</span>)}</div>
            );
          })}
        </section>

        <section id="experience" className="py-5">
          <h2 className="mb-4">Experience</h2>
          {experience.map(e => (
            <div key={e.org} className="mb-4 border-start border-3 border-primary ps-3">
              <h3 className="h5 mb-0">{e.role}, {e.org}</h3>
              <div className="text-body-secondary mb-2">{e.dates}</div>
              <ul className="mb-0">{e.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
            </div>
          ))}
        </section>

        <section id="contact" className="py-5 text-center">
          <h2 className="mb-3">Contact</h2>
          <a className="btn btn-primary me-2" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn btn-outline-primary me-2" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          {profile.github && <a className="btn btn-outline-primary" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
        </section>
      </main>
      <footer className="text-center text-body-secondary py-4 border-top small">Built with React, TypeScript, and Bootstrap.</footer>
    </>
  );
}
