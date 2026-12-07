import { Link } from "react-router-dom";
import Footer from "../shared/Footer.jsx";
import Header from "../shared/Header.jsx";
import ReadingProgress from "../shared/ReadingProgress.jsx";
import Reveal from "../shared/Reveal.jsx";
import SEO from "../shared/SEO.jsx";
import { portfolio } from "../../data/projects.js";
import PhoneFrame from "../mockups/PhoneFrame.jsx";
import {
  employeeCheckInScreenComponents,
  HomeScreen,
  InteractiveEmployeePhone,
} from "../mockups/EmployeeCheckInScreens.jsx";
import "./EmployeeCheckInCaseStudy.css";

function ScreenGallery({ screens, variant, title, caption }) {
  return (
    <section className={`employee-screen-gallery employee-screen-gallery-${variant}`} aria-label={title}>
      <h3>{title}</h3>
      <div className="employee-phone-gallery" role="group" aria-label={`${title} mobile screens`}>
        {screens.map((screen) => {
          const Screen = employeeCheckInScreenComponents[screen.id];
          return (
            <figure className="employee-phone-gallery-item" key={screen.id}>
              <PhoneFrame variant={variant} label={screen.title}>
                <Screen variant={variant} />
              </PhoneFrame>
              <figcaption>{screen.title}</figcaption>
            </figure>
          );
        })}
      </div>
      <p className="image-caption employee-gallery-caption">{caption}</p>
    </section>
  );
}

