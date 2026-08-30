import React, { useEffect, useRef, useState } from "react";

/* ---------- Data ---------- */

const SKILLS = [
  { group: "Frontend", items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Redux", "jQuery"] },
  { group: "Backend & APIs", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Socket.io"] },
  { group: "Databases", items: ["MongoDB", "MySQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Figma", "VS Code", "Vite", "Postman", "npm/yarn", "WordPress"] },
  { group: "Languages", items: ["JavaScript (ES6+)", "Python"] },
  { group: "AI & Development", items: ["Claude Code", "GitHub Copilot", "ChatGPT", "OpenAI Codex", "Gen AI Prompt Engineering"] },
];

const EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "Cedcoss Technologies Pvt. Ltd.",
    location: "Lucknow",
    dates: "06/2025 — Present",
    points: [
      "Build responsive, pixel-perfect UIs with React.js, Tailwind CSS, and JavaScript across desktop, tablet, and mobile.",
      "Build and customize Shopify storefronts using Liquid and Shopify theme architecture.",
      "Contribute to a design-system-style React component library used across client projects.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Varion Advisors Analytics",
    location: "",
    dates: "06/2024 — 05/2025",
    points: [
      "Developed responsive web applications with React.js, HTML, CSS, and Tailwind CSS.",
      "Integrated 5+ third-party REST APIs and implemented JWT-based authentication flows.",
      "Delivered the Attendance & Work-Fixit module for an internal HRMS system.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Varion Advisors Analytics",
    location: "",
    dates: "03/2024 — 05/2024",
    points: [
      "Built a full-stack real-time chat application using the MERN stack.",
      "Personally implemented authentication (login/signup) flows.",
      "Gained hands-on experience with Figma and UI/UX design principles.",
    ],
  },
];

const PROJECTS = [
   {
    name: "Spirit of Kings",
    tagline: "Luxury fragrance e-commerce site",
    desc: "Contributed to a live luxury fragrance e-commerce site, working within WordPress and Elementor to build and refine storefront pages.",
    tech: ["WordPress", "Elementor", "CSS"],
    link: "https://thespiritofkings.com/",
    linkLabel: "View Live Site",
  },
  {
    name: "CXS AI Sales Agent — Demo Store",
    tagline: "Shopify theme customization",
    desc: "Fully customized a Shopify storefront theme — layout, product pages, and checkout — for an AI sales-agent app demo store.",
    tech: ["Shopify", "Liquid", "Theme Architecture"],
    link: "https://cxs-ai-sales-agent-demo.myshopify.com/",
    linkLabel: "View Demo",
    note: "Password: ai-agent",
  },
  {
    name: "Tech Talk",
    tagline: "Real-time chat application",
    desc: "Team-built MERN chat app with live messaging via Socket.io. Personally implemented the authentication (login/signup) system.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io"],
    link: "https://github.com/avni25-singh/Tech-talk.git",
    linkLabel: "View Code",
  },
  {
    name: "Ledger",
    tagline: "Crypto price dashboard",
    desc: "Solo-built real-time cryptocurrency dashboard using the CoinGecko API, with interactive charts for live price tracking.",
    tech: ["React.js", "Chart.js/Recharts", "CoinGecko API"],
    link: "https://github.com/avni25-singh/Ledger.git",
    linkLabel: "View Code",
  },
 
];

const CERTS = [
  "Web Development — IBM",
  "Foundations of Generative AI — IBM SkillsBuild",
  "JavaScript — HackerRank",
  "Frontend Developer — HackerRank",
  "SQL — HackerRank",
];

/* ---------- Hook: scroll reveal ---------- */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

/* ---------- Small components ---------- */

function Tag({ children, closing }) {
  return (
    <span className="jsx-tag">
      {closing ? "</" : "<"}
      {children}
      {">"}
    </span>
  );
}

function Section({ id, label, children, soft }) {
  const [ref, visible] = useReveal();
  return (
    <section id={id} className={"section" + (soft ? " soft" : "")}>
      <div className="section-inner" ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(18px)" }}>
        <div className="eyebrow"><Tag>{label}</Tag></div>
        {children}
        <div className="eyebrow closing"><Tag closing>{label}</Tag></div>
      </div>
    </section>
  );
}

/* ---------- Main ---------- */

export default function Portfolio() {
  useEffect(() => {
    const link1 = document.createElement("link");
    link1.rel = "stylesheet";
    link1.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap";
    document.head.appendChild(link1);
    return () => document.head.removeChild(link1);
  }, []);

  const [typed, setTyped] = useState("");
  const fullText = "Frontend Developer — React.js";
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(t);
    }, 38);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="portfolio-root">
      <style>{`
        .portfolio-root {
          --bg: #ffffff;
          --bg-soft: #f6f7f9;
          --ink: #14181f;
          --ink-soft: #5b6472;
          --accent: #3454d1;
          --accent-soft: #eaf0ff;
          --line: #e4e7ec;
          font-family: 'Inter', sans-serif;
          color: var(--ink);
          background: var(--bg);
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }
        .portfolio-root * { box-sizing: border-box; }
        .portfolio-root h1, .portfolio-root h2, .portfolio-root h3 {
          font-family: 'Space Grotesk', sans-serif;
          margin: 0;
          letter-spacing: -0.01em;
        }
        .mono { font-family: 'JetBrains Mono', monospace; }

        /* Nav */
        .nav {
          position: sticky; top: 0; z-index: 20;
          background: rgba(255,255,255,0.85);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--line);
          padding: 14px 32px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .nav-logo { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 17px; }
        .nav-logo span { color: var(--accent); }
        .nav-links { display: flex; gap: 24px; }
        .nav-links a {
          font-family: 'JetBrains Mono', monospace; font-size: 12.5px;
          color: var(--ink-soft); text-decoration: none; letter-spacing: 0.02em;
          transition: color 0.15s ease;
        }
        .nav-links a:hover { color: var(--accent); }

        /* Hero */
        .hero {
          padding: 88px 32px 72px;
          display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 56px; align-items: center;
          max-width: 1120px; margin: 0;
        }
        .hero-eyebrow {
          font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--accent);
          margin-bottom: 18px; letter-spacing: 0.02em;
        }
        .hero h1 {
          font-size: 58px; font-weight: 700; line-height: 1.03; margin-bottom: 14px;
        }
        .hero-role {
          font-family: 'JetBrains Mono', monospace; font-size: 17px; color: var(--ink-soft);
          margin-bottom: 22px; min-height: 24px;
        }
        .hero-role .cursor { display: inline-block; width: 8px; height: 16px; background: var(--accent); margin-left: 2px; animation: blink 1s step-end infinite; vertical-align: -2px; }
        @keyframes blink { 50% { opacity: 0; } }
        .hero-pitch { font-size: 16.5px; color: var(--ink-soft); max-width: 460px; margin-bottom: 30px; }
        .hero-ctas { display: flex; gap: 12px; flex-wrap: wrap; }
        .btn {
          font-family: 'JetBrains Mono', monospace; font-size: 13px; padding: 11px 20px;
          border-radius: 8px; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
          border: 1px solid var(--line); transition: all 0.15s ease; cursor: pointer;
        }
        .btn-primary { background: var(--accent); color: #fff; border-color: var(--accent); }
        .btn-primary:hover { background: #2942ab; }
        .btn-ghost { color: var(--ink); background: #fff; }
        .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }

        /* Terminal card */
        .terminal {
          background: #14181f; border-radius: 12px; padding: 22px 22px 26px;
          box-shadow: 0 20px 50px -20px rgba(20,24,31,0.35);
        }
        .terminal-dots { display: flex; gap: 6px; margin-bottom: 16px; }
        .terminal-dots span { width: 10px; height: 10px; border-radius: 50%; display: block; }
        .terminal-dots span:nth-child(1) { background: #ff5f56; }
        .terminal-dots span:nth-child(2) { background: #ffbd2e; }
        .terminal-dots span:nth-child(3) { background: #27c93f; }
        .terminal pre {
          font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: #d7dce3;
          margin: 0; line-height: 1.85; white-space: pre-wrap;
        }
        .terminal .kw { color: #7aa2ff; }
        .terminal .str { color: #9bd48a; }
        .terminal .prop { color: #f2c078; }

        /* Sections */
        .section { padding: 76px 32px; transition: opacity 0.6s ease, transform 0.6s ease; }
        .section.soft { background: var(--bg-soft); }
        .section-inner { max-width: 1120px; margin: 0; transition: opacity 0.7s ease, transform 0.7s ease; }
        .eyebrow { font-size: 13px; color: var(--accent); margin-bottom: 22px; }
        .eyebrow.closing { margin-top: 40px; margin-bottom: 0; opacity: 0.55; }
        .jsx-tag { font-family: 'JetBrains Mono', monospace; }
        .section h2 { font-size: 30px; margin-bottom: 18px; }
        .section p.lede { font-size: 16px; color: var(--ink-soft); max-width: 640px; }

        /* Skills */
        .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: 8px; }
        .skill-group-label { font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: var(--ink-soft); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.04em; }
        .chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .chip {
          font-size: 13px; padding: 6px 12px; border-radius: 20px;
          background: var(--accent-soft); color: var(--accent); font-weight: 500;
        }

        /* Experience */
        .timeline { position: relative; margin-top: 12px; }
        .timeline::before {
          content: ""; position: absolute; left: 7px; top: 6px; bottom: 6px; width: 1px; background: var(--line);
        }
        .timeline-item { position: relative; padding: 0 0 34px 34px; }
        .timeline-item:last-child { padding-bottom: 0; }
        .timeline-dot { position: absolute; left: 0; top: 5px; width: 15px; height: 15px; border-radius: 50%; background: #fff; border: 2px solid var(--accent); }
        .ti-role { font-size: 18px; font-weight: 600; font-family: 'Space Grotesk', sans-serif; }
        .ti-meta { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-soft); margin: 4px 0 12px; }
        .ti-points { margin: 0; padding-left: 18px; color: var(--ink-soft); font-size: 14.5px; }
        .ti-points li { margin-bottom: 6px; }

        /* Projects */
        .projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; margin-top: 8px; }
        .card {
          background: #fff; border: 1px solid var(--line); border-radius: 14px; padding: 26px;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        .card:hover { transform: translateY(-3px); box-shadow: 0 16px 32px -18px rgba(20,24,31,0.25); }
        .card-name { font-size: 19px; font-weight: 600; font-family: 'Space Grotesk', sans-serif; margin-bottom: 2px; }
        .card-tagline { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--accent); margin-bottom: 12px; }
        .card-desc { font-size: 14px; color: var(--ink-soft); margin-bottom: 16px; }
        .card-tech { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px; }
        .card-tech span { font-size: 11.5px; font-family: 'JetBrains Mono', monospace; padding: 4px 9px; background: var(--bg-soft); border-radius: 6px; color: var(--ink-soft); }
        .card-link { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--accent); text-decoration: none; display: inline-flex; align-items: center; gap: 6px; }
        .card-link:hover { text-decoration: underline; }
        .card-note { font-size: 11.5px; color: var(--ink-soft); margin-top: 6px; }

        /* Certs */
        .certs-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px; }
        .cert-chip { font-size: 13px; padding: 9px 16px; border-radius: 10px; border: 1px solid var(--line); background: #fff; }

        /* Contact */
        .contact-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 8px; }
        .contact-item { border: 1px solid var(--line); border-radius: 12px; padding: 18px; background: #fff; }
        .contact-label { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-soft); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 6px; }
        .contact-value { font-size: 14.5px; font-weight: 500; word-break: break-word; }
        .contact-value a { color: var(--ink); text-decoration: none; }
        .contact-value a:hover { color: var(--accent); }

        footer { padding: 30px 32px; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-soft); border-top: 1px solid var(--line); }

        @media (max-width: 860px) {
          .hero { grid-template-columns: 1fr; padding-top: 56px; }
          .hero h1 { font-size: 40px; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
          .projects-grid { grid-template-columns: 1fr; }
          .contact-grid { grid-template-columns: repeat(2, 1fr); }
          .nav-links { gap: 14px; }
        }
      `}</style>

      {/* Nav */}
      <nav className="nav">
        <div className="nav-logo">avni<span>.</span>dev</div>
        <div className="nav-links">
          <a href="#about">about</a>
          <a href="#skills">skills</a>
          <a href="#experience">experience</a>
          <a href="#projects">projects</a>
          <a href="#contact">contact</a>
        </div>
      </nav>

      {/* Hero */}
      <div className="hero">
        <div>
          <div className="hero-eyebrow mono">&lt;Portfolio /&gt;</div>
          <h1>Avni Singh</h1>
          <div className="hero-role">{typed}<span className="cursor" /></div>
          <p className="hero-pitch">
            2.5+ years building responsive, production-grade React applications — from Shopify storefronts to full-stack MERN products — with REST API integration, authentication, and AI-assisted development workflows.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="mailto:avnisingh298@gmail.com">Email Me</a>
            <a className="btn btn-ghost" href="#projects">View Projects</a>
            <a className="btn btn-ghost" href="https://github.com/avnisingh25" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
        <div className="terminal">
          <div className="terminal-dots"><span /><span /><span /></div>
          <pre>{"const "}<span className="kw">dev</span>{" = {\n"}
{"  "}<span className="prop">name</span>{": "}<span className="str">'Avni Singh'</span>{",\n"}
{"  "}<span className="prop">role</span>{": "}<span className="str">'Frontend Developer'</span>{",\n"}
{"  "}<span className="prop">stack</span>{": ["}<span className="str">'React'</span>{", "}<span className="str">'JS'</span>{", "}<span className="str">'Node'</span>{"],\n"}
{"  "}<span className="prop">experience</span>{": "}<span className="str">'2.5+ years'</span>{",\n"}
{"  "}<span className="prop">basedIn</span>{": "}<span className="str">'Lucknow, IN'</span>{",\n"}
{"};"}</pre>
        </div>
      </div>

      {/* About */}
      <Section id="about" label="About">
        <h2>Building interfaces that hold up in production</h2>
        <p className="lede">
          I'm a frontend developer specializing in React.js, focused on responsive, component-driven UIs backed by real API integration and authentication. My work spans production e-commerce, internal business tools, and full-stack MERN products — and I use AI-assisted development workflows to move faster without cutting corners.
        </p>
      </Section>

      {/* Skills */}
      <Section id="skills" label="Skills" soft>
        <h2>What I work with</h2>
        <div className="skills-grid">
          {SKILLS.map((g) => (
            <div key={g.group}>
              <div className="skill-group-label">{g.group}</div>
              <div className="chips">
                {g.items.map((s) => <span className="chip" key={s}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" label="Experience">
        <h2>Where I've worked</h2>
        <div className="timeline">
          {EXPERIENCE.map((e) => (
            <div className="timeline-item" key={e.role + e.company + e.dates}>
              <div className="timeline-dot" />
              <div className="ti-role">{e.role} — {e.company}</div>
              <div className="ti-meta">{e.dates}{e.location ? ` · ${e.location}` : ""}</div>
              <ul className="ti-points">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" label="Projects" soft>
        <h2>Selected work</h2>
        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <div className="card" key={p.name}>
              <div className="card-name">{p.name}</div>
              <div className="card-tagline">{p.tagline}</div>
              <div className="card-desc">{p.desc}</div>
              <div className="card-tech">
                {p.tech.map((t) => <span key={t}>{t}</span>)}
              </div>
              <a className="card-link" href={p.link} target="_blank" rel="noreferrer">{p.linkLabel} →</a>
              {p.note && <div className="card-note">{p.note}</div>}
            </div>
          ))}
        </div>
      </Section>

      {/* Certifications */}
      <Section id="certs" label="Certifications">
        <h2>Certifications</h2>
        <div className="certs-row">
          {CERTS.map((c) => <span className="cert-chip" key={c}>{c}</span>)}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" label="Contact" soft>
        <h2>Let's work together</h2>
        <div className="contact-grid">
          <div className="contact-item">
            <div className="contact-label">Email</div>
            <div className="contact-value"><a href="mailto:avnisingh298@gmail.com">avnisingh298@gmail.com</a></div>
          </div>
          <div className="contact-item">
            <div className="contact-label">Phone</div>
            <div className="contact-value">9305694682</div>
          </div>
          <div className="contact-item">
            <div className="contact-label">LinkedIn</div>
            <div className="contact-value"><a href="https://linkedin.com/in/avni25-singh" target="_blank" rel="noreferrer">avni25-singh</a></div>
          </div>
          <div className="contact-item">
            <div className="contact-label">GitHub</div>
            <div className="contact-value"><a href="https://github.com/avnisingh25" target="_blank" rel="noreferrer">avnisingh25</a></div>
          </div>
        </div>
      </Section>

      <footer>Lucknow, Uttar Pradesh — Built by Avni Singh</footer>
    </div>
  );
}
