import { motion, useReducedMotion, useSpring } from "framer-motion";
import { Link } from "react-router-dom";

export default function Button({
  to,
  href,
  children,
  variant = "primary",
  className = "",
  ariaLabel,
}) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 280, damping: 22 });
  const y = useSpring(0, { stiffness: 280, damping: 22 });

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 7);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 7);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      className="button-motion-shell"
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {to ? (
        <Link className={`button button-${variant} ${className}`} to={to} aria-label={ariaLabel}>
          {children}
        </Link>
      ) : (
        <a
          className={`button button-${variant} ${className}`}
          href={href}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      )}
    </motion.span>
  );
}
