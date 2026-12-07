import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import "../case-study/EmployeeCheckInCaseStudy.css";
import ProjectVisual from "../shared/ProjectVisual.jsx";
import Reveal from "../shared/Reveal.jsx";

export default function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();

  return (
    <Reveal className={`project-card project-card-${index % 2 === 0 ? "left" : "right"}`} delay={index * 70}>
      <motion.article
        className={`project-card-motion ${project.caseStudyLayout === "echelon" ? "project-card-echelon" : ""} ${project.caseStudyLayout === "employee-check-in-app" ? "project-card-employee-checkin" : ""}`}
        whileHover={reduceMotion ? undefined : { y: -7, rotate: index % 2 === 0 ? -0.5 : 0.5 }}
        whileTap={reduceMotion ? undefined : { scale: 0.99 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        <Link
          to={`/work/${project.slug}`}
          className="project-card-link"
          style={{ background: project.gradient }}
          aria-label={`View ${project.title} case study`}
        >
          <div className="project-card-copy">
            <span className="project-card-kicker">0{index + 1} <i /> {project.navLabel}</span>
            <h3>{project.title}</h3>
            <p>{project.oneLineResult}</p>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag.label}>{tag.label}</span>
              ))}
            </div>
            <span className="project-card-action">Explore case study <i aria-hidden="true">↗</i></span>
            {project.placeholder && <small className="sample-label">Sample project · Replace content</small>}
          </div>
          <div className="project-card-art">
            <ProjectVisual
              label={project.caseStudyLayout === "echelon" ? project.navLabel : project.title}
              visualType={project.coreFeatures[0].visualType}
              mockupType={project.mockupType}
              alt={project.cardAlt || `${project.title} interface mockup, original placeholder artwork`}
            />
          </div>
          <span className="project-card-number" aria-hidden="true">0{index + 1}</span>
        </Link>
        {project.liveUrl && (
          <a
            className="project-live-site-button"
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
          >
            View live site <span aria-hidden="true">↗</span>
          </a>
        )}
        {project.caseStudyLayout === "employee-check-in-app" && (
          <button className="project-prototype-disabled" type="button" disabled>
            Prototype link coming soon
          </button>
        )}
      </motion.article>
    </Reveal>
  );
}
