import { lazy, Suspense, useState } from "react";
import { profile, projects } from "../data";

const Avatar3D = lazy(() => import("./Avatar3D"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function Placeholder() {
  const initials = profile.name.split(" ").map(w => w[0]).join("");
  return <div className="avatar-fallback" aria-hidden="true">{initials}</div>;
}

export default function Hero() {
  const [webgl] = useState(hasWebGL);
  const done = projects.filter(p => p.status === "Complete").length;
  const stats = [
    { value: "6+", label: "years with production data" },
    { value: String(done), label: "portfolio projects on GitHub" },
    { value: "SQL · Python", label: "Power BI · scikit-learn" },
  ];
  return (
    <section id="top" className="hero">
      <div className="blob b1" /><div className="blob b2" />
      {[1, 2, 3, 4, 5, 6].map(n => <span key={n} className={`pball pb${n}`} aria-hidden="true" />)}
      <div className="container">
        <div className="hero-grid">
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
          <div className="avatar-stage" role="img" aria-label="Animated 3D cartoon character waving while pickleballs bounce">
            {webgl ? <Suspense fallback={<Placeholder />}><Avatar3D /></Suspense> : <Placeholder />}
          </div>
        </div>
        <ul className="stats" aria-label="At a glance">
          {stats.map(s => <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
