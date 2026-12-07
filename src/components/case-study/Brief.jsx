import { Link } from "react-router-dom";
import Reveal from "../shared/Reveal.jsx";

export default function Brief({ project }) {
  return (
    <section id="brief" className="case-section section-light" aria-labelledby="brief-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">01 · Executive summary</span>
          <h2 id="brief-title">A good place to begin.</h2>
        </div>
        <div className="brief-grid">
          <Reveal><p className="large-copy">{project.summary}</p></Reveal>
          <Reveal className="brief-aside" delay={0.08}>
            <span className="aside-label">The collaboration</span>
            <h3>{project.client}</h3>
            <p>{project.role}</p>
            <div className="aside-rule" />
            <p className="aside-note">Sample project details — replace the client, role, and story with your own.</p>
            <Link className="text-link" to="#problem">See the challenge <span aria-hidden="true">↘</span></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
