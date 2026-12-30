import { profile, projects } from "../data";

export default function Hero() {
  const done = projects.filter(p => p.status === "Complete").length;
  const stats = [
    { value: "6+", label: "years with production data" },
    { value: String(done), label: "portfolio projects on GitHub" },
    { value: "SQL · Python", label: "Power BI · scikit-learn" },
  ];
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Hello, I am</p>
          <h1>{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
          <p className="intro">{profile.intro}</p>
          <div className="cta">
            <a className="btn-main" href="#projects">See my projects</a>
            <a className="btn-ghost" href="#contact">Get in touch</a>
          </div>
        </div>
        <ul className="stats" aria-label="At a glance">
          {stats.map(s => <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
