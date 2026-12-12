import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { posts } from "../posts";
import "./Writing.css";

export default function Writing() {
  return (
    <section className="section writing" id="writing">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Writing</span>
          <h2 className="section-title">
            Problems I <span className="grad-text">actually solved</span>.
          </h2>
          <p className="section-lead">
            Short write-ups of real bugs and design decisions from my own projects, including what I
            got wrong along the way.
          </p>
        </motion.div>

        <div className="writing-grid">
          {posts.map((p, i) => (
            <motion.article
              key={p.slug}
              className="writing-card glass"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="writing-tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <h3>
                <Link to={`/writing/${p.slug}`} data-cursor>
                  {p.title}
                </Link>
              </h3>
              <p>{p.summary}</p>
              <div className="writing-foot">
                <span className="writing-meta">
                  <Clock size={14} /> {p.minutes} min read
                </span>
                <Link to={`/writing/${p.slug}`} className="writing-link" data-cursor>
                  Read <ArrowRight size={15} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
