import { useEffect, useState } from "react";
import { Home, Terminal, Box, FileText, Github, ArrowUpLeft, ArrowUpRight, ArrowRight, Sun, Moon, Copy, Check, ExternalLink } from "lucide-react";
import { profile, clients, projects, skills } from "./data.js";

const dock = [
  { id: "home", label: "Home", icon: Home, href: "#home" },
  { id: "skills", label: "Skills", icon: Terminal, href: "#skills" },
  { id: "projects", label: "Projects", icon: Box, href: "#projects" },
  { id: "about", label: "About", avatar: true, href: "#about" },
  { id: "resume", label: "Resume", icon: FileText, href: profile.resume, external: true },
  { id: "github", label: "GitHub", icon: Github, href: profile.github, external: true },
  { id: "contact", label: "Contact", icon: ArrowUpLeft, href: "#contact" },
];

function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || "dark");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }, [theme]);
  return [theme, () => setTheme(theme === "dark" ? "light" : "dark")];
}

function useActiveSection(ids) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
}

export default function App() {
  const [theme, toggle] = useTheme();
  const active = useActiveSection(["home", "skills", "projects", "about", "contact"]);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch (e) {}
  };

  return (
    <>
      <header className="topbar">
        <a href="#home" className="brand">{profile.name.replace(" Here", "")}</a>
        <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </header>

      <main>
        <section id="home" className="hero wrap">
          <div className="hero-grid">
            <div>
              <h1>{profile.name}</h1>
              <p className="lead">{profile.intro}</p>
              <a className="cta" href="#contact">Let’s get started <ArrowRight size={16} /></a>
            </div>
            <img className="photo" src={profile.photo} alt={`Portrait of ${profile.name}`} />
          </div>
          <div className="worked">
            <p>Worked with</p>
            <ul>{clients.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>

        <section id="skills" className="wrap section">
          <h2 className="big">Skills that fuel my passion</h2>
          <div className="bento">
            {skills.map((s) => (
              <article className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="chips">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="wrap section">
          <h2 className="big">Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article className="card project" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="links">
                  <a href={p.live}>Live site <ExternalLink size={14} /></a>
                  <a href={p.repo}>Source code <Github size={14} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="wrap section about">
          <img src="/avatar.svg" alt="" width="72" height="72" />
          <p>{profile.about}</p>
        </section>

        <section id="contact" className="wrap section">
          <h2 className="big">Got a project in mind? Let’s talk</h2>
          <div className="contact-row">
            <dl>
              <div><dt>Email</dt><dd>{profile.email}</dd></div>
              <div><dt>Phone</dt><dd>{profile.phone}</dd></div>
            </dl>
            <button className="orb" onClick={copyEmail}>
              {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy email</>}
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <p>{profile.footerTagline}</p>
          <a href={profile.linkedin} aria-label="LinkedIn profile" className="round"><ArrowUpRight size={22} /></a>
        </div>
        <div className="giant" aria-hidden="true">{profile.name.replace(" Here", "")}</div>
      </footer>

      <nav className="dock" aria-label="Main navigation">
        {dock.map(({ id, label, icon: Icon, href, avatar, external }) => (
          <a key={id} href={href} data-label={label} aria-label={label}
             className={active === id ? "active" : ""}
             {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
            {avatar ? <img src="/avatar.svg" alt="" /> : <Icon size={18} />}
          </a>
        ))}
      </nav>
    </>
  );
}
