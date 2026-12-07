import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import About from "../components/home/About.jsx";
import ArticleFeature from "../components/home/ArticleFeature.jsx";
import Contact from "../components/home/Contact.jsx";
import Hero from "../components/home/Hero.jsx";
import MetricsStrip from "../components/home/MetricsStrip.jsx";
import Process from "../components/home/Process.jsx";
import ProjectCard from "../components/home/ProjectCard.jsx";
import Footer from "../components/shared/Footer.jsx";
import Header from "../components/shared/Header.jsx";
import Reveal from "../components/shared/Reveal.jsx";
import SEO from "../components/shared/SEO.jsx";
import { portfolio, projects } from "../data/projects.js";

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <SEO
        title={`${portfolio.name} — Product design`}
        description="A portfolio of product design, UX, and frontend work featuring two live websites and a mobile app concept."
      />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <MetricsStrip />
        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-container">
            <Reveal className="section-heading work-heading">
              <span className="eyebrow">Selected work · Two live websites, one concept</span>
              <h2 id="work-title">A little more clarity goes a long way.</h2>
              <p>Explore two live websites alongside a mobile employee check-in concept.</p>
            </Reveal>
            <div className="project-list">
              {projects.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>
        <Process />
        <ArticleFeature />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
