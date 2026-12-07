import Footer from "../shared/Footer.jsx";
import Header from "../shared/Header.jsx";
import ReadingProgress from "../shared/ReadingProgress.jsx";
import Reveal from "../shared/Reveal.jsx";
import SEO from "../shared/SEO.jsx";
import { portfolio } from "../../data/projects.js";
import "./GabeezGreenFarmsCaseStudy.css";

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <Reveal className="gf-section-heading">
      <span className="gf-eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </Reveal>
  );
}

function PlaceholderSlot({ title, index }) {
  return (
    <div
      className="gf-screenshot-slot"
      role="img"
      aria-label={`Screenshot placeholder ${index}: ${title}`}
    >
      <span className="gf-slot-number">{String(index).padStart(2, "0")}</span>
      <span className="gf-slot-frame" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <strong>Screenshot placeholder</strong>
      <span>{title}</span>
      <small>Replace with a real project screenshot</small>
    </div>
  );
}

function ScreenshotGallery({ gallery, startIndex }) {
  return (
    <section className="gf-gallery-section" aria-labelledby={`gf-gallery-${gallery.id}`}>
      <div className="gf-gallery-heading">
        <h3 id={`gf-gallery-${gallery.id}`}>{gallery.title}</h3>
        <span className="gf-gallery-dots" aria-hidden="true"><i /><i /><i /></span>
      </div>
      <div className="gf-gallery-track" role="group" aria-label={`${gallery.title}, scrollable screenshot placeholders`}>
        {gallery.slides.map((slide, index) => (
          <figure className="gf-gallery-item" key={slide}>
            <PlaceholderSlot title={slide} index={startIndex + index} />
            <figcaption>{slide}</figcaption>
          </figure>
        ))}
      </div>
      <p className="gf-gallery-caption">{gallery.caption}</p>
    </section>
  );
}

function ConfirmMark({ children }) {
  return <span className="gf-confirm-mark">{children}</span>;
}

