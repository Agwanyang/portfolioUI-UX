import { Link } from "react-router-dom";
import Footer from "../components/shared/Footer.jsx";
import Header from "../components/shared/Header.jsx";
import ReadingProgress from "../components/shared/ReadingProgress.jsx";
import SEO from "../components/shared/SEO.jsx";
import { portfolio } from "../data/projects.js";

export default function Article() {
  const article = portfolio.article;

  return (
    <>
      <SEO
        title={`${article.title} — ${portfolio.name}`}
        description={article.summary}
      />
      <a className="skip-link" href="#article-main">Skip to article</a>
      <ReadingProgress />
      <Header />
      <main className="article-page" id="article-main">
        <header className="article-header section-container">
          <Link className="article-back-link" to="/#writing">← Back to field notes</Link>
          <span className="eyebrow">{article.category}</span>
          <h1>{article.title}</h1>
          <p className="article-deck">{article.summary}</p>
        </header>
        <article className="article-body">
          <p className="article-introduction">{article.introduction}</p>
          {article.sections.map((section) => (
            <section key={section.heading} aria-labelledby={`article-${section.heading}`}>
              <h2 id={`article-${section.heading}`}>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <aside className="article-takeaway">
            <span className="eyebrow">A useful reminder</span>
            <p>{article.takeaway}</p>
          </aside>
          <Link className="text-link article-return-link" to="/#writing">
            Back to the portfolio <span aria-hidden="true">↗</span>
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
