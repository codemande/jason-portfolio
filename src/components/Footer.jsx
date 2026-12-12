import { profile, socials } from "../data";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <img className="footer-logo" src={profile.logo} alt="" />
      <div className="footer-big" aria-hidden="true">
        {profile.name.toUpperCase()}
      </div>
      <div className="container footer-row">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Designed and engineered by hand.
        </p>
        <nav className="footer-links" aria-label="Social links">
          <a href={profile.resume} download={profile.resumeName}>
            Resume
          </a>
          {socials.map((s) => (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
