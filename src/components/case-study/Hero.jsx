import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import ProjectVisual from "../shared/ProjectVisual.jsx";
import Reveal from "../shared/Reveal.jsx";

export default function Hero({ project }) {
  const reduceMotion = useReducedMotion();
  const meta = [
    ["Role", project.role],
    ["Timeline", project.timeline],
    ["Team", project.team],
    ["Tools", project.tools],
    ["Platform", project.platform],
  ];

  return (
    <section className="case-hero" aria-labelledby="project-title">
      <div className="case-hero-inner">
        <Reveal className="case-hero-copy">
          <span className="eyebrow">{project.client} · Sample case study</span>
          <h1 id="project-title">{project.title}</h1>
          <p className="case-hero-hook">{project.hook}</p>
          <Link className="text-link" to="#brief">Explore the case <span aria-hidden="true">↓</span></Link>
          <dl className="case-meta">
            {meta.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <motion.div
          className="case-hero-art"
          style={{ background: project.gradient }}
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.12 }}
        >
          <div className="case-art-orbit" aria-hidden="true" />
          <ProjectVisual
            label={project.title}
            visualType={project.coreFeatures[0].visualType}
            mockupType={project.mockupType}
            alt={`${project.title} concept interface, original placeholder artwork`}
            eager
          />
          <p className="image-caption">A concept exploring a more considered experience.</p>
        </motion.div>
      </div>
      <div className="case-hero-bottom">
        <span>01 — The opportunity</span>
        <Link to="#brief">Scroll to explore <span aria-hidden="true">↓</span></Link>
      </div>
    </section>
  );
}
