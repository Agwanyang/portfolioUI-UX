import Reveal from "../shared/Reveal.jsx";

export default function DesignChanges({ project }) {
  return (
    <section id="design-changes" className="case-section section-light" aria-labelledby="changes-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">08 · Design changes</span>
          <h2 id="changes-title">Designed for the moment that matters.</h2>
        </div>
        <ul className="design-change-list">
          {project.designChanges.map((change, index) => (
            <Reveal as="li" className="design-change" key={change.label} delay={index * 0.06}>
              <span className="change-number">0{index + 1}</span>
              <p><strong>{change.label}</strong> {change.description}</p>
              <span className="change-arrow" aria-hidden="true">↗</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
