import { Fragment } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { posts } from "../posts";
import NotFound from "./NotFound";
import "./Post.css";

// Turns `code` spans inside a string into <code> elements.
function Inline({ text }) {
  return text
    .split("`")
    .map((part, i) => (i % 2 ? <code key={i}>{part}</code> : <Fragment key={i}>{part}</Fragment>));
}

function Block({ b }) {
  if (b.type === "h") return <h2>{b.text}</h2>;
  if (b.type === "p")
    return (
      <p>
        <Inline text={b.text} />
      </p>
    );
  if (b.type === "list")
    return (
      <ul>
        {b.items.map((it) => (
          <li key={it}>
            <Inline text={it} />
          </li>
        ))}
      </ul>
    );
  if (b.type === "note")
    return (
      <aside className="post-note">
        <Inline text={b.text} />
      </aside>
    );
  if (b.type === "code")
    return (
      <figure className="post-code">
        {b.label && <figcaption>{b.label}</figcaption>}
        <pre tabIndex={0}>
          <code>{b.text}</code>
        </pre>
      </figure>
    );
  return null;
}

export default function Post() {
  const { slug } = useParams();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) return <NotFound />;
  const p = posts[i];
  const next = posts[(i + 1) % posts.length];

  return (
    <main className="post container">
      <Link to="/" state={{ scrollTo: "writing" }} className="post-back" data-cursor>
        <ArrowLeft size={16} /> All writing
      </Link>
      <motion.header
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="post-tags">
          {p.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <h1>{p.title}</h1>
        <p className="post-lead">{p.summary}</p>
        <p className="post-meta">
          Jason Ugoh, {p.date}. <Clock size={14} /> {p.minutes} min read
        </p>
      </motion.header>

      <article className="post-body">
        {p.blocks.map((b, idx) => (
          <Block key={idx} b={b} />
        ))}
      </article>

      {next.slug !== p.slug && (
        <Link to={`/writing/${next.slug}`} className="post-next glass" data-cursor>
          <span>Next</span>
          <strong>{next.title}</strong>
          <ArrowRight size={20} />
        </Link>
      )}
    </main>
  );
}
