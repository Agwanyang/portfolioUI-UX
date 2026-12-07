import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { portfolio } from "../../data/projects.js";
import Button from "../shared/Button.jsx";

const signalCards = [
  { className: "signal-card signal-research", eyebrow: "PRODUCT THINKING", title: "Make complexity legible", icon: "↗" },
  { className: "signal-card signal-flow", eyebrow: "INTERFACE DESIGN", title: "Systems with intent", icon: "03" },
  { className: "signal-card signal-outcome", eyebrow: "FRONTEND BUILD", title: "From Figma to live UI", icon: "✳" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 44]);
  const float = reduceMotion
    ? {}
    : { y: [0, -10, 0], rotate: [0, 1, 0] };

  return (
    <section className="home-hero" aria-labelledby="home-title" ref={heroRef}>
      <div className="home-hero-inner">
        <div className="home-hero-copy">
          <span className="eyebrow hero-eyebrow">Independent · Product design × frontend</span>
          <h1 id="home-title">{portfolio.positioning}</h1>
          <p>{portfolio.introduction}</p>
          <div className="hero-actions">
            <Button to="/#work" variant="primary">View case studies <span aria-hidden="true">↓</span></Button>
            <Button href={`mailto:${portfolio.email}`} variant="text">Get in touch <span aria-hidden="true">↗</span></Button>
          </div>
        </div>
        <motion.div className="hero-art" aria-hidden="true" style={{ y: parallaxY }}>
          <div className="mesh-orb mesh-orb-main" />
          <div className="mesh-orb mesh-orb-small" />
          <div className="mesh-ring mesh-ring-one" />
          <div className="mesh-ring mesh-ring-two" />
          {signalCards.map((card, index) => (
            <motion.div
              className={card.className}
              key={card.className}
              animate={float}
              transition={reduceMotion ? {} : {
                duration: 5 + index,
                delay: index * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="signal-eyebrow">{card.eyebrow}</span>
              <strong>{card.title}</strong>
              <i>{card.icon}</i>
              <div className="signal-lines"><span /><span /><span /></div>
            </motion.div>
          ))}
          <div className="hero-art-caption">Research <span /> Strategy <span /> Design</div>
        </motion.div>
      </div>
      <div className="hero-bottomline">
        <span>Thoughtful digital experiences</span>
        <Link to="/#work">Selected work <span aria-hidden="true">↓</span></Link>
      </div>
    </section>
  );
}
