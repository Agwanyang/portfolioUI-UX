import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { portfolio } from "../../data/projects.js";
import Reveal from "../shared/Reveal.jsx";

function AnimatedMetric({ metric }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduceMotion = useReducedMotion();
  const counter = useMotionValue(metric.start);
  const [value, setValue] = useState(metric.start);

  useMotionValueEvent(counter, "change", (latest) => setValue(Math.round(latest)));
  useEffect(() => {
    if (!visible) return undefined;
    if (reduceMotion) {
      counter.set(metric.end);
      return undefined;
    }
    const controls = animate(counter, metric.end, { duration: 1.4, ease: "easeOut" });
    return () => controls.stop();
  }, [counter, metric.end, reduceMotion, visible]);

  const display = metric.range
    ? `${metric.start}% → ${value}%`
    : `${metric.prefix}${value}${metric.suffix}`;

  return (
    <div className="metric-item" ref={ref}>
      <motion.span className="metric-value">{display}</motion.span>
      <p>{metric.label}</p>
      <small>{metric.context}</small>
    </div>
  );
}

export default function MetricsStrip() {
  return (
    <section className="metrics-section" aria-label="Portfolio project highlights">
      <div className="metrics-inner">
        <Reveal className="metrics-heading">
          <span className="eyebrow">From briefs to live websites</span>
          <p>Echelon Insights <span>·</span> Gabeez Green Farms <span>·</span> Two real client projects</p>
        </Reveal>
        <div className="metrics-grid">
          {portfolio.metrics.map((metric, index) => (
            <Reveal key={metric.label} delay={index * 70}>
              <AnimatedMetric metric={metric} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
