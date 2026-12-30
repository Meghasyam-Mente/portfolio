import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <h2>Skills</h2>
        <div className="skill-grid">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="card-plain">
              <h3>{group}</h3>
              <div className="chips">{items.map(s => <span key={s} className="chip">{s}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
