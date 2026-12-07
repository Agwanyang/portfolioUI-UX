import ProjectVisual from "../shared/ProjectVisual.jsx";
import Reveal from "../shared/Reveal.jsx";

export default function Features({ project }) {
  return (
    <section id="features" className="case-section section-light" aria-labelledby="features-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">06 · Core features</span>
          <h2 id="features-title">Small shifts, thoughtfully connected.</h2>
        </div>
        <div className="feature-grid">
          {project.coreFeatures.map((feature, index) => (
            <Reveal className="feature-card" key={feature.title} delay={index * 0.07}>
              <figure>
                <div className="feature-art">
                  <span className="annotation-dot">{index + 1}</span>
                  <ProjectVisual
                    label={feature.title}
                    visualType={feature.visualType}
                    mockupType={project.mockupType}
                    alt={`${feature.title} interface concept`}
                  />
                </div>
                <figcaption className="image-caption">{feature.caption}</figcaption>
              </figure>
              <div className="feature-copy">
                <span className="feature-count">0{index + 1} — FEATURE</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
