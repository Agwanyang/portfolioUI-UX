import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { portfolio } from "../../data/projects.js";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Writing", href: "/#writing" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mobileMenu = useRef(null);
  const closeButton = useRef(null);
  const menuButton = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        requestAnimationFrame(() => menuButton.current?.focus());
      }
      if (event.key === "Tab") {
        const focusable = mobileMenu.current?.querySelectorAll(
          'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])',
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  const closeMenu = () => {
    setOpen(false);
    requestAnimationFrame(() => menuButton.current?.focus());
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
        <div className="header-inner">
          <Link className="brand" to="/" aria-label={`${portfolio.name}, home`}>
            <span className="brand-mark" aria-hidden="true">{portfolio.mark}</span>
            <span className="brand-copy">
              <strong>{portfolio.name}<i>.</i></strong>
              <small>Product design / Frontend</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link key={item.label} to={item.href}>{item.label}</Link>
            ))}
            <a href={`mailto:${portfolio.email}`}>Contact</a>
          </nav>
          <button
            ref={menuButton}
            className={`menu-toggle ${open ? "menu-toggle-open" : ""}`}
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span className="menu-icon" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>
      <div
        ref={mobileMenu}
        className={`mobile-menu ${open ? "mobile-menu-open" : ""}`}
        id="mobile-menu"
        aria-hidden={!open}
        role="dialog"
        aria-modal={open ? "true" : undefined}
        aria-label="Site navigation"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="mobile-menu-kicker">Explore</div>
        <nav aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <Link
              key={item.label}
              to={item.href}
              tabIndex={open ? 0 : -1}
              onClick={closeMenu}
            >
              <span>0{index + 1}</span>{item.label}<i aria-hidden="true">↗</i>
            </Link>
          ))}
          <a
            href={`mailto:${portfolio.email}`}
            tabIndex={open ? 0 : -1}
            onClick={closeMenu}
          >
            <span>04</span>Contact<i aria-hidden="true">↗</i>
          </a>
        </nav>
        <button
          ref={closeButton}
          type="button"
          className="mobile-menu-close"
          tabIndex={open ? 0 : -1}
          onClick={closeMenu}
          aria-label="Close navigation menu"
        >
          Close menu <span aria-hidden="true">×</span>
        </button>
      </div>
    </>
  );
}