export default function GabeezGreenFarmsCaseStudy({ project, previous, next }) {
  const meta = [
    ["Role", project.role],
    ["Timeline", project.timeline],
    ["Tools", project.tools],
    ["Platform", project.platform],
  ];

  return (
    <>
      <SEO title={`${project.title} — ${portfolio.name}`} description={project.seoDescription} />
      <a className="skip-link" href="#gabeez-main">Skip to case study</a>
      <ReadingProgress />
      <Header />
      <main className="gabeez-study" id="gabeez-main">
        <section className="gf-hero" aria-labelledby="gabeez-title">
          <div className="gf-hero-inner">
            <Reveal className="gf-hero-copy">
              <span className="gf-eyebrow">Real project · Farm brand website</span>
              <h1 id="gabeez-title">{project.title}</h1>
              <p className="gf-hero-hook">{project.oneLineResult}</p>
              <div className="gf-hero-actions">
                <a className="gf-button gf-button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                  View live site <span aria-hidden="true">↗</span>
                </a>
                <a className="gf-button gf-button-secondary" href="#gabeez-brief">
                  Explore the case <span aria-hidden="true">↓</span>
                </a>
              </div>
              <dl className="gf-meta">
                {meta.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value.includes("[") ? <ConfirmMark>{value}</ConfirmMark> : value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal className="gf-hero-preview" delay={0.1}>
              <div className="gf-preview-nav">
                <strong>GABEEZ <span>GREEN FARMS</span></strong>
                <a href={project.liveUrl} target="_blank" rel="noreferrer">Order Now ↗</a>
              </div>
              <div className="gf-preview-content">
                <span className="gf-order-badge"><i aria-hidden="true" /> Now accepting orders</span>
                <h2>Always<br /><em>Fresh</em></h2>
                <p>Down to your household</p>
                <span className="gf-preview-intro">Fresh greenhouse produce, grown with care in Nigeria.</span>
                <div className="gf-floating-products" aria-label="Product groups">
                  {project.products.map((product, index) => (
                    <span className={`gf-floating-tile gf-floating-tile-${index + 1}`} key={product.title}>
                      <i aria-hidden="true">{index === 0 ? "●" : index === 1 ? "◒" : "◆"}</i>
                      {product.title}
                    </span>
                  ))}
                </div>
              </div>
              <p className="gf-preview-note">Illustrative direction based on the supplied brief, not a website screenshot.</p>
            </Reveal>
          </div>
        </section>
        <nav className="gf-site-nav" aria-label="Case study section navigation">
          {project.navigation.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}{item.confirm && <span className="gf-nav-confirm"> · {item.confirm}</span>}
            </a>
          ))}
          <a className="gf-nav-order" href={project.liveUrl} target="_blank" rel="noreferrer">Order Now ↗</a>
        </nav>

        <section className="gf-section gf-section-paper" id="gabeez-brief" aria-labelledby="gf-brief-title">
          <div className="gf-container gf-brief-grid">
            <SectionHeading
              eyebrow="01 / The brief"
              title="Fresh produce, made easier to find and order."
              id="gf-brief-title"
            />
            <Reveal className="gf-brief-copy">
              <p className="gf-lede">{project.summary}</p>
              <p className="gf-confirm-line"><strong>Project context:</strong> <ConfirmMark>{project.client}</ConfirmMark></p>
              <a className="gf-text-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                Visit the live farm website <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          </div>
        </section>

        <section className="gf-section gf-section-dark" id="gabeez-problem" aria-labelledby="gf-problem-title">
          <div className="gf-container">
            <SectionHeading
              eyebrow="02 / The problem"
              title="Build trust, make the range clear, and keep ordering close."
              description="These problem statements are based on the supplied project brief and still need your confirmation."
              id="gf-problem-title"
            />
            <ol className="gf-problem-list">
              {project.problem.map((item, index) => (
                <Reveal as="li" key={item} delay={index * 0.06}>
                  <span>0{index + 1}</span>
                  <p>{item}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="gf-section gf-section-green" id="gabeez-stats" aria-labelledby="gf-stats-title">
          <div className="gf-container">
            <SectionHeading
              eyebrow="03 / At a glance"
              title="A few signals from the farm."
              description="Figures supplied for the page; verify them before publishing."
              id="gf-stats-title"
            />
            <div className="gf-stats-grid">
              {project.stats.map((stat) => (
                <Reveal className="gf-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                  <ConfirmMark>{stat.confirm}</ConfirmMark>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="gf-section gf-section-paper" id="gabeez-story" aria-labelledby="gf-story-title">
          <div className="gf-container">
            <SectionHeading
              eyebrow="04 / Our story"
              title={project.story.title}
              description={project.story.body}
              id="gf-story-title"
            />
            <div className="gf-story-grid">
              <Reveal className="gf-irrigation-card">
                <span className="gf-card-kicker">GROWING APPROACH</span>
                <h3>Drip irrigation</h3>
                <p>{project.story.irrigation}</p>
              </Reveal>
              <div className="gf-story-features">
                {project.story.features.map((feature, index) => (
                  <Reveal className="gf-story-feature" key={feature.title} delay={index * 0.05}>
                    <span>0{index + 1}</span>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <ul className="gf-fact-chips" aria-label="Farm quick facts">
              {project.story.facts.map((fact) => <li key={fact}>{fact}</li>)}
            </ul>
          </div>
        </section>

        <section className="gf-section gf-section-soft" id="gabeez-products" aria-labelledby="gf-products-title">
          <div className="gf-container">
            <SectionHeading
              eyebrow="05 / Products"
              title="Farm Fresh Products"
              description="Three product groups, presented with room for clear details and real farm imagery."
              id="gf-products-title"
            />
            <div className="gf-products-grid">
              {project.products.map((product, index) => (
                <Reveal className={`gf-product-card gf-product-card-${index + 1}`} key={product.title} delay={index * 0.06}>
                  <div className="gf-product-art" aria-hidden="true">
                    {product.varieties.length > 0
                      ? product.varieties.map((variety) => <i className={`gf-pepper gf-pepper-${variety.color}`} key={variety.name} />)
                      : <i className={`gf-product-symbol gf-product-symbol-${index + 1}`} />}
                  </div>
                  <div className="gf-product-copy">
                    <span className="gf-card-kicker">0{index + 1} / FARM PRODUCE</span>
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                    {product.varieties.length > 0 && (
                      <ul className="gf-varieties" aria-label="Bell pepper colours">
                        {product.varieties.map((variety) => <li key={variety.name}>{variety.name}</li>)}
                      </ul>
                    )}
                    {product.tags.length > 0 && (
                      <ul className="gf-product-tags" aria-label={`${product.title} highlights`}>
                        {product.tags.map((tag) => <li key={tag}>{tag}</li>)}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="gf-section gf-section-paper" id="gabeez-difference" aria-labelledby="gf-difference-title">
          <div className="gf-container">
            <SectionHeading
              eyebrow="06 / Why choose us"
              title="The Gabeez Difference"
              description="Use this section to explain the farm’s strengths. Confirm each operational claim before publishing."
              id="gf-difference-title"
            />
            <div className="gf-difference-grid">
              {project.differenceCards.map((card, index) => (
                <Reveal className="gf-difference-card" key={card.title} delay={index * 0.04}>
                  <span>0{index + 1}</span>
                  <h3>{card.title}</h3>
                  {card.confirm
                    ? <ConfirmMark>{card.confirm}</ConfirmMark>
                    : <p>{card.description}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="gf-section gf-section-dark gf-screens-section" id="gabeez-screens" aria-labelledby="gf-screens-title">
          <div className="gf-container">
            <SectionHeading
              eyebrow="07 / Website walkthrough"
              title="A clear route from first impression to order."
              description="Each frame is intentionally labeled. Replace these slots with real screenshots from the live project."
              id="gf-screens-title"
            />
            <div className="gf-walkthrough-grid">
              {project.walkthrough.map((screen, index) => (
                <Reveal className="gf-walkthrough-card" key={screen.title} delay={index * 0.035}>
                  <PlaceholderSlot title={screen.title} index={index + 1} />
                  <h3>{screen.title}</h3>
                  <p>{screen.description}</p>
                </Reveal>
              ))}
            </div>
            <div className="gf-gallery-stack">
              {project.galleries.filter((gallery) => gallery.id !== "mobile").map((gallery, index) => (
                <ScreenshotGallery gallery={gallery} startIndex={index * 3 + 10} key={gallery.id} />
              ))}
            </div>
          </div>
        </section>

        <section className="gf-section gf-section-soft" id="gabeez-goals" aria-labelledby="gf-goals-title">
          <div className="gf-container">
            <SectionHeading
              eyebrow="08 / Goals"
              title="What the website needs to do."
              id="gf-goals-title"
            />
            <ol className="gf-goal-grid">
              {project.goals.map((goal, index) => (
                <Reveal as="li" className="gf-goal-card" key={goal} delay={index * 0.05}>
                  <span>0{index + 1}</span><p>{goal}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="gf-section gf-section-paper" id="gabeez-design" aria-labelledby="gf-design-title">
          <div className="gf-container">
            <SectionHeading
              eyebrow="09 / Design decisions"
              title="A visual system shaped around the farm."
              id="gf-design-title"
            />
            <ul className="gf-design-list">
              {project.designDecisions.map((decision, index) => (
                <Reveal as="li" key={decision} delay={index * 0.04}>
                  <span>0{index + 1}</span><p>{decision}</p>
                </Reveal>
              ))}
            </ul>
            <p className="gf-accessibility-note"><strong>Accessibility:</strong> <ConfirmMark>{project.accessibilityNote}</ConfirmMark></p>
          </div>
        </section>

        <section className="gf-section gf-section-dark" id="gabeez-process" aria-labelledby="gf-process-title">
          <div className="gf-container">
            <SectionHeading
              eyebrow="10 / Process"
              title="From understanding the farm to launch."
              id="gf-process-title"
            />
            <ol className="gf-process-grid">
              {project.process.map((step, index) => (
                <Reveal as="li" key={step} delay={index * 0.04}>
                  <span>0{index + 1}</span><p>{step}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="gf-section gf-section-green gf-contact-section" id="gabeez-contact" aria-labelledby="gf-contact-title">
          <div className="gf-container">
            <SectionHeading
              eyebrow="11 / Ready to order?"
              title="Ready for Fresh Produce?"
              description="The farm’s real contact details are not included yet. Add them before enabling these actions."
              id="gf-contact-title"
            />
            <div className="gf-contact-grid">
              <article className="gf-contact-card">
                <span className="gf-card-kicker">CALL THE FARM</span>
                <h3>Call</h3>
                <p>{project.contact.phone}</p>
                <button type="button" disabled>Add phone number to enable calling</button>
              </article>
              <article className="gf-contact-card">
                <span className="gf-card-kicker">SEND AN EMAIL</span>
                <h3>Email</h3>
                <p>{project.contact.email}</p>
                <button type="button" disabled>Add email address to enable email</button>
              </article>
            </div>
            <div className="gf-cta-band">
              <p>See the live website and its ordering options.</p>
              <a className="gf-button gf-button-dark" href={project.liveUrl} target="_blank" rel="noreferrer">
                Order Now <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="gf-section gf-section-paper" id="gabeez-outcomes" aria-labelledby="gf-outcomes-title">
          <div className="gf-container gf-outcomes-grid">
            <div>
              <SectionHeading
                eyebrow="12 / Results & learning"
                title="A launched website, with outcomes still to add."
                id="gf-outcomes-title"
              />
              <p className="gf-result-summary">{project.resultSummary}</p>
              <p className="gf-placeholder-block"><strong>Verified results:</strong> <ConfirmMark>{project.resultPlaceholder}</ConfirmMark></p>
              <p className="gf-placeholder-block"><strong>What I learned:</strong> <ConfirmMark>{project.learnings}</ConfirmMark></p>
            </div>
            <div className="gf-outcome-art">
              <ScreenshotGallery gallery={project.galleries.find((gallery) => gallery.id === "mobile")} startIndex={16} />
            </div>
          </div>
        </section>

        <section className="gf-project-footer" id="gabeez-blog" aria-label="Farm website links">
          <div className="gf-project-footer-inner">
            <div>
              <span className="gf-eyebrow">GABEEZ GREEN FARMS</span>
              <p>Grown with care.</p>
              <span className="gf-blog-confirm">Blog destination: [CONFIRM page or URL]</span>
            </div>
            <a className="gf-button gf-button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
              Order fresh produce <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
      <Footer previous={previous} next={next} backToWork />
    </>
  );
}
