import { hobbies } from "../data";

export default function Interests() {
  if (hobbies.length === 0) return null;
  return (
    <section id="interests" className="section">
      <div className="container">
        <h2>Outside of work</h2>
        <div className="skill-grid">
          {hobbies.map(h => <div key={h.name} className="card-plain"><h3>{h.name}</h3><p>{h.note}</p></div>)}
        </div>
      </div>
    </section>
  );
}
