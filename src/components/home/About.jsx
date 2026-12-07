import { portfolio } from "../../data/projects.js";
import Reveal from "../shared/Reveal.jsx";

export default function About() {
  const about = portfolio.about;
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="section-container about-layout">
        <Reveal className="about-art" aria-hidden="true">
          <div className="about-orbit" />
          <div className="about-chip about-chip-one">Human first</div>
          <div className="about-chip about-chip-two">Systems minded</div>
          <div className="about-monogram">{portfolio.mark}<span>.</span></div>
          <div className="about-grid-lines" />
        </Reveal>
        <Reveal className="about-copy" delay={90}>
          <span className="eyebrow">A little about me</span>
          <h2 id="about-title">{about.heading}</h2>
          <p>{about.body}</p>
          <div className="about-lists">
            <div>
              <h3>What I do</h3>
              <ul>{about.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </div>
            <div>
              <h3>Tools I use</h3>
              <ul>{about.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
