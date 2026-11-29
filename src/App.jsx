import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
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

export default function App() {
  const [loading, setLoading] = useState(true);
  const [palette, setPalette] = useState(false);
  const done = useCallback(() => setLoading(false), []);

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

      <Navbar onOpenPalette={() => setPalette(true)} />
      <CommandPalette open={palette} onClose={() => setPalette(false)} />

      <main>
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
