import Reveal from "../shared/Reveal.jsx";

export default function Problem({ project }) {
  return (
    <section id="problem" className="case-section section-dark" aria-labelledby="problem-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">02 · The problem</span>
          <h2 id="problem-title">A moment in the experience was getting in the way.</h2>
          <p>{project.problem}</p>
        </div>
        <div className="problem-stats">
          {project.problemStats.map((stat, index) => (
            <Reveal className="problem-stat" key={stat.label} delay={index * 0.08}>
              <span>{stat.value}</span>
              <p>{stat.label}</p>
            </Reveal>
          ))}
        </div>
        <p className="sample-footnote">Sample research metrics · Replace with verified project data.</p>
      </div>
    </section>
  );
}
