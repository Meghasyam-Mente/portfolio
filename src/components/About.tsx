import { why } from "../data";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2>Why data and AI</h2>
        <div className="about-grid">
          <div className="card-plain">
            {why.paragraphs.map(p => <p key={p}>{p}</p>)}
          </div>
          <div className="card-plain">
            <h3>What I am learning next</h3>
            <ul className="learn-list">{why.learning.map(l => <li key={l}>{l}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
