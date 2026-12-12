import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play } from "lucide-react";
import { TbBrandGithub } from "react-icons/tb";
import { projects } from "../data";
import { useCountUp } from "../hooks";
import NotFound from "./NotFound";
import PlatformDiagram from "./PlatformDiagram";
import "./CaseStudy.css";

const rise = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

function Stat({ value, suffix = "", label }) {
  const [ref, n] = useCountUp(value);
  return (
    <div className="cs-stat">
      <strong>
        <span ref={ref}>{n.toLocaleString("en-US")}</span>
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

// Click-to-load YouTube player: only the thumbnail loads up front; the player loads when play is pressed.
function VideoPlayer({ url, title }) {
  const [playing, setPlaying] = useState(false);
  const m = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  if (!m) return null;
  const id = m[1];
  return (
    <div className="cs-video">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="cs-video-btn"
          onClick={() => setPlaying(true)}
          aria-label={`Play the ${title}`}
          data-cursor
        >
          <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" loading="lazy" />
          <span className="cs-play">
            <Play size={30} fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}

function LiveEmbed({ url, title, note }) {
  const [on, setOn] = useState(false);
  return (
    <>
      <div className="cs-embed">
        <div className="browser-bar">
          <i />
          <i />
          <i />
          <span>{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
        </div>
        {on ? (
          <iframe
            src={url}
            title={title}
            loading="lazy"
            allow="camera; clipboard-write; clipboard-read; fullscreen"
            sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups"
            referrerPolicy="no-referrer"
          />
        ) : (
          <button type="button" className="cs-embed-btn" onClick={() => setOn(true)} data-cursor>
            <span className="cs-play">
              <Play size={30} fill="currentColor" />
            </span>
            <strong>Load the live app</strong>
            <small>The app runs inside your browser.</small>
          </button>
        )}
      </div>
      {note && <p className="cs-embed-note">{note}</p>}
      <p className="cs-embed-note">
        Not loading, or too small?{" "}
        <a href={url} target="_blank" rel="noreferrer">
          Open it in a new tab <ArrowUpRight size={14} />
        </a>
      </p>
    </>
  );
}

function Heading({ eyebrow, title }) {
  return (
    <motion.div {...rise} className="cs-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="cs-h2">{title}</h2>
    </motion.div>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const list = projects.filter((p) => p.slug);
  const idx = list.findIndex((p) => p.slug === slug);
  if (idx === -1) return <NotFound />;
  const p = list[idx];
  const c = p.caseStudy;
  const next = list.length > 1 ? list[(idx + 1) % list.length] : null;

  return (
    <main className="cs" style={{ "--acc-p": p.accent }}>
      <section className="cs-hero container">
        <motion.button
          className="cs-back"
          onClick={() => navigate("/", { state: { scrollTo: "projects" } })}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          data-cursor
        >
          <ArrowLeft size={16} /> All projects
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Case study / {p.kind}</span>
          <h1 className="cs-title">{p.title}</h1>
          <p className="cs-tagline">{c.tagline}</p>

          <div className="cs-actions">
            {p.live && (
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
            {c.embed && (
              <a href="#try" className="proj-btn proj-btn-main" data-cursor>
                Try it here
              </a>
            )}
            {p.video && (
              <a href="#walkthrough" className="proj-btn" data-cursor>
                Watch walkthrough
              </a>
            )}
            {p.demo && (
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
          {c.note && <p className="cs-note">{c.note}</p>}
        </motion.div>

        <motion.dl
          className="cs-meta glass"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
        >
          <div>
            <dt>Role</dt>
            <dd>{c.role}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>{c.type}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{c.status}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{p.tech.join(", ")}</dd>
          </div>
        </motion.dl>
      </section>

      <div className="cs-cover container">
        <motion.div {...rise} className="cs-shot cs-shot-lg">
          <div className="browser-bar">
            <i />
            <i />
            <i />
            <span>
              {c.diagram
                ? "System architecture"
                : p.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </span>
          </div>
          {c.diagram ? (
            <>
              <div className="cs-diagram">
                <PlatformDiagram />
              </div>
              <p className="cs-hint">Swipe sideways to see the whole diagram</p>
            </>
          ) : (
            <img src={c.gallery[0].src} alt={c.gallery[0].alt} />
          )}
        </motion.div>
      </div>

      <section className="cs-section container">
        <Heading eyebrow="Overview" title="What it is" />
        <div className="cs-two">
          <motion.div {...rise} className="cs-prose">
            {c.overview.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </motion.div>
          <motion.div {...rise} className="cs-stats">
            {c.stats.map((s) => (
              <Stat key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </motion.div>
        </div>
      </section>

      {p.video && (
        <section id="walkthrough" className="cs-section container">
          <Heading eyebrow="Walkthrough" title="See it in action" />
          <motion.div {...rise}>
            <VideoPlayer url={p.video} title={`${p.title} walkthrough video`} />
          </motion.div>
        </section>
      )}

      {c.embed && (
        <section id="try" className="cs-section container">
          <Heading eyebrow="Try it" title={c.embed.title} />
          {c.embed.lead && <p className="cs-embed-lead">{c.embed.lead}</p>}
          <motion.div {...rise}>
            <LiveEmbed url={c.embed.url} title={`${p.title} live app`} note={c.embed.note} />
          </motion.div>
        </section>
      )}

      <section className="cs-section container">
        <Heading eyebrow="Features" title="What it covers" />
        <div className="cs-features">
          {c.features.map((f) => (
            <motion.div key={f.title} {...rise} className="cs-card glass">
              <h3>{f.title}</h3>
              <ul>
                {f.items.map((i) => (
                  <li key={i}>
                    <Check size={16} />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {c.flow && (
        <section className="cs-section container">
          <Heading eyebrow="Workflow" title="How an application travels" />
          <div className="cs-flow">
            {c.flow.map((s, i) => (
              <motion.div key={s.title} {...rise} className="cs-arch-item glass">
                <span className="cs-arch-step">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {c.gallery.length > 1 && (
        <section className="cs-section container">
          <Heading eyebrow="Screens" title="A closer look" />
          <div className="cs-gallery">
            {c.gallery.slice(1).map((g) => (
              <motion.figure
                key={g.src}
                {...rise}
                className={"cs-fig" + (g.portrait ? " is-portrait" : "")}
              >
                <div className="cs-shot">
                  <img src={g.src} alt={g.alt} loading="lazy" />
                </div>
                <figcaption>{g.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </section>
      )}

      <section className="cs-section container">
        <Heading eyebrow="Engineering" title="Decisions that matter" />
        <div className="cs-decisions">
          {c.decisions.map((d, i) => (
            <motion.div key={d.title} {...rise} className="cs-decision">
              <span className="cs-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="cs-section container">
        <Heading eyebrow="Architecture" title="How it fits together" />
        <div className="cs-arch">
          {c.architecture.map((a, i) => (
            <motion.div key={a.name} {...rise} className="cs-arch-item glass">
              <span className="cs-arch-step">{String(i + 1).padStart(2, "0")}</span>
              <h3>{a.name}</h3>
              <p>{a.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="cs-section container">
        <Heading eyebrow="Quality" title="Tested on every push" />
        <motion.p {...rise} className="cs-lead">
          {c.testing.intro}
        </motion.p>
        <div className="cs-tests">
          {c.testing.layers.map((l) => (
            <motion.div key={l.name} {...rise} className="cs-card glass">
              <span className="cs-tool">{l.tool}</span>
              <h3>{l.name}</h3>
              <p>{l.covers}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="cs-section container">
        <Heading eyebrow="Honest notes" title="Limits worth knowing" />
        <motion.ul {...rise} className="cs-limits">
          {c.limits.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </motion.ul>
      </section>

      <section className="cs-section cs-end container">
        <motion.div {...rise} className="cs-cta glass">
          <h2 className="cs-h2">Want something like this built?</h2>
          <p>I design and build full-stack products from the database to the interface.</p>
          <div className="cs-actions">
            <Link
              to="/"
              state={{ scrollTo: "contact" }}
              className="proj-btn proj-btn-main"
              data-cursor
            >
              Start a conversation <ArrowRight size={17} />
            </Link>
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="proj-btn" data-cursor>
                Try the live site <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </motion.div>

        {next && next.slug !== p.slug && (
          <Link to={`/work/${next.slug}`} className="cs-next" data-cursor>
            <span>Next case study</span>
            <strong>{next.title}</strong>
          </Link>
        )}
      </section>
    </main>
  );
}
