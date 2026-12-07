import { Link } from "react-router-dom";
import Footer from "../components/shared/Footer.jsx";
import Header from "../components/shared/Header.jsx";
import SEO from "../components/shared/SEO.jsx";
import { portfolio } from "../data/projects.js";

export default function NotFound() {
  return (
    <>
      <SEO title={`Page not found — ${portfolio.name}`} description="This page could not be found. Explore the selected work instead." />
      <Header />
      <main className="not-found-page">
        <span className="eyebrow">404 · Page not found</span>
        <h1>This page took a different turn.</h1>
        <p>Let’s get you back to the work.</p>
        <Link className="button button-primary" to="/#work">Back to all work <span aria-hidden="true">↗</span></Link>
      </main>
      <Footer />
    </>
  );
}
