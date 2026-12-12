import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { process, projects } from "../data";
import "./Process.css";

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section className="section process" id="process">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">How I work</span>
          <h2 className="section-title">
            Habits you can <span className="grad-text">check</span>.
          </h2>
          <p className="section-lead">
            Four things I do on every build, each one tied to a project you can open and read.
          </p>
        </motion.div>

        <div className="steps" ref={ref}>
          <div className="steps-rail">
            <motion.div className="steps-fill" style={{ scaleY: grow }} />
          </div>
          {process.map((s) => (
            <motion.div
              key={s.n}
              className="step"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="step-node">{s.n}</div>
              <div className="step-card glass">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.proof && (
                  <Link to={`/work/${s.proof}`} className="step-link" data-cursor>
                    Read the {projects.find((p) => p.slug === s.proof)?.title} case study{" "}
                    <ArrowRight size={15} />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
