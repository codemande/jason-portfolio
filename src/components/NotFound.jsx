import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../data";
import "./NotFound.css";

export default function NotFound() {
  // Keep search engines from indexing unknown addresses that the host answers with the app shell.
  useEffect(() => {
    const prev = document.title;
    document.title = "Page not found | Jason Ugoh";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => {
      document.title = prev;
      meta.remove();
    };
  }, []);

  const withCase = projects.filter((p) => p.slug);

  return (
    <main className="nf container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="eyebrow">Error 404</span>
        <h1 className="nf-code grad-text" aria-hidden="true">
          404
        </h1>
        <h2 className="nf-title">This page does not exist.</h2>
        <p className="nf-text">
          The address may be mistyped, or the page may have moved. Here is where you can go next.
        </p>
        <div className="nf-actions">
          <Link to="/" className="btn btn-primary" data-cursor>
            <ArrowLeft size={18} /> Back to the home page
          </Link>
          <Link to="/" state={{ scrollTo: "projects" }} className="btn btn-ghost" data-cursor>
            See my work
          </Link>
        </div>
        <ul className="nf-list">
          {withCase.map((p) => (
            <li key={p.slug}>
              <Link to={`/work/${p.slug}`} data-cursor>
                {p.title} case study <ArrowUpRight size={15} />
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </main>
  );
}
