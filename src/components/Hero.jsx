import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { profile } from "../data";
import { useMagnetic, useScramble, useTypewriter } from "../hooks";
import "./Hero.css";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 36, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

function MagneticLink({ href, className, children, onClick }) {
  const ref = useMagnetic(0.3);
  return (
    <a ref={ref} href={href} className={className} onClick={onClick} data-cursor>
      {children}
    </a>
  );
}

export default function Hero({ ready }) {
  const role = useTypewriter(profile.roles);
  const first = useScramble("JASON", { start: ready });
  const last = useScramble("UGOH", { start: ready });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 120]);
  const fade = useTransform(scrollY, [0, 600], [1, 0]);
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 981px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 981px)");
    const on = () => setWide(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <section className="hero" id="top">
      <motion.div className="hero-inner container" style={wide ? { y, opacity: fade } : undefined}>
        <motion.div
          className="hero-copy"
          variants={container}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          <motion.div variants={rise} className="hero-badge">
            <span className="pulse-dot" />
            Engineer at Mona Technologies. Open to global projects.
          </motion.div>

          <motion.h1 variants={rise} className="hero-name" aria-label={profile.name}>
            <span className="hero-name-line">{first}</span>
            <span className="hero-name-line grad-text">{last}</span>
          </motion.h1>

          <motion.div variants={rise} className="hero-role" aria-live="off">
            <span className="hero-prompt">&gt;</span>
            <span>{role}</span>
            <span className="caret" />
          </motion.div>

          <motion.p variants={rise} className="hero-sub">
            {profile.subhead}
          </motion.p>

          <motion.div variants={rise} className="hero-cta">
            <MagneticLink
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore my work <ArrowUpRight size={18} />
            </MagneticLink>
            <MagneticLink
              href="#contact"
              className="btn btn-ghost"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Start a conversation
            </MagneticLink>
            <a
              href={profile.resume}
              download={profile.resumeName}
              className="btn btn-ghost"
              data-cursor
            >
              <Download size={17} /> Download CV
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92, rotateX: 12 }}
          animate={ready ? { opacity: 1, scale: 1, rotateX: 0 } : {}}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="orbit orbit-1" />
          <div className="orbit orbit-2" />
          <div className="orbit orbit-3" />

          <div className="terminal glass">
            <div className="terminal-bar">
              <i />
              <i />
              <i />
              <span>engineer.js</span>
            </div>
            <pre className="terminal-code">
              <code>
                <span className="c-k">const</span> <span className="c-v">engineer</span>{" "}
                <span className="c-p">=</span> {"{"}
                {"\n"} <span className="c-f">name</span>: <span className="c-s">"Jason Ugoh"</span>,
                {"\n"} <span className="c-f">stack</span>: [<span className="c-s">"React"</span>,{" "}
                <span className="c-s">"Next.js"</span>,{"\n"} <span className="c-s">"Node"</span>,{" "}
                <span className="c-s">"PostgreSQL"</span>],
                {"\n"} <span className="c-f">based</span>: <span className="c-s">"Abuja"</span>,
                {"\n"} <span className="c-f">ships</span>: <span className="c-k">true</span>,{"\n"}{" "}
                <span className="c-f">build</span>() {"{"}
                {"\n"} <span className="c-k">return</span> <span className="c-s">"the future"</span>
                ;{"\n"} {"}"}
                {"\n"}
                {"}"};
              </code>
            </pre>
          </div>

          <motion.div
            className="chip chip-a glass"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <b>React</b>
            <span>Frontend</span>
          </motion.div>
          <motion.div
            className="chip chip-b glass"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <b>Node.js</b>
            <span>API layer</span>
          </motion.div>
          <motion.div
            className="chip chip-c glass"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <b>PostgreSQL</b>
            <span>Data</span>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <ArrowDown size={16} />
      </div>
    </section>
  );
}
