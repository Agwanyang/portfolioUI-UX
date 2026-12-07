import { Link } from "react-router-dom";
import { portfolio } from "../../data/projects.js";
import Marquee from "./Marquee.jsx";

export default function Footer({ previous, next, backToWork = false }) {
  return (
    <footer className="site-footer">
      {(previous || next || backToWork) && (
        <nav className="project-navigation" aria-label="Case study navigation">
          <div className="project-nav-side">
            {previous ? (
              <Link to={`/work/${previous.slug}`}>
                <span>← Previous project</span>
                <strong>{previous.title}</strong>
              </Link>
            ) : <span className="nav-endpoint">Start exploring</span>}
          </div>
          {backToWork && <Link className="back-to-work" to="/#work">← Back to all work</Link>}
          <div className="project-nav-side next-project">
            {next ? (
              <Link to={`/work/${next.slug}`}>
                <span>Next project →</span>
                <strong>{next.title}</strong>
              </Link>
            ) : <span className="nav-endpoint">That’s all for now</span>}
          </div>
        </nav>
      )}
      <Marquee />
      <div className="footer-bottom">
        <Link className="footer-brand" to="/">{portfolio.name}<span>.</span></Link>
        <p>Thoughtful digital experiences, made with care.</p>
        <a href={`mailto:${portfolio.email}`}>Get in touch <span aria-hidden="true">↗</span></a>
        <span className="copyright">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
