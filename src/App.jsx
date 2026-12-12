import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import ShaderBackground from "./components/ShaderBackground";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CaseStudy from "./components/CaseStudy";
import NotFound from "./components/NotFound";
import Post from "./components/Post";
import Writing from "./components/Writing";
import "./theme.css";

// Scroll to the top on every page change, or to a requested home section.
function ScrollManager() {
  const { pathname, state } = useLocation();
  useEffect(() => {
    const id = state && state.scrollTo;
    if (id) {
      const t = setTimeout(
        () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
        120,
      );
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, state]);
  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [palette, setPalette] = useState(false);
  const done = useCallback(() => setLoading(false), []);

  // Theme: always follow the device setting. A manual toggle only overrides it for this tab
  // (sessionStorage), so a new visit starts from the device setting again.
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "dark",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#f4f7fc" : "#05060d");
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const sync = () => setTheme(mq.matches ? "light" : "dark");
    // A change of the device setting always wins over an earlier manual toggle.
    const onChange = () => {
      try {
        sessionStorage.removeItem("theme");
      } catch {
        /* ignore */
      }
      sync();
    };
    // Fallback for browsers that skip the change event while the tab is in the background.
    const onVisible = () => {
      try {
        if (sessionStorage.getItem("theme")) return;
      } catch {
        /* ignore */
      }
      sync();
    };
    mq.addEventListener("change", onChange);
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add("theme-anim");
    setTimeout(() => root.classList.remove("theme-anim"), 650);
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      try {
        const device = window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";
        if (next === device) sessionStorage.removeItem("theme");
        else sessionStorage.setItem("theme", next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  // Cmd/Ctrl + K toggles the command palette.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <ShaderBackground />
      <div className="noise" aria-hidden="true" />
      <Cursor />
      <ScrollProgress />

      <AnimatePresence>{loading && <Preloader key="pre" onDone={done} />}</AnimatePresence>

      <Navbar onOpenPalette={() => setPalette(true)} theme={theme} onToggleTheme={toggleTheme} />
      <CommandPalette
        open={palette}
        onClose={() => setPalette(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <ScrollManager />
      <Routes>
        <Route
          path="/"
          element={
            <main>
              <Hero ready={!loading} />
              <Marquee />
              <About />
              <Experience />
              <Projects />
              <Process />
              <Writing />
              <Contact />
            </main>
          }
        />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/writing/:slug" element={<Post />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
