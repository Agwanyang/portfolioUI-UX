import ProjectVisual from "../shared/ProjectVisual.jsx";
import Reveal from "../shared/Reveal.jsx";

export default function Process({ project }) {
  return (
    <section id="process" className="case-section section-dark process-section" aria-labelledby="process-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">05 · Process</span>
          <h2 id="process-title">Make the complex feel considered.</h2>
          <p>Move between listening, sketching, and testing before the pixels feel precious.</p>
        </div>
        <ol className="process-steps">
          {project.process.map((step, index) => (
            <Reveal as="li" className="process-step" key={step.step} delay={index * 0.04}>
              <span>{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <small>{step.artifact}</small>
            </Reveal>
          ))}
        </ol>
        <Reveal className="wireframe-panel">
          <div>
            <span className="aside-label">Early structure</span>
            <h3>First, make room for the right things.</h3>
            <p>Grayscale wireframes keep the team focused on sequence, hierarchy, and what people need to know.</p>
          </div>
          <figure>
            <ProjectVisual
              label="A clearer journey"
              visualType="wireframe"
              mockupType="laptop"
              alt="Grayscale wireframe layout on a deep indigo canvas"
            />
            <figcaption className="image-caption">Low-fidelity structure, before visual polish.</figcaption>
          </figure>
        </Reveal>
        <div className="hi-fi-grid">
          {project.coreFeatures.slice(0, 3).map((feature, index) => (
            <Reveal as="figure" className="hi-fi-card" key={feature.title} delay={index * 0.06}>
              <ProjectVisual
                label={feature.title}
                visualType={feature.visualType}
                mockupType={project.mockupType}
                alt={`${feature.title} high-fidelity interface concept`}
              />
              <figcaption className="image-caption">{feature.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
