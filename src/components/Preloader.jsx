import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data";
import "./Preloader.css";

const STEPS = ["Booting interface", "Compiling shaders", "Loading components", "Ready"];

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    document.body.classList.add("is-locked");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 200 : 1900;
    const t0 = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(step);
      else setTimeout(onDone, 350);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("is-locked");
    };
  }, [onDone]);

  const stepText = STEPS[Math.min(STEPS.length - 1, Math.floor(n / 26))];

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader-inner">
        <img className="preloader-logo" src={profile.logo} alt="" />
        <div className="preloader-count">
          {String(n).padStart(3, "0")}
          <span>%</span>
        </div>
        <div className="preloader-bar">
          <div className="preloader-fill" style={{ width: `${n}%` }} />
        </div>
        <div className="preloader-step">{stepText}</div>
      </div>
    </motion.div>
  );
}
