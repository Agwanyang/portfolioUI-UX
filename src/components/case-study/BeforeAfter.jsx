import ProjectVisual from "../shared/ProjectVisual.jsx";
import Reveal from "../shared/Reveal.jsx";

export default function BeforeAfter({ project }) {
  const first = project.beforeAfter[0];
  return (
    <section id="before-after" className="case-section section-lilac" aria-labelledby="before-after-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">07 · Before & after</span>
          <h2 id="before-after-title">A more useful way through.</h2>
        </div>
        <div className="comparison-grid">
          <Reveal className="comparison-card">
            <div className="comparison-label"><span>Before</span><strong>{first.before}</strong></div>
            <div className="comparison-art comparison-before">
              <ProjectVisual
                label={first.before}
                visualType="wireframe"
                mockupType={project.mockupType}
                alt={`Original experience concept: ${first.before}`}
              />
              {project.beforeAfter.map((change) => (
                <span className={`annotation-dot annotation-${change.number}`} key={change.number}>{change.number}</span>
              ))}
            </div>
            <p className="image-caption">The original journey left useful answers too late.</p>
          </Reveal>
          <Reveal className="comparison-card" delay={0.1}>
            <div className="comparison-label"><span>After</span><strong>{first.after}</strong></div>
            <div className="comparison-art comparison-after">
              <ProjectVisual
                label={project.title}
                visualType={project.coreFeatures[0].visualType}
                mockupType={project.mockupType}
                alt={`Redesigned experience concept: ${first.after}`}
              />
              {project.beforeAfter.map((change) => (
                <span className={`annotation-dot annotation-${change.number}`} key={change.number}>{change.number}</span>
              ))}
            </div>
            <p className="image-caption">The redesigned flow brings the right detail forward.</p>
          </Reveal>
        </div>
        <ol className="change-legend">
          {project.beforeAfter.map((change) => (
            <Reveal as="li" key={change.number}>
              <span>{change.number}</span>
              <div><strong>{change.title}</strong><p>{change.detail}</p></div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
