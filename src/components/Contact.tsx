import { profile } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="section alt center">
      <div className="container">
        <h2>Contact</h2>
        <p className="muted">Open to data analyst and AI-focused roles.</p>
        <div className="cta center-row">
          <a className="btn-main" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn-ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </section>
  );
}
