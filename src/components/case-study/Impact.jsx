import Reveal from "../shared/Reveal.jsx";

export default function Impact({ project }) {
  return (
    <section id="impact" className="case-section section-dark impact-section" aria-labelledby="impact-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">09 · Results & impact</span>
          <h2 id="impact-title">Verified results and learnings.</h2>
          <p>Only include outcomes supported by measured or otherwise verified project evidence.</p>
        </div>
        <div className="impact-stats">
          {Array.isArray(project.results) && project.results.map((result, index) => (
            <Reveal className="impact-stat" key={result.label} delay={index * 0.07}>
              <span>{result.value}</span>
              <p>{result.label}</p>
            </Reveal>
          ))}
        </div>
        <div className="impact-notes">
          <Reveal>
            <span className="aside-label">What I learned</span>
            <p>{project.learnings}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="aside-label">What I’d explore next</span>
            <p>{project.nextSteps}</p>
          </Reveal>
        </div>
        <p className="sample-footnote">Add only outcomes supported by verified project data.</p>
      </div>
    </section>
  );
}
