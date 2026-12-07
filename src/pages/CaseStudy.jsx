import { useParams } from "react-router-dom";
import BeforeAfter from "../components/case-study/BeforeAfter.jsx";
import Brief from "../components/case-study/Brief.jsx";
import DesignChanges from "../components/case-study/DesignChanges.jsx";
import EmployeeCheckInCaseStudy from "../components/case-study/EmployeeCheckInCaseStudy.jsx";
import EchelonCaseStudy from "../components/case-study/EchelonCaseStudy.jsx";
import GabeezGreenFarmsCaseStudy from "../components/case-study/GabeezGreenFarmsCaseStudy.jsx";
import Features from "../components/case-study/Features.jsx";
import Goals from "../components/case-study/Goals.jsx";
import Hero from "../components/case-study/Hero.jsx";
import Impact from "../components/case-study/Impact.jsx";
import Process from "../components/case-study/Process.jsx";
import Problem from "../components/case-study/Problem.jsx";
import Research from "../components/case-study/Research.jsx";
import Footer from "../components/shared/Footer.jsx";
import Header from "../components/shared/Header.jsx";
import ReadingProgress from "../components/shared/ReadingProgress.jsx";
import SEO from "../components/shared/SEO.jsx";
import NotFound from "./NotFound.jsx";
import { portfolio, projects } from "../data/projects.js";

export default function CaseStudy() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];

  if (!project) return <NotFound />;

  const previous = projects[(projectIndex - 1 + projects.length) % projects.length];
  const next = projects[(projectIndex + 1) % projects.length];

  if (project.caseStudyLayout === "echelon") {
    return <EchelonCaseStudy project={project} previous={previous} next={next} />;
  }
  if (project.caseStudyLayout === "employee-check-in-app") {
    return <EmployeeCheckInCaseStudy project={project} previous={previous} next={next} />;
  }
  if (project.caseStudyLayout === "gabeez-green-farms") {
    return <GabeezGreenFarmsCaseStudy project={project} previous={previous} next={next} />;
  }

  return (
    <>
      <SEO title={`${project.title} — ${portfolio.name}`} description={project.seoDescription} />
      <a className="skip-link" href="#case-main">Skip to case study</a>
      <ReadingProgress />
      <Header />
      <Hero project={project} />
      <main id="case-main">
        <Brief project={project} />
        <Problem project={project} />
        <Research project={project} />
        <Goals project={project} />
        <Process project={project} />
        <Features project={project} />
        <BeforeAfter project={project} />
        <DesignChanges project={project} />
        <Impact project={project} />
      </main>
      <Footer previous={previous} next={next} backToWork />
    </>
  );
}
