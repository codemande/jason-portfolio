import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { clientWork, experience } from "../data";
import { useTilt } from "../hooks";
import "./Experience.css";

const ease = [0.22, 1, 0.36, 1];

function Role({ r, i }) {
  return (
    <motion.article
      className="role glass"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: i * 0.06, ease }}
    >
      <div className="role-head">
        <div className="role-icon">
          <Briefcase size={18} />
        </div>
        <div>
          <h3>{r.role}</h3>
          <div className="role-org">{r.org}</div>
        </div>
        <div className="role-period">{r.period}</div>
      </div>
      <ul>
        {r.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </motion.article>
  );
}

function Client({ c, i }) {
  const tilt = useTilt(6);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: i * 0.08, ease }}
      className="client-wrap"
    >
      <div className="client glass tilt" {...tilt}>
        <div className="spot" />
        <div className="client-client">{c.client}</div>
        <h3>{c.title}</h3>
        <p>{c.text}</p>
        <ul className="proj-tech">
          {c.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">
            Trusted with <span className="grad-text">real platforms</span>.
          </h2>
          <p className="section-lead">
            Professional engineering work and client builds, from insurance and lending products to secure multi-portal
            hiring systems.
          </p>
        </motion.div>

        <div className="roles">
          {experience.map((r, i) => (
            <Role key={r.role + r.period} r={r} i={i} />
          ))}
        </div>

        <h3 className="subhead">Client builds</h3>
        <div className="clients">
          {clientWork.map((c, i) => (
            <Client key={c.title} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
