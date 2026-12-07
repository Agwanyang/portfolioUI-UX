import { portfolio } from "../../data/projects.js";
import Button from "../shared/Button.jsx";
import Reveal from "../shared/Reveal.jsx";

export default function ArticleFeature() {
  const article = portfolio.article;
  return (
    <section className="writing-section" id="writing" aria-labelledby="writing-title">
      <div className="section-container writing-layout">
        <Reveal className="writing-art" aria-label="Abstract editorial cover artwork">
          <div className="writing-cover">
            <span>FIELD NOTES / 01</span>
            <strong>Clarity<br />is a feature.</strong>
            <i aria-hidden="true">✳</i>
          </div>
        </Reveal>
        <Reveal className="writing-copy" delay={100}>
          <span className="eyebrow">{article.category}</span>
          <h2 id="writing-title">{article.title}</h2>
          <p>{article.summary}</p>
          <Button to={article.href} variant="secondary" ariaLabel={`Read article: ${article.title}`}>
            Read the article <span aria-hidden="true">↗</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
