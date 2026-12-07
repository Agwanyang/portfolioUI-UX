import { lazy, Suspense, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";

const Home = lazy(() => import("./pages/Home.jsx"));
const CaseStudy = lazy(() => import("./pages/CaseStudy.jsx"));
const Article = lazy(() => import("./pages/Article.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));
const legacyProjectSlugs = {
  "too-young-to-wed": "harbor-community",
  "performance-app": "employee-check-in-app",
};

export default function App() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <>
      <RouteEffects />
      <Suspense fallback={<div className="route-loading" role="status">Loading portfolio…</div>}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="route-shell"
            key={location.pathname}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/work/:slug" element={<CaseStudy />} />
              <Route path="/writing/the-quiet-power-of-removing-one-more-step" element={<Article />} />
              <Route path="/ux-portfolio" element={<Navigate to="/" replace />} />
              <Route path="/ux-portfolio/:slug" element={<LegacyCaseStudyRedirect />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </Suspense>
    </>
  );
}

function LegacyCaseStudyRedirect() {
  const { slug = "" } = useParams();
  return <Navigate replace to={`/work/${legacyProjectSlugs[slug] || slug}`} />;
}

function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}
