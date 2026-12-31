import { lazy, Suspense, useState } from "react";
import { profile, projects } from "../data";

const Scene = lazy(() => import("./DataScene3D"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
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
          <div className="avatar-stage">
            {webgl && <Suspense fallback={null}><div className="scene" aria-hidden="true"><Scene /></div></Suspense>}
            <img className="portrait" src={`${import.meta.env.BASE_URL}me.png`} alt={`Illustrated portrait of ${profile.name}`} />
          </div>
        </div>
        <ul className="stats" aria-label="At a glance">
          {stats.map(s => <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
