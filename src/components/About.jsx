import { motion } from "framer-motion";
import { Briefcase, Sparkles } from "lucide-react";
import { profile, skills, stats } from "../data";
import { useCountUp, useTilt } from "../hooks";
import "./About.css";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

function Stat({ value, suffix, label }) {
  const [ref, n] = useCountUp(value);
  return (
    <div className="stat" ref={ref}>
      <div className="stat-num">
        {n}
        <span>{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function TiltCard({ className = "", children, delay }) {
  const tilt = useTilt(5);
  return (
    <motion.div {...fade(delay)} className={`bento-wrap ${className}`}>
      <div className="bento glass tilt" {...tilt}>
        <div className="spot" />
        {children}
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <motion.div {...fade()}>
          <span className="eyebrow">About</span>
          <h2 className="section-title">
            Engineering with <span className="grad-text">taste</span>, built for scale.
          </h2>
          <p className="section-lead">
            I turn ambitious ideas into reliable products. The interface, the API and the database
            are one system to me, and I design them that way.
          </p>
        </motion.div>

        <div className="bento-grid">
          <TiltCard className="b-photo" delay={0.05}>
            <div className="photo-frame">
              <img src={profile.photo} alt="Portrait of Jason Ugoh" loading="lazy" />
              <div className="photo-tag">
                <Briefcase size={14} /> Open to full-time roles
              </div>
            </div>
          </TiltCard>

          <TiltCard className="b-bio" delay={0.12}>
            <div className="bento-pad">
              <div className="bento-kicker">
                <Sparkles size={15} /> Who I am
              </div>
              <p className="bio-big">
                I am a <b>software engineer</b> who cares as much about how a product feels as how
                it performs.
              </p>
              <p className="bio-small">
                I build and ship production web applications across React, Next.js, TypeScript,
                Node.js and PostgreSQL, from insurance and commerce platforms at Mona Technologies
                to secure admin portals and recruitment systems for clients and teams around the
                world. I am strong in authentication, role-based access and API design, and I use AI
                tooling every day to design, review and debug faster.
              </p>
            </div>
          </TiltCard>

          <TiltCard className="b-skills" delay={0.18}>
            <div className="bento-pad">
              <div className="bento-kicker">Toolkit</div>
              <div className="skill-cloud">
                {skills.map((s, i) => (
                  <motion.span
                    key={s}
                    className="skill"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.25 + i * 0.04,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -3 }}
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </div>
          </TiltCard>

          {stats.map((s, i) => (
            <TiltCard key={s.label} className={`b-stat b-stat-${i}`} delay={0.2 + i * 0.06}>
              <Stat {...s} />
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
