import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TbBrandGithub } from "react-icons/tb";
import { projects } from "../data";
import { useTilt } from "../hooks";
import PlatformDiagram from "./PlatformDiagram";
import "./Projects.css";

function Frame({ p, tilt, children }) {
  const cls = "browser tilt";
  if (p.slug) {
    return (
      <Link
        to={`/work/${p.slug}`}
        className={cls}
        {...tilt}
        data-cursor
        aria-label={`Read the ${p.title} case study`}
      >
        {children}
      </Link>
    );
  }
  return (
    <a
      href={p.live}
      target="_blank"
      rel="noreferrer"
      className={cls}
      {...tilt}
      data-cursor
      aria-label={`Open ${p.title}`}
    >
      {children}
    </a>
  );
}

function Project({ p, flip }) {
  const tilt = useTilt(6);
  const host = p.live
    ? p.live.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "private client platform";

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
        <Frame p={p} tilt={tilt}>
          <div className="spot" />
          <div className="browser-bar">
            <i />
            <i />
            <i />
            <span>{host}</span>
          </div>
          <div className="browser-shot">
            {p.preview === "diagram" ? (
              <div className="browser-diagram">
                <PlatformDiagram />
              </div>
            ) : (
              <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
            )}
          </div>
        </Frame>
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
          {p.slug ? (
            <>
              <Link to={`/work/${p.slug}`} className="proj-btn proj-btn-main" data-cursor>
                Case study <ArrowRight size={17} />
              </Link>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className="proj-btn" data-cursor>
                  Live site <ArrowUpRight size={17} />
                </a>
              )}
            </>
          ) : (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              className="proj-btn proj-btn-main"
              data-cursor
            >
              Live site <ArrowUpRight size={17} />
            </a>
          )}
          {p.demo && !p.slug && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="proj-btn" data-cursor>
              Admin demo
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="proj-btn" data-cursor>
              <TbBrandGithub size={18} /> Source
            </a>
          )}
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
            Every project below is real and in use. Open a live site to try it, or read the case
            study for how it was built. Client work stays private, so its case study uses diagrams
            instead.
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
