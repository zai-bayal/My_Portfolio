import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Database,
  Menu,
  X,
  GraduationCap,
  Braces,
  Monitor,
} from "lucide-react";
import "./styles.css";

const skills = [
  {
    name: "HTML",
    group: "Frontend",
    icon: Braces,
    description: "Semantic, accessible page structure",
  },
  {
    name: "CSS",
    group: "Frontend",
    icon: Monitor,
    description: "Responsive layouts and visual styling",
  },
  {
    name: "JavaScript",
    group: "Frontend",
    icon: Code2,
    description: "Interactive browser experiences",
  },
  {
    name: "React.js",
    group: "Frontend",
    icon: Code2,
    description: "Component-based user interfaces",
  },
  {
    name: "SQL",
    group: "Database",
    icon: Database,
    description: "Working with relational data",
  },
  {
    name: "C#",
    group: "Programming",
    icon: Braces,
    description: "Object-oriented programming fundamentals",
  },
];

const navItems = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("About");
  const [copied, setCopied] = useState(false);
  const email = "bayaljohnzymon@gmail.com";

  useEffect(() => {
    const syncActiveSection = () => {
      const currentSection = navItems.find(
        ([, href]) => href === window.location.hash,
      );
      setActive(currentSection ? currentSection[0] : "About");
    };

    syncActiveSection();
    window.addEventListener("hashchange", syncActiveSection);
    return () => window.removeEventListener("hashchange", syncActiveSection);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const closeMenu = (name) => {
    setActive(name);
    setMenuOpen(false);
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Go to home">
          <span className="brand-mark">{"<"}</span> Bayal, John Zymon A.
          <span className="brand-mark">{" />"}</span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ?
            <X size={21} />
          : <Menu size={21} />}
        </button>
        <nav
          className={menuOpen ? "nav nav-open" : "nav"}
          aria-label="Main navigation"
        >
          {navItems.map(([name, href]) => (
            <a
              key={name}
              className={active === name ? "nav-link active" : "nav-link"}
              href={href}
              onClick={() => closeMenu(name)}
              aria-current={active === name ? "page" : undefined}
            >
              {name}
            </a>
          ))}
          <a
            className="nav-cta"
            href="#contact"
            onClick={() => closeMenu("Contact")}
          >
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> OPEN TO OPPORTUNITIES
            </div>
            <h1>
              Hi, I'm{" "}
              <span className="gradient-text">Bayal, John Zymon A.</span>
              <br />
              An aspiring <span className="outline-text">developer</span>
              <span className="period">.</span>
            </h1>
            <p className="hero-lede">
              I'm a student building a strong foundation in web development and
              software programming. I enjoy learning how ideas become useful,
              thoughtfully designed digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Get in touch <ArrowUpRight size={17} />
              </a>
              <a className="button button-quiet" href="#about">
                More about me <ArrowDown size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <span className="meta-line" /> Based in Cotabato, Philippines
              </span>
              <span>Currently studying</span>
            </div>
          </div>
          <div
            className="hero-visual"
            aria-label="Decorative code illustration"
          >
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="code-window">
              <div className="window-top">
                <div className="window-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>developer.js</span>
                <span className="window-lock">●</span>
              </div>
              <div className="code-content">
                <div>
                  <span className="ln">01</span>
                  <span className="code-purple">const</span>{" "}
                  <span className="code-blue">developer</span> = {"{"}
                </div>
                <div>
                  <span className="ln">02</span> name:{" "}
                  <span className="code-green">'Bayal, John Zymon A.'</span>,
                </div>
                <div>
                  <span className="ln">03</span> status:{" "}
                  <span className="code-green">'learning'</span>,
                </div>
                <div>
                  <span className="ln">04</span> curious:{" "}
                  <span className="code-orange">true</span>,
                </div>
                <div>
                  <span className="ln">05</span> skills: [
                </div>
                <div>
                  <span className="ln">06</span>{" "}
                  <span className="code-green">'React'</span>,{" "}
                  <span className="code-green">'JavaScript'</span>,
                </div>
                <div>
                  <span className="ln">07</span>{" "}
                  <span className="code-green">'C#'</span>,{" "}
                  <span className="code-green">'SQL'</span>
                </div>
                <div>
                  <span className="ln">08</span> ],
                </div>
                <div>
                  <span className="ln">09</span> nextGoal:{" "}
                  <span className="code-green">'grow'</span>
                </div>
                <div>
                  <span className="ln">10</span>
                  {"}"};
                </div>
                <div className="code-cursor">
                  <span className="ln">11</span>
                  <span className="cursor-block" />
                </div>
              </div>
            </div>
            <div className="floating-chip chip-top">
              <span className="chip-icon">
                <Code2 size={15} />
              </span>{" "}
              Always learning
            </div>
            <div className="floating-chip chip-bottom">
              <span className="chip-pulse" /> Building my future
            </div>
            <div className="visual-caption">
              A little curiosity goes a long way.
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="about-grid">
            <div>
              <h2>
                Curious by nature.
                <br />
                <span className="muted-heading">Driven to keep growing.</span>
              </h2>
            </div>
            <div className="about-text">
              <p>
                I'm an aspiring developer and current student with a growing
                interest in creating digital experiences and understanding how
                software works behind the scenes.
              </p>
              <p>
                I'm at the beginning of my professional journey, so I'm focused
                on strengthening my fundamentals, learning good development
                practices, and finding opportunities to apply what I study in a
                real-world environment.
              </p>
              <p className="about-note">
                <span className="note-mark">✳</span> I believe consistency,
                curiosity, and a willingness to learn are just as important as
                the tools we use.
              </p>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-kicker">02 / TECHNICAL SKILLS</div>
          <div className="section-heading-row">
            <div>
              <h2>
                Tools I'm learning
                <br />
                <span className="muted-heading">and working with.</span>
              </h2>
            </div>
            <p className="section-intro">
              A growing toolkit built through my studies and hands-on practice.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <article
                  className="skill-card"
                  key={skill.name}
                  style={{ "--delay": `${index * 70}ms` }}
                >
                  <div className="skill-card-top">
                    <span className="skill-icon">
                      <Icon size={19} />
                    </span>
                    <span className="skill-number">0{index + 1}</span>
                  </div>
                  <div>
                    <span className="skill-group">{skill.group}</span>
                    <h3>{skill.name}</h3>
                    <p>{skill.description}</p>
                  </div>
                  <div className="skill-card-line" />
                </article>
              );
            })}
          </div>
          <p className="skills-footnote">
            <span className="tiny-dot" /> Skills are a work in progress — I'm
            always learning and improving.
          </p>
        </section>

        <section className="section education-section" id="education">
          <div className="section-kicker">03 / EDUCATION</div>
          <div className="education-layout">
            <div>
              <h2>
                Learning is
                <br />
                <span className="muted-heading">part of the journey.</span>
              </h2>
              <p className="section-intro education-intro">
                My studies are helping me develop the foundations to grow into a
                thoughtful and capable developer.
              </p>
            </div>
            <div className="education-card">
              <div className="education-icon">
                <GraduationCap size={22} />
              </div>
              <div className="education-content">
                <span className="skill-group">CURRENTLY STUDYING</span>
                <h3>
                  Bachelor of Science in Information Technology Major in Web and
                  App Development
                </h3>
                <p>STI College Cotabato</p>
                <div className="education-bottom">
                  <span>2023 — 2026 </span>
                  <span className="study-pill">In progress</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" />
          <div className="section-kicker">04 / CONTACT</div>
          <div className="contact-content">
            <span className="contact-overline">HAVE AN OPPORTUNITY?</span>
            <h2>
              Let's make
              <br />
              <span className="gradient-text">something meaningful.</span>
            </h2>
            <p>
              I'm looking forward to connecting, learning from others, and
              taking the next step in my developer journey.
            </p>
            <a
              className="button button-primary contact-button"
              href={`mailto:${email}`}
            >
              Say hello <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="contact-bottom">
            <span>Prefer email?</span>
            <button
              type="button"
              className="email-copy"
              onClick={copyEmail}
              aria-live="polite"
            >
              {copied ? "Email copied!" : email}{" "}
              <span>{copied ? "✓" : "↗"}</span>
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">{"<"}</span> Bayal, John Zymon A.
          <span className="brand-mark">{" />"}</span>
        </a>
        <span>Designed & built with care.</span>
        <span>© {new Date().getFullYear()} Bayal, John Zymon A.</span>
        <a className="back-top" href="#home">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
