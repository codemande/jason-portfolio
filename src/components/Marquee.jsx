import { marquee } from "../data";
import "./Marquee.css";

export default function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((m, i) => (
          <span key={i} className="marquee-item">
            {m}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
