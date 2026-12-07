import Footer from "../shared/Footer.jsx";
import Header from "../shared/Header.jsx";
import ReadingProgress from "../shared/ReadingProgress.jsx";
import Reveal from "../shared/Reveal.jsx";
import SEO from "../shared/SEO.jsx";
import { portfolio } from "../../data/projects.js";
import "./EchelonCaseStudy.css";

export default function EchelonCaseStudy({ project, previous, next }) {
  const meta = [
    ["My role", project.role],
    ["Timeline", project.timeline],
    ["Team", project.team],
    ["Tools", project.tools],
    ["Platform", project.platform],
  ];

  return (
    <>
      <SEO title={`${project.title} — ${portfolio.name}`} description={project.seoDescription} />
      <a className="skip-link" href="#echelon-main">Skip to case study</a>
      <ReadingProgress className="reading-progress-echelon" />
      <Header />
      <main className="echelon-study" id="echelon-main">
        <section className="echelon-case-hero" id="top" aria-labelledby="echelon-title">
          <div className="echelon-case-hero-inner">
            <Reveal className="echelon-case-copy">
              <span className="echelon-eyebrow">Real client project · Brand website design + build</span>
              <h1 id="echelon-title">{project.heroTitle}<span>.</span></h1>
              <div className="echelon-hero-lines" aria-label={project.heroLines.join(" ")}>
                {project.heroLines.map((line, index) => (
                  <span className={index === project.heroLines.length - 1 ? "line-emphasis" : ""} key={line}>
                    {line}
                  </span>
                ))}
              </div>
              <p>{project.hook}</p>
              <div className="echelon-hero-actions">
                <a className="echelon-button echelon-button-orange" href={project.liveUrl} target="_blank" rel="noreferrer">
                  View live site <span aria-hidden="true">↗</span>
                </a>
                <a className="echelon-button echelon-button-ghost" href="#echelon-brief">
                  Explore the case <span aria-hidden="true">↓</span>
                </a>
              </div>
              <dl className="echelon-meta">
                {meta.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <EchelonHeroGraphic />
          </div>
          <div className="echelon-hero-foot">
            <span>ECHELON INSIGHTS / BRAND WEBSITE</span>
            <a href="#echelon-brief">Scroll to explore <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <nav className="echelon-case-toc" aria-label="Case study contents">
          <a href="#echelon-brief">Brief</a>
          <a href="#echelon-inputs">Inputs</a>
          <a href="#echelon-problem">Challenge</a>
          <a href="#echelon-goals">Goals</a>
          <a href="#echelon-architecture">Structure</a>
          <a href="#echelon-process">Process</a>
          <a href="#echelon-screens">Core features</a>
          <a href="#echelon-decisions">Design decisions</a>
          <a href="#echelon-outcomes">Results</a>
        </nav>

        <section className="echelon-section echelon-section-paper" id="echelon-brief" aria-labelledby="echelon-brief-title">
          <div className="echelon-section-inner echelon-brief-grid">
            <Reveal>
              <span className="echelon-eyebrow">01 / The brief</span>
              <h2 id="echelon-brief-title">A company that builds, not sells.</h2>
            </Reveal>
            <Reveal delay={90} className="echelon-copy-block">
              <p className="echelon-lede">{project.summary}</p>
              <h3>Inputs I worked from</h3>
              <ul className="echelon-signal-list">
                {project.briefSignals.map((signal) => <li key={signal}>{signal}</li>)}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="echelon-section echelon-section-black" id="echelon-inputs" aria-labelledby="echelon-inputs-title">
          <div className="echelon-section-inner">
            <Reveal className="echelon-section-heading">
              <span className="echelon-eyebrow">02 / Discovery & inputs</span>
              <h2 id="echelon-inputs-title">Start with what the brief actually said<span>.</span></h2>
              <p>I used the written brief, colour notes, and published brand narrative as the design inputs—not as a substitute for user research.</p>
            </Reveal>
            <div className="echelon-research-grid">
              {project.researchInputs.map((item, index) => (
                <article className="echelon-research-card" key={item.source}>
                  <span>{`0${index + 1} / ${item.source}`}</span>
                  <p>{item.observation}</p>
                  <div><strong>Design implication</strong><p>{item.implication}</p></div>
                </article>
              ))}
            </div>
            <small className="echelon-research-note">{project.researchNote}</small>
          </div>
        </section>

        <section className="echelon-section echelon-section-paper" id="echelon-problem" aria-labelledby="echelon-problem-title">
          <div className="echelon-section-inner">
            <Reveal className="echelon-section-heading">
              <span className="echelon-eyebrow">03 / The problem & design challenges</span>
              <h2 id="echelon-problem-title">A clear point of view without the agency playbook<span>.</span></h2>
              <p>{project.problem}</p>
              <small className="echelon-confirm-note">{project.problemNote}</small>
            </Reveal>
            <div className="echelon-challenge-grid">
              {project.challenges.map((challenge, index) => (
                <Reveal className="echelon-challenge-card" key={challenge.title} delay={index * 55}>
                  <span>{`0${index + 1} / CHALLENGE`}</span>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.challenge}</p>
                  <div className="echelon-challenge-response">
                    <strong>How I addressed it</strong>
                    <p>{challenge.response}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="echelon-section echelon-section-black" id="echelon-goals" aria-labelledby="echelon-goals-title">
          <div className="echelon-section-inner">
            <Reveal className="echelon-section-heading">
              <span className="echelon-eyebrow">04 / Goals & requirements</span>
              <h2 id="echelon-goals-title">What the experience needed to do<span>.</span></h2>
              <p>These goals translated the brief into practical requirements for the structure, visual system, and contact path.</p>
            </Reveal>
            <ol className="echelon-goal-grid">
              {project.goals.map((goal, index) => (
                <li className="echelon-goal-card" key={goal}>
                  <span>{`0${index + 1}`}</span>
                  <p>{goal}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="echelon-section echelon-section-paper" id="echelon-architecture" aria-labelledby="echelon-architecture-title">
          <div className="echelon-section-inner">
            <Reveal className="echelon-section-heading">
              <span className="echelon-eyebrow">05 / Information architecture</span>
              <h2 id="echelon-architecture-title">Four clear routes into the story<span>.</span></h2>
              <p>The main navigation gives each part of the company's point of view a distinct place.</p>
            </Reveal>
            <div className="echelon-ia-grid">
              {project.informationArchitecture.map((item) => (
                <Reveal className="echelon-ia-card" key={item.label} delay={Number(item.label) * 55}>
                  <span>{item.label}</span>
                  <h3>{item.title}<i>.</i></h3>
                  <p>{item.description}</p>
                </Reveal>
              ))}
            </div>
            <div className="echelon-principles-panel" id="echelon-principles">
              <div>
                <span className="echelon-eyebrow">How we think</span>
                <h3>Principles made easy to scan<span>.</span></h3>
              </div>
              <div className="echelon-principles-grid">
                {project.principles.map((principle) => (
                  <article className="echelon-principle" key={principle.signal}>
                    <span>{principle.signal}</span>
                    <h4>{principle.title}</h4>
                    <p>{principle.description}</p>
                    <i aria-hidden="true" />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="echelon-section echelon-section-black" id="echelon-process" aria-labelledby="echelon-process-title">
          <div className="echelon-section-inner">
            <Reveal className="echelon-section-heading">
              <span className="echelon-eyebrow">06 / Process</span>
              <h2 id="echelon-process-title">From a text brief to a live build<span>.</span></h2>
              <p>One continuous path from understanding the brief to launching the responsive site.</p>
            </Reveal>
            <ol className="echelon-process-list">
              {project.process.map((step) => (
                <Reveal as="li" className="echelon-process-step" key={step.step}>
                  <span>{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <small>{step.artifact}</small>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="echelon-section echelon-section-paper" id="echelon-build" aria-labelledby="echelon-build-title">
          <div className="echelon-section-inner echelon-build-intro">
            <Reveal>
              <span className="echelon-eyebrow">What we build</span>
              <h2 id="echelon-build-title">Systems that are inevitable in hindsight<span>.</span></h2>
            </Reveal>
            <div className="echelon-build-types">
              {project.buildTypes.map((item) => (
                <div key={item.title}>
                  <span aria-hidden="true">↗</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="echelon-section echelon-section-black" id="echelon-screens" aria-labelledby="echelon-screens-title">
          <div className="echelon-section-inner">
            <Reveal className="echelon-section-heading">
              <span className="echelon-eyebrow">07 / Core features</span>
              <h2 id="echelon-screens-title">Six design moves that carry the story<span>.</span></h2>
              <p>Each feature below explains the need it addressed and the design response. The frames are labeled visual stand-ins; replace them with approved project screenshots.</p>
            </Reveal>
            <div className="echelon-screen-gallery">
              {project.coreFeatures.map((feature, index) => (
                <EchelonScreenPlaceholder
                  key={feature.title}
                  project={project}
                  feature={feature}
                  featureNumber={index + 1}
                  screen={project.screenGallery[index]}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="echelon-section echelon-section-paper" id="echelon-decisions" aria-labelledby="echelon-decisions-title">
          <div className="echelon-section-inner">
            <Reveal className="echelon-section-heading">
              <span className="echelon-eyebrow">08 / Design decisions</span>
              <h2 id="echelon-decisions-title">Restraint gives every signal a job<span>.</span></h2>
              <p>My decisions were shaped by the brand's limited palette, direct copy, and evidence-first point of view.</p>
            </Reveal>
            <ol className="echelon-decision-list">
              {project.designDecisions.map((decision, index) => (
                <Reveal as="li" className="echelon-decision" key={decision.label} delay={index * 30}>
                  <span>{`0${index + 1}`}</span>
                  <p><strong>{decision.label}:</strong> {decision.description}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="echelon-long-view" aria-label="The long view">
          <div className="echelon-section-inner">
            <span className="echelon-eyebrow">Built for what comes next</span>
            <h2>{project.longView.firstLine}<br /><span>{project.longView.secondLine}</span></h2>
            <div className="echelon-long-view-tiles">
              {project.longView.tiles.map((tile, index) => <span key={tile}><i>{`0${index + 1}`}</i>{tile}</span>)}
            </div>
          </div>
        </section>

        <section className="echelon-section echelon-section-black" id="echelon-contact" aria-labelledby="echelon-contact-title">
          <div className="echelon-section-inner">
            <Reveal className="echelon-section-heading">
              <span className="echelon-eyebrow">Working with us</span>
              <h2 id="echelon-contact-title">A calm way to start a conversation<span>.</span></h2>
              <p>The site's contact path stays open without turning the experience into a sales funnel.</p>
            </Reveal>
            <div className="echelon-contact-preview">
              <div className="echelon-form-preview" aria-label="Contact form screenshot placeholder">
                <h3>Start a conversation</h3>
                <p>Tell us a little about what you have in mind.</p>
                <div className="echelon-form-fields">
                  {project.contactFields.map((field) => <span key={field}>{field}</span>)}
                  <span className="echelon-message-field">Your message</span>
                </div>
                <button type="button" disabled>Send message · screenshot placeholder</button>
              </div>
              <aside className="echelon-direct-line">
                <span>Prefer a direct line?</span>
                <p>Reach out by email.</p>
                <a href={`mailto:${project.publicContactEmail}`}>{project.publicContactEmail} ↗</a>
              </aside>
            </div>
          </div>
        </section>

        <section className="echelon-section echelon-section-paper" aria-labelledby="echelon-assets-title">
          <div className="echelon-section-inner">
            <Reveal className="echelon-section-heading">
              <span className="echelon-eyebrow">Asset checklist</span>
              <h2 id="echelon-assets-title">Visuals to replace with real project files<span>.</span></h2>
              <p>Each caption identifies the missing source material, so the case study can be updated without guesswork.</p>
            </Reveal>
            <div className="echelon-supplementary-gallery">
              {project.screenGallery.slice(6).map((screen) => (
                <EchelonScreenPlaceholder key={screen.type} project={project} screen={screen} />
              ))}
            </div>
          </div>
        </section>

        <section className="echelon-outcomes" id="echelon-outcomes" aria-labelledby="echelon-outcomes-title">
          <div className="echelon-section-inner">
            <span className="echelon-eyebrow">Outcome · No unverified metrics</span>
            <h2 id="echelon-outcomes-title">{project.resultSummary}</h2>
            <p className="echelon-confirm-note">{project.resultFollowUp}</p>
            <div className="echelon-learning">
              <div>
                <span className="echelon-eyebrow">Learning · To be filled in</span>
                <h3>What I learned from the work<span>.</span></h3>
                <p className="echelon-learning-placeholder">{project.learnings}</p>
              </div>
              <ul>
                {project.learningPrompts.map((prompt) => (
                  <li key={prompt}>
                    <strong>{prompt}</strong>
                    <span>FILL IN: Add your reflection.</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="echelon-next-steps">
              <h3>Next steps before this story is publication-ready</h3>
              <ul>
                {project.nextSteps.map((step) => <li key={step}>{step}</li>)}
              </ul>
            </div>
            <a className="echelon-button echelon-button-orange" href={project.liveUrl} target="_blank" rel="noreferrer">
              View the live Echelon site <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
      <Footer previous={previous} next={next} backToWork />
    </>
  );
}

function EchelonHeroGraphic() {
  return (
    <div className="echelon-hero-graphic" aria-hidden="true">
      <div className="echelon-grid-lines" />
      <div className="echelon-radar-ring echelon-ring-one" />
      <div className="echelon-radar-ring echelon-ring-two" />
      <div className="echelon-radar-ring echelon-ring-three" />
      <svg viewBox="0 0 640 440" role="presentation">
        <path className="echelon-chart-guide" d="M25 350H615M25 270H615M25 190H615M25 110H615" />
        <path className="echelon-chart-line" d="M28 326 C112 320 112 240 203 255 S301 270 363 190 S455 204 510 118 S570 128 610 42" />
        <circle className="echelon-chart-glow" cx="510" cy="118" r="15" />
        <circle className="echelon-chart-point" cx="510" cy="118" r="5" />
      </svg>
      <div className="echelon-chart-label">SIGNAL / 01 <span>+ SIGNAL FOUND</span></div>
    </div>
  );
}

function EchelonScreenPlaceholder({ project, feature, featureNumber, screen }) {
  return (
    <figure className={`echelon-screen-figure echelon-screen-figure-${screen.type}`}>
      <div className="echelon-screen-frame">
        <div className="echelon-browser-bar" aria-hidden="true"><i /><i /><i /><span>echelon-insights / {screen.type}</span></div>
        <div className="echelon-screen">
          {screen.type === "mobile" ? (
            <div className="echelon-mobile-device">
              <div className="echelon-mobile-notch" />
              <ScreenContent project={project} screen={screen} />
            </div>
          ) : (
            <>
              {screen.type !== "footer" && <ScreenNav project={project} />}
              <ScreenContent project={project} screen={screen} feature={feature} />
            </>
          )}
        </div>
      </div>
      <figcaption>
        <strong>{feature ? `${String(featureNumber).padStart(2, "0")} / ${feature.title}` : screen.title}</strong>
        {feature ? (
          <>
            <p className="echelon-feature-summary">{feature.description}</p>
            <dl className="echelon-feature-rationale">
              <div><dt>Challenge</dt><dd>{feature.challenge}</dd></div>
              <div><dt>Design response</dt><dd>{feature.solution}</dd></div>
            </dl>
          </>
        ) : <span>{screen.caption}</span>}
        <small>Visual placeholder · {screen.caption}</small>
      </figcaption>
    </figure>
  );
}

function ScreenNav({ project }) {
  return (
    <div className="echelon-mock-nav">
      <strong>ECHELON<span>INSIGHTS</span></strong>
      <div>
        {project.siteNavigation.map((item) => <span key={item.label}>{item.label}</span>)}
        <b>Reach out <i>↗</i></b>
      </div>
    </div>
  );
}

function ScreenContent({ project, screen, feature }) {
  if (screen.type === "hero" || screen.type === "mobile") {
    return (
      <div className="echelon-screen-hero">
        <span>INDEPENDENT BY CHOICE · ECHELON INSIGHTS</span>
        <h3>{project.heroTitle}<i>.</i></h3>
        <p>{project.heroLines.map((line) => <span key={line}>{line}</span>)}</p>
        <div className="echelon-screen-chart"><i /><i /><i /><i /><b /></div>
      </div>
    );
  }
  if (screen.type === "about") {
    return (
      <div className="echelon-screen-about">
        <div><span>THE GROUP</span><h3>What<br />we are<i>.</i></h3></div>
        <p>Independent. Data driven. Building what we believe the world is missing.</p>
        <strong>If what we've built is useful to you, the door is open.</strong>
        <div className="echelon-screen-icons"><span>↗</span><span>⌁</span><span>◎</span></div>
      </div>
    );
  }
  if (screen.type === "principles") {
    return (
      <div className="echelon-screen-principles">
        {project.principles.map((principle) => (
          <article key={principle.signal}><span>{principle.signal}</span><b>{principle.title}<i>.</i></b><small>{principle.description}</small><em /></article>
        ))}
      </div>
    );
  }
  if (screen.type === "build") {
    return (
      <div className="echelon-screen-build">
        <div className="echelon-radar-art"><i /><i /><i /><b /></div>
        <h3>{project.buildTypes[0].title}<i>.</i></h3>
        <div>{project.buildTypes.map((item) => <span key={item.title}>{item.title}<i>↗</i></span>)}</div>
      </div>
    );
  }
  if (screen.type === "long-view") {
    return (
      <div className="echelon-screen-long-view">
        <span>THE LONG VIEW / 01</span>
        <h3>{project.longView.firstLine}<br /><i>{project.longView.secondLine}</i></h3>
        <div>{project.longView.tiles.map((tile) => <span key={tile}>{tile}</span>)}</div>
      </div>
    );
  }
  if (screen.type === "contact") {
    return (
      <div className="echelon-screen-contact">
        <div><span>THE OPEN DOOR</span><h3>Working<br />with us<i>.</i></h3><p>Start a serious conversation.</p></div>
        <div className="echelon-mini-fields">{project.contactFields.slice(0, 4).map((field) => <span key={field}>{field}</span>)}<b>Reach out ↗</b></div>
      </div>
    );
  }
  if (screen.type === "figma") {
    return (
      <div className="echelon-figma-canvas">
        <span>FIGMA / ECHELON INSIGHTS / SCREENS</span>
        <div><i /><i /><i /><i /></div>
        <small>Frame placeholders · Desktop / Tablet / Mobile</small>
      </div>
    );
  }
  if (screen.type === "specimen") {
    return (
      <div className="echelon-type-specimen">
        <div><span>COLOUR / 01</span><i /><i /><i /></div>
        <div><span>TYPE / 02</span><strong>Build what<br />needs to exist<span>.</span></strong><small>MONOSPACE LABEL / BODY TEXT</small></div>
      </div>
    );
  }
  if (screen.type === "footer") {
    return (
      <div className="echelon-screen-footer">
        <div><span>EXPLORE</span><span>What we are</span><span>How we think</span><span>What we build</span></div>
        <div><span>CONTACT</span><span>{project.publicContactEmail}</span><span>Back to top ↑</span></div>
        <h3>ECHELON <span>INSIGHTS</span></h3>
        <small>INDEPENDENT BY CHOICE. OPEN TO WHAT'S REAL.</small>
      </div>
    );
  }
  return (
    <div className="echelon-screen-default">
      <span>{screen.title}</span>
      <h3>{feature?.title || screen.title}<i>.</i></h3>
      <p>{feature?.description || "Screenshot placeholder"}</p>
    </div>
  );
}
