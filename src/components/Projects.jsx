import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TbBrandGithub } from "react-icons/tb";
import { projects } from "../data";
import { useTilt } from "../hooks";
import "./Projects.css";

function Project({ p, flip }) {
  const tilt = useTilt(6);
  const host = p.live.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <motion.article
      className={`proj ${flip ? "proj-flip" : ""}`}
      style={{ "--acc": p.accent }}
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="proj-media">
        <div className="proj-glow" />
        <a href={p.live} target="_blank" rel="noreferrer" className="browser tilt" {...tilt} data-cursor aria-label={`Open ${p.title}`}>
          <div className="spot" />
          <div className="browser-bar">
            <i />
            <i />
            <i />
            <span>{host}</span>
          </div>
          <div className="browser-shot">
            <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
          </div>
        </a>
      </div>

      <div className="proj-body">
        <div className="proj-index">{p.index}</div>
        <div className="proj-kind">{p.kind}</div>
        <h3 className="proj-title">{p.title}</h3>
        <p className="proj-desc">{p.description}</p>
        {p.highlights && (
          <ul className="proj-points">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <ul className="proj-tech">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="proj-links">
          <a href={p.live} target="_blank" rel="noreferrer" className="proj-btn proj-btn-main" data-cursor>
            Live site <ArrowUpRight size={17} />
          </a>
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="proj-btn" data-cursor>
              Admin demo
            </a>
          )}
          <a href={p.github} target="_blank" rel="noreferrer" className="proj-btn" data-cursor>
            <TbBrandGithub size={18} /> Source
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title">
            Products that are <span className="grad-text">live</span>, not just concepts.
          </h2>
          <p className="section-lead">
            Every project below is deployed and usable today. Open any browser frame to explore the real thing.
          </p>
        </motion.div>

        <div className="proj-list">
          {projects.map((p, i) => (
            <Project key={p.id} p={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
