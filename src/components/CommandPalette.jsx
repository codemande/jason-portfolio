import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sun,
  User,
  Workflow,
} from "lucide-react";
import { profile, projects, socials } from "../data";
import { useGoSection } from "../hooks";
import { useNavigate } from "react-router-dom";
import "./CommandPalette.css";

export default function CommandPalette({ open, onClose, theme, onToggleTheme }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);

  const navigate = useNavigate();
  const goSection = useGoSection();

  const items = useMemo(() => {
    const scrollTo = (id) => () => goSection(id);
    const base = [
      { group: "Navigate", label: "About", icon: User, run: scrollTo("about") },
      { group: "Navigate", label: "Experience", icon: Workflow, run: scrollTo("experience") },
      { group: "Navigate", label: "Selected work", icon: FolderGit2, run: scrollTo("projects") },
      { group: "Navigate", label: "How I work", icon: Workflow, run: scrollTo("process") },
      { group: "Navigate", label: "Writing", icon: BookOpen, run: scrollTo("writing") },
      { group: "Navigate", label: "Contact", icon: Mail, run: scrollTo("contact") },
      {
        group: "Actions",
        label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        icon: theme === "dark" ? Sun : Moon,
        run: onToggleTheme,
      },
      {
        group: "Actions",
        label: "Download resume",
        icon: Download,
        run: () => {
          const a = document.createElement("a");
          a.href = profile.resume;
          a.download = profile.resumeName;
          document.body.appendChild(a);
          a.click();
          a.remove();
        },
      },
      {
        group: "Actions",
        label: "Copy email address",
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setToast("Email copied to clipboard");
          setTimeout(() => setToast(""), 2000);
        },
        keepOpen: true,
      },
      ...projects.map((p) => ({
        group: "Open project",
        label: p.title,
        hint: p.slug ? "Case study" : p.kind,
        icon: ExternalLink,
        run: () =>
          p.slug ? navigate(`/work/${p.slug}`) : window.open(p.live, "_blank", "noopener"),
      })),
      ...socials
        .filter((s) => s.id !== "mail")
        .map((s) => ({
          group: "Elsewhere",
          label: s.label,
          icon: ExternalLink,
          run: () => window.open(s.url, "_blank", "noopener"),
        })),
    ];
    const needle = q.trim().toLowerCase();
    return needle
      ? base.filter((i) => `${i.label} ${i.hint || ""} ${i.group}`.toLowerCase().includes(needle))
      : base;
  }, [q, theme, goSection, navigate, onToggleTheme]);

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => setIdx(0), [q]);

  const run = (item) => {
    item.run();
    if (!item.keepOpen) onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setIdx((i) => Math.min(i + 1, items.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setIdx((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter" && items[idx]) {
        run(items[idx]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            className="cmd-box glass"
            role="dialog"
            aria-label="Command menu"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="cmd-search">
              <Search size={18} />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search sections, projects, links"
                aria-label="Search commands"
              />
              <kbd>Esc</kbd>
            </div>
            <div className="cmd-list">
              {items.length === 0 && <div className="cmd-empty">No results for that search.</div>}
              {items.map((item, i) => {
                const showGroup = item.group !== lastGroup;
                lastGroup = item.group;
                const Icon = item.icon;
                return (
                  <div key={item.group + item.label}>
                    {showGroup && <div className="cmd-group">{item.group}</div>}
                    <button
                      className={`cmd-item ${i === idx ? "is-sel" : ""}`}
                      onMouseEnter={() => setIdx(i)}
                      onClick={() => run(item)}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                      {item.hint && <em>{item.hint}</em>}
                      <ArrowRight size={14} className="cmd-arrow" />
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="cmd-foot">
              <span>Arrow keys to move</span>
              <span>Enter to select</span>
            </div>
            <AnimatePresence>
              {toast && (
                <motion.div
                  className="cmd-toast"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {toast}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
