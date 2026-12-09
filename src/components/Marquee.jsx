import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiDjango,
  SiPython,
  SiSass,
  SiFramer,
  SiFigma,
  SiGit,
  SiAntdesign,
} from "react-icons/si";
import "./Marquee.css";

// color = brand color. mono = brand is near black, so it follows the theme text color instead.
const logos = [
  { name: "React", Icon: SiReact, color: "#61dafb" },
  { name: "Next.js", Icon: SiNextdotjs, mono: true },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5fa04e" },
  { name: "Express", Icon: SiExpress, mono: true },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169e1" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
  { name: "Django", Icon: SiDjango, color: "#44b78b" },
  { name: "Python", Icon: SiPython, color: "#3776ab" },
  { name: "Sass", Icon: SiSass, color: "#cc6699" },
  { name: "Framer Motion", Icon: SiFramer, mono: true },
  { name: "Figma", Icon: SiFigma, color: "#f24e1e" },
  { name: "Ant Design", Icon: SiAntdesign, color: "#0170fe" },
  { name: "Git", Icon: SiGit, color: "#f05032" },
];

export default function Marquee() {
  const row = [...logos, ...logos];
  return (
    <div className="marquee" role="img" aria-label="Technologies I work with">
      <div className="marquee-track">
        {row.map(({ name, Icon, color, mono }, i) => (
          <span
            key={i}
            className={"marquee-item" + (mono ? " is-mono" : "")}
            style={color ? { "--brand": color } : undefined}
            title={name}
          >
            <Icon aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
