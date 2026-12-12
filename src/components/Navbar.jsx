import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, FileDown, Menu, X } from "lucide-react";
import { navLinks, profile } from "../data";
import { useGoSection } from "../hooks";
import { useLocation, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

export default function Navbar({ onOpenPalette, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const goSection = useGoSection();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section is in view for the active indicator.
  useEffect(() => {
    const ids = navLinks.map((l) => l.id);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    if (pathname !== "/") setActive("");
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  const go = (id) => {
    setOpen(false);
    goSection(id);
  };

  const isMac = typeof navigator !== "undefined" && /Mac/i.test(navigator.platform);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-inner">
        <button
          className="nav-logo"
          onClick={() =>
            pathname === "/" ? window.scrollTo({ top: 0, behavior: "smooth" }) : navigate("/")
          }
          aria-label="Back to top"
        >
          <img className="nav-logo-img" src={profile.logo} alt="" width="52" height="48" />
          <span className="nav-logo-text">{profile.name}</span>
        </button>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((l) => (
            <button
              key={l.id}
              className={`nav-link ${active === l.id ? "is-active" : ""}`}
              onClick={() => go(l.id)}
            >
              {l.label}
              {active === l.id && <motion.span layoutId="nav-pill" className="nav-pill" />}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="nav-cmd" onClick={onOpenPalette} aria-label="Open command menu">
            <Command size={14} />
            <span>{isMac ? "Cmd" : "Ctrl"} K</span>
          </button>
          <a className="nav-cmd nav-cv" href={profile.resume} download={profile.resumeName}>
            <FileDown size={14} />
            <span>Resume</span>
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button className="nav-cta" onClick={() => go("contact")}>
            Hire me
          </button>
          <button className="nav-burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-mobile glass"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((l) => (
              <button key={l.id} onClick={() => go(l.id)}>
                {l.label}
              </button>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onOpenPalette();
              }}
            >
              Command menu
            </button>
            <a href={profile.resume} download={profile.resumeName} onClick={() => setOpen(false)}>
              Download resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
