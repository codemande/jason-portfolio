import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { process } from "../data";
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
            A process built for <span className="grad-text">outcomes</span>.
          </h2>
          <p className="section-lead">
            Predictable, transparent and fast. This is the rhythm behind every build I deliver.
          </p>
        </motion.div>

        <div className="steps" ref={ref}>
          <div className="steps-rail">
            <motion.div className="steps-fill" style={{ scaleY: grow }} />
          </div>
          {process.map((s, i) => (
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
