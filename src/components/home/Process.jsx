import Reveal from "../shared/Reveal.jsx";
import SectionDivider from "../shared/SectionDivider.jsx";
import { portfolio } from "../../data/projects.js";

export default function Process() {
  return (
    <>
      <SectionDivider tone="paper" />
      <section className="approach-section" aria-labelledby="approach-title">
        <div className="section-container">
          <Reveal className="section-heading">
            <span className="eyebrow">A useful way to work</span>
            <h2 id="approach-title">Good work comes from good questions.</h2>
            <p>A clear, collaborative process helps the team focus on the right problem before falling in love with a solution.</p>
          </Reveal>
          <ol className="approach-grid">
            {portfolio.approach.map((step, index) => (
              <Reveal as="li" className="approach-step" key={step.number} delay={index * 70}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <i aria-hidden="true">{index === 0 ? "⌕" : index === 1 ? "↗" : index === 2 ? "✳" : "✓"}</i>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
