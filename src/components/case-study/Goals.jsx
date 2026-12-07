import Reveal from "../shared/Reveal.jsx";

export default function Goals({ project }) {
  return (
    <section id="goals" className="case-section section-lilac" aria-labelledby="goals-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">04 · Goals & requirements</span>
          <h2 id="goals-title">A few clear principles to design toward.</h2>
        </div>
        <ol className="goal-grid">
          {project.goals.map((goal, index) => (
            <Reveal as="li" className="goal-card" key={goal} delay={index * 0.07}>
              <span>0{index + 1}</span>
              <p>{goal}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
