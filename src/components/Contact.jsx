import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { Briefcase, FileDown, Mail, Send } from "lucide-react";
import { TbBrandGithub } from "react-icons/tb";
import { FiLinkedin } from "react-icons/fi";
import { profile, socials } from "../data";
import { useMagnetic } from "../hooks";
import "./Contact.css";

// EmailJS public keys (client-side by design). Override with Vite env variables if you rotate them.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_7i70qbd";
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_pt85wgk";
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "KfM5YRwLFfrZ4Oxbw";

const icons = { github: TbBrandGithub, linkedin: FiLinkedin, mail: Mail };

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const btn = useMagnetic(0.25);

  const submit = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY).then(
      () => {
        setStatus("sent");
        formRef.current.reset();
        setTimeout(() => setStatus("idle"), 6000);
      },
      () => setStatus("error"),
    );
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <motion.div
          className="contact-card glass"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="contact-aura" />
          <div className="contact-left">
            <span className="eyebrow">Contact</span>
            <h2 className="contact-title">
              Let us build something <span className="grad-text">remarkable</span>.
            </h2>
            <p className="section-lead">
              Have a product to launch, a platform to scale or a team that needs a dependable
              engineer? Send a message and I will reply within a day.
            </p>

            <ul className="contact-meta">
              <li>
                <Mail size={18} />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <FileDown size={18} />
                <a href={profile.resume} download={profile.resumeName}>
                  Download my resume (PDF)
                </a>
              </li>
              <li>
                <Briefcase size={18} />
                <span>Open to full-time roles and freelance projects</span>
              </li>
            </ul>

            <div className="contact-social">
              {socials.map((s) => {
                const Icon = icons[s.id];
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    data-cursor
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          <form ref={formRef} onSubmit={submit} className="contact-form">
            <label className="field">
              <input type="text" name="from_name" placeholder=" " required autoComplete="name" />
              <span>Your name</span>
            </label>
            <label className="field">
              <input type="email" name="from_email" placeholder=" " required autoComplete="email" />
              <span>Your email</span>
            </label>
            <label className="field">
              <textarea name="message" placeholder=" " rows="5" required />
              <span>Tell me about your project</span>
            </label>

            <button
              ref={btn}
              type="submit"
              className="btn btn-primary send"
              disabled={status === "sending"}
              data-cursor
            >
              {status === "sending" ? "Sending..." : "Send message"}
              <Send size={17} />
            </button>

            <div className="form-status" role="status" aria-live="polite">
              {status === "sent" && (
                <span className="ok">Message sent. I will be in touch shortly.</span>
              )}
              {status === "error" && (
                <span className="bad">Something went wrong. Please email me directly.</span>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