export default function EmployeeCheckInCaseStudy({ project, previous, next }) {
  const meta = [
    ["Role", project.role],
    ["Tools", project.tools],
    ["Platform", project.platform],
  ];

  return (
    <>
      <SEO title={`${project.title} — ${portfolio.name}`} description={project.seoDescription} />
      <a className="skip-link employee-checkin-skip-link" href="#employee-checkin-main">Skip to case study</a>
      <ReadingProgress />
      <Header />
      <main className="employee-checkin-study" id="employee-checkin-main">
        <section className="case-hero employee-checkin-hero" aria-labelledby="employee-checkin-title">
          <div className="case-hero-inner">
            <Reveal className="case-hero-copy">
              <span className="eyebrow">{project.badge}</span>
              <h1 id="employee-checkin-title">{project.title}</h1>
              <p className="case-hero-hook">{project.subtitle}</p>
              <div className="employee-checkin-hero-actions">
                <Link className="text-link" to="#brief">
                  Explore the case <span aria-hidden="true">↓</span>
                </Link>
                <button className="employee-prototype-disabled" type="button" disabled>
                  Prototype link coming soon
                </button>
              </div>
              <dl className="case-meta">
                {meta.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <div className="case-hero-art" style={{ background: project.gradient }}>
              <div className="case-art-orbit" aria-hidden="true" />
              <PhoneFrame variant="hifi" label="Check-ins home screen">
                <HomeScreen variant="hifi" />
              </PhoneFrame>
              <p className="image-caption">High-fidelity concept screen, not a supplied product screenshot.</p>
            </div>
          </div>
          <div className="case-hero-bottom">
            <span>01 — The opportunity</span>
            <Link to="#brief">Scroll to explore <span aria-hidden="true">↓</span></Link>
          </div>
        </section>

        <section id="brief" className="case-section section-light" aria-labelledby="employee-brief-title">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">01 · The brief</span>
              <h2 id="employee-brief-title">A mobile module for regular conversations.</h2>
            </div>
            <div className="brief-grid">
              <Reveal><p className="large-copy">{project.summary}</p></Reveal>
              <Reveal className="brief-aside">
                <span className="aside-label">Project type</span>
                <h3>{project.badge}</h3>
                <p>{project.role}</p>
                <div className="aside-rule" />
                <p className="aside-note">This concept has not been launched or tested with real users.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="problem" className="case-section section-dark" aria-labelledby="employee-problem-title">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">02 · The problem</span>
              <h2 id="employee-problem-title">Make performance conversations easier to return to.</h2>
              <p>{project.problem}</p>
            </div>
            <p className="employee-placeholder-callout">
              <strong>Evidence note:</strong> {project.evidenceNote}
            </p>
          </div>
        </section>

        <section id="research" className="case-section section-light" aria-labelledby="employee-research-title">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">03 · Starting assumptions</span>
              <h2 id="employee-research-title">Three assumptions shape the first pass.</h2>
              <p>{project.researchIntroduction}</p>
            </div>
            <ul className="employee-research-list">
              {project.research.map((finding, index) => (
                <li key={finding}>
                  <span>0{index + 1}</span>
                  <p>{finding}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="goals" className="case-section section-lilac" aria-labelledby="employee-goals-title">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">04 · Goals</span>
              <h2 id="employee-goals-title">Keep the important details clear and close.</h2>
            </div>
            <ol className="goal-grid">
              {project.goals.map((goal, index) => (
                <Reveal as="li" className="goal-card" key={goal} delay={index * 0.06}>
                  <span>0{index + 1}</span>
                  <p>{goal}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className="case-section section-light" aria-labelledby="employee-features-title">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">05 · Core features</span>
              <h2 id="employee-features-title">Three useful moments, brought together.</h2>
            </div>
            <div className="feature-grid">
              {project.coreFeatures.map((feature, index) => {
                const FeatureScreen = employeeCheckInScreenComponents[feature.screenId];
                return (
                  <Reveal className="feature-card" key={feature.title} delay={index * 0.06}>
                    <figure>
                      <div className="feature-art employee-feature-phone">
                        <span className="annotation-dot">{index + 1}</span>
                        <PhoneFrame variant="hifi" label={`${feature.title} screen`}>
                          <FeatureScreen variant="hifi" />
                        </PhoneFrame>
                      </div>
                      <figcaption className="image-caption">{feature.caption}</figcaption>
                    </figure>
                    <div className="feature-copy">
                      <span className="feature-count">0{index + 1} — CORE FEATURE</span>
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="process" className="case-section section-dark process-section employee-process-section" aria-labelledby="employee-process-title">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">06 · Process</span>
              <h2 id="employee-process-title">From problem framing to prototype.</h2>
              <p>This concept starts with the brief and moves through wireframing to a local interaction demo. No user-testing outcomes are claimed.</p>
            </div>
            <ol className="process-steps employee-process-steps">
              {project.process.map((step) => (
                <Reveal as="li" className="process-step" key={step.step}>
                  <span>{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <small>{step.artifact}</small>
                </Reveal>
              ))}
            </ol>
            <div className="employee-screen-galleries">
              <ScreenGallery
                screens={project.screens.filter((screen) => screen.group === "core")}
                variant="wireframe"
                title="Wireframes"
                caption="Wireframes of the core features"
              />
              <ScreenGallery
                screens={project.screens.filter((screen) => screen.group === "recognition-feedback")}
                variant="wireframe"
                title="Recognition and Feedback"
                caption="Wireframes of Recognition and Feedback features"
              />
              <section className="employee-interactive-section" aria-labelledby="interactive-prototype-title">
                <div className="employee-interactive-intro">
                  <span className="aside-label">Try the concept</span>
                  <h3 id="interactive-prototype-title">Interactive high-fidelity phone.</h3>
                  <p>Switch screens, adjust goal ratings and submit a check-in. Actions stay in this local prototype.</p>
                </div>
                <InteractiveEmployeePhone screens={project.screens} />
              </section>
              <ScreenGallery
                screens={project.screens}
                variant="hifi"
                title="High-fidelity screens"
                caption="Final high-fidelity screens"
              />
            </div>
          </div>
        </section>

        <section id="challenges" className="case-section section-lilac" aria-labelledby="employee-challenges-title">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">07 · Design challenges</span>
              <h2 id="employee-challenges-title">Make the trade-offs visible.</h2>
            </div>
            <div className="employee-challenge-grid">
              {project.designChallenges.map((challenge, index) => (
                <article className="employee-challenge-card" key={challenge.title}>
                  <span className="employee-challenge-number">0{index + 1}</span>
                  <h3>{challenge.title}</h3>
                  <div className="employee-challenge-detail">
                    <span>{challenge.considerationLabel}</span>
                    <p>{challenge.consideration}</p>
                  </div>
                  <div className="employee-challenge-detail">
                    <span>{challenge.riskLabel}</span>
                    <p>{challenge.risk}</p>
                  </div>
                  {challenge.decision && (
                    <div className="employee-decision">
                      <span>My decision</span>
                      <strong>{challenge.decision}</strong>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="results" className="case-section section-dark employee-results-section" aria-labelledby="employee-results-title">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">08 · Results & learnings</span>
              <h2 id="employee-results-title">A concept, not a measured outcome.</h2>
              <p className="employee-result-status">{project.results}</p>
            </div>
            <div className="employee-results-grid">
              <div>
                <span className="aside-label">Usability test findings</span>
                <p>{project.resultsNote}</p>
              </div>
              <div>
                <span className="aside-label">Learnings</span>
                <p>{project.learnings}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer previous={previous} next={next} backToWork />
    </>
  );
}
