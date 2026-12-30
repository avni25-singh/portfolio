import React, { useEffect, useRef, useState } from "react";

/* ---------- Data ---------- */

const SKILLS = [
  { group: "Frontend", items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Redux", "jQuery"] },
  { group: "Backend & APIs", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Socket.io"] },
  { group: "Databases", items: ["MongoDB", "MySQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Figma", "VS Code", "Vite", "Postman", "npm/yarn", "WordPress"] },
  { group: "Languages", items: ["JavaScript (ES6+)", "Python"] },
  { group: "AI & Development", items: ["Claude", "Cursor", "GitHub Copilot", "ChatGPT", "OpenAI Codex", "Gen AI Prompt Engineering"] },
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
    secondaryLink: {
      href: "https://apps.shopify.com/cxs-ai-sales-agent",
      label: "Shopify App",
    },
    note: "Password: ai-agent",
  },
  {
    name: "WPSwings AI Website Optimizer",
    tagline: "AI-powered WordPress plugin",
    desc: "An AI website optimizer plugin for WordPress, built to help site owners improve their website content and performance workflows.",
    tech: ["WordPress", "AI", "Plugin"],
    link: "https://wpswings.com/product/wpswings-ai-website-optimizer/",
    linkLabel: "View Plugin",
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
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light"
  ));
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const link1 = document.createElement("link");
    link1.rel = "stylesheet";
    link1.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap";
    document.head.appendChild(link1);
    return () => document.head.removeChild(link1);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const [typed, setTyped] = useState("");
  const fullText = "Software Developer | React Developer | Frontend Developer";
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(t);
    }, 24);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="portfolio-root" data-theme={theme}>
      <style>{`
        :root {
          color-scheme: light;
          --page-bg: #ffffff;
          --page-border: #e2e7f0;
        }
        :root[data-theme="dark"] {
          color-scheme: dark;
          --page-bg: #0b1120;
          --page-border: #26334a;
        }
        body, #root { background: var(--page-bg); }
        .portfolio-root {
          --bg: #ffffff;
          --bg-soft: #f4f6fb;
          --ink: #14181f;
          --ink-soft: #5b6472;
          --accent: #405cf5;
          --accent-soft: #edf0ff;
          --line: #e2e7f0;
          --surface: #ffffff;
          --surface-muted: #f1f3f8;
          --surface-muted-line: #e8ebf2;
          --hero-ink: #152033;
          --hero-muted: #536178;
          --hero-bg:
            radial-gradient(ellipse at 82% 18%, rgba(64,92,245,0.12), transparent 38%),
            linear-gradient(135deg, #f8faff 0%, #eff3ff 56%, #e8edff 100%);
          --nav-bg: rgba(255,255,255,0.9);
          --card-shadow: 0 20px 44px -28px rgba(28,42,87,0.42);
          font-family: 'Inter', sans-serif;
          color: var(--ink);
          background: var(--bg);
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }
        .portfolio-root[data-theme="dark"] {
          --bg: #0b1120;
          --bg-soft: #111a2b;
          --ink: #e8edf7;
          --ink-soft: #a8b3c7;
          --accent: #a7b7ff;
          --accent-soft: #1b2846;
          --line: #26334a;
          --surface: #121c2d;
          --surface-muted: #1a2639;
          --surface-muted-line: #2a3850;
          --hero-ink: #f8fafc;
          --hero-muted: #b6c3d6;
          --hero-bg:
            radial-gradient(ellipse at 82% 18%, rgba(64,92,245,0.28), transparent 38%),
            linear-gradient(135deg, #101827 0%, #131e31 56%, #172554 100%);
          --nav-bg: rgba(11,17,32,0.9);
          --card-shadow: 0 20px 44px -28px rgba(0,0,0,0.8);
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
          background: var(--nav-bg);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--line);
          padding: 16px 32px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .nav-logo { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 18px; letter-spacing: -0.04em; }
        .nav-logo span { color: var(--accent); }
        .nav-actions { display: flex; align-items: center; gap: 22px; }
        .nav-links { display: flex; gap: 24px; }
        .nav-links a {
          font-family: 'JetBrains Mono', monospace; font-size: 12px;
          color: var(--ink-soft); text-decoration: none; letter-spacing: 0.02em;
          transition: color 0.15s ease;
        }
        .nav-links a:hover { color: var(--accent); }
        .menu-toggle {
          width: 38px; height: 38px; display: none; place-items: center;
          border: 1px solid var(--line); border-radius: 10px; padding: 0;
          background: var(--surface); color: var(--ink); cursor: pointer;
        }
        .menu-toggle svg { width: 19px; height: 19px; }
        .menu-toggle:hover { border-color: var(--accent); color: var(--accent); }
        .menu-toggle:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
        .theme-toggle {
          width: 38px; height: 38px; display: inline-grid; place-items: center;
          border: 1px solid var(--line); border-radius: 10px; padding: 0;
          background: var(--surface); color: var(--ink); cursor: pointer;
          transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease;
        }
        .theme-toggle svg { width: 19px; height: 19px; }
        .theme-toggle:hover { border-color: var(--accent); color: var(--accent); }
        .theme-toggle:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }

        /* Hero */
        .hero {
          position: relative; overflow: hidden;
          padding: 76px 48px 72px;
          display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 56px; align-items: center;
          max-width: 1120px; min-height: 440px; margin: 0;
          color: var(--hero-ink);
          background: var(--hero-bg);
          border-radius: 0 0 24px 24px;
        }
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 9px;
          font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--accent);
          margin-bottom: 20px; letter-spacing: 0.04em;
        }
        .hero-eyebrow::before {
          content: ""; width: 7px; height: 7px; border-radius: 50%; background: #79e2c0;
          box-shadow: 0 0 14px rgba(121,226,192,0.7);
        }
        .hero h1 {
          font-size: clamp(48px, 6vw, 68px); font-weight: 700; line-height: 1.02;
          letter-spacing: -0.06em; margin-bottom: 16px;
        }
        .hero-role {
          font-family: 'JetBrains Mono', monospace; font-size: 15px; color: var(--hero-muted);
          margin-bottom: 22px; min-height: 24px;
        }
        .hero-role .cursor { display: inline-block; width: 8px; height: 16px; background: #79e2c0; margin-left: 2px; animation: blink 1s step-end infinite; vertical-align: -2px; }
        @keyframes blink { 50% { opacity: 0; } }
        .hero-pitch { font-size: 15px; color: var(--hero-muted); max-width: 500px; margin-bottom: 30px; line-height: 1.8; }
        .hero-ctas { display: flex; gap: 12px; flex-wrap: wrap; }
        .btn {
          font-family: 'JetBrains Mono', monospace; font-size: 13px; padding: 11px 20px;
          border-radius: 9px; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
          border: 1px solid transparent; transition: all 0.18s ease; cursor: pointer;
        }
        .btn-primary { background: #a7f3d0; color: #10251e; border-color: #a7f3d0; font-weight: 600; }
        .btn-primary:hover { background: #c4f9df; transform: translateY(-2px); }
        .btn-ghost { color: var(--hero-ink); background: rgba(255,255,255,0.5); border-color: rgba(83,97,120,0.22); }
        .btn-ghost:hover { border-color: var(--accent); background: rgba(255,255,255,0.72); }
        .portfolio-root[data-theme="dark"] .btn-ghost { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.18); }
        .portfolio-root[data-theme="dark"] .btn-ghost:hover { border-color: #9fb3ff; background: rgba(255,255,255,0.11); }

        /* Terminal card */
        .terminal {
          background: rgba(8,14,25,0.82); border: 1px solid rgba(187,203,231,0.16);
          border-radius: 14px; padding: 22px 22px 26px;
          box-shadow: 0 24px 60px -24px rgba(0,0,0,0.65);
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
        .section { padding: 82px 40px; transition: opacity 0.6s ease, transform 0.6s ease; }
        .section.soft { background: var(--bg-soft); }
        .section-inner { max-width: 1120px; margin: 0; transition: opacity 0.7s ease, transform 0.7s ease; }
        .eyebrow { font-size: 12px; color: var(--accent); margin-bottom: 18px; letter-spacing: 0.02em; }
        .eyebrow.closing { margin-top: 40px; margin-bottom: 0; opacity: 0.55; }
        .jsx-tag { font-family: 'JetBrains Mono', monospace; }
        .section h2 { font-size: 32px; letter-spacing: -0.04em; margin-bottom: 20px; }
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
        .timeline-dot { position: absolute; left: 0; top: 5px; width: 15px; height: 15px; border-radius: 50%; background: var(--surface); border: 2px solid var(--accent); }
        .ti-role { font-size: 18px; font-weight: 600; font-family: 'Space Grotesk', sans-serif; }
        .ti-meta { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-soft); margin: 4px 0 12px; }
        .ti-points { margin: 0; padding-left: 18px; color: var(--ink-soft); font-size: 14.5px; }
        .ti-points li { margin-bottom: 6px; }

        /* Projects */
        .projects-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-top: 8px; }
        .card {
          position: relative; overflow: hidden;
          background: var(--surface); border: 1px solid var(--line);
          border-radius: 16px; padding: 26px;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .card::before {
          content: ""; position: absolute; inset: 0 0 auto; height: 3px;
          background: linear-gradient(90deg, #405cf5, #79e2c0);
          opacity: 0; transition: opacity 0.2s ease;
        }
        .card:hover { transform: translateY(-4px); border-color: var(--accent); box-shadow: var(--card-shadow); }
        .card:hover::before { opacity: 1; }
        .card-name { font-size: 19px; font-weight: 600; font-family: 'Space Grotesk', sans-serif; letter-spacing: -0.02em; margin-bottom: 4px; }
        .card-tagline { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--accent); margin-bottom: 14px; }
        .card-desc { font-size: 14px; color: var(--ink-soft); margin-bottom: 18px; line-height: 1.7; }
        .card-tech { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px; }
        .card-tech span { font-size: 11px; font-family: 'JetBrains Mono', monospace; padding: 5px 9px; background: var(--surface-muted); border: 1px solid var(--surface-muted-line); border-radius: 7px; color: var(--ink-soft); }
        .card-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 10px 18px; }
        .card-link { font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 500; color: var(--accent); text-decoration: none; display: inline-flex; align-items: center; gap: 6px; }
        .card-link:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 3px; }
        .card-note { font-size: 11.5px; color: var(--ink-soft); margin-top: 6px; }

        /* Certs */
        .certs-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px; }
        .cert-chip { font-size: 13px; padding: 9px 16px; border-radius: 10px; border: 1px solid var(--line); background: var(--surface); }

        /* Contact */
        .contact-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 8px; }
        .contact-item { border: 1px solid var(--line); border-radius: 12px; padding: 18px; background: var(--surface); }
        .contact-label { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-soft); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 6px; }
        .contact-value { font-size: 14.5px; font-weight: 500; word-break: break-word; }
        .contact-value a { color: var(--ink); text-decoration: none; }
        .contact-value a:hover { color: var(--accent); }

        footer { padding: 30px 32px; text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-soft); border-top: 1px solid var(--line); }

        @media (max-width: 860px) {
          .hero { grid-template-columns: 1fr; gap: 36px; padding: 58px 32px; min-height: auto; }
          .hero h1 { font-size: 40px; }
          .terminal { max-width: 560px; }
          .section { padding: 64px 32px; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
          .contact-grid { grid-template-columns: repeat(2, 1fr); }
          .nav { padding: 14px 24px; align-items: center; }
          .nav-actions { width: auto; min-width: 0; justify-content: flex-end; gap: 10px; }
          .menu-toggle { display: inline-grid; }
          .nav-links {
            display: none; position: absolute; top: 100%; left: 0; right: 0;
            min-width: 0; flex: none; flex-direction: column; gap: 0;
            overflow: visible; padding: 8px 24px 14px;
            background: var(--nav-bg); border-bottom: 1px solid var(--line);
            box-shadow: 0 16px 24px -24px rgba(0,0,0,0.5);
          }
          .nav[data-menu-open="true"] .nav-links { display: flex; }
          .nav-links a { flex: none; padding: 11px 0; border-top: 1px solid var(--line); }
          .theme-toggle { flex: 0 0 38px; }
        }
        @media (max-width: 560px) {
          .nav { padding: 14px 20px; }
          .nav-links { padding-right: 20px; padding-left: 20px; }
          .hero { padding: 48px 22px; border-radius: 0 0 18px 18px; }
          .hero h1 { font-size: 42px; }
          .hero-pitch { font-size: 14px; }
          .terminal { padding: 18px; }
          .terminal pre { font-size: 11px; }
          .section { padding: 54px 22px; }
          .section h2 { font-size: 27px; }
          .skills-grid, .projects-grid, .contact-grid { grid-template-columns: 1fr; }
          .card { padding: 22px; }
        }
      `}</style>

      {/* Nav */}
      <nav
        className="nav"
        data-menu-open={menuOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape") setMenuOpen(false);
        }}
      >
        <div className="nav-logo">avni<span>.</span>dev</div>
        <div className="nav-actions">
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          <div className="nav-links" id="site-navigation">
            <a href="#about" onClick={() => setMenuOpen(false)}>about</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>skills</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>experience</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>projects</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>contact</a>
          </div>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            aria-pressed={theme === "dark"}
            onClick={() => setTheme((currentTheme) => currentTheme === "light" ? "dark" : "light")}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {theme === "light" ? (
                <path d="M20.5 14.5A8 8 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />
              ) : (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="hero">
        <div>
          <div className="hero-eyebrow mono">&lt;Portfolio /&gt;</div>
          <h1>Avni Singh</h1>
          <div className="hero-role" aria-label={fullText}>{typed}<span className="cursor" /></div>
          <p className="hero-pitch">
            Software developer with 2.5+ years of hands-on experience building responsive React interfaces and production e-commerce experiences. I work across React, JavaScript, Shopify, WordPress, and REST APIs, with a focus on polished UI and reliable delivery.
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
{"  "}<span className="prop">role</span>{": "}<span className="str">'Software Developer'</span>{",\n"}
{"  "}<span className="prop">stack</span>{": ["}<span className="str">'React'</span>{", "}<span className="str">'Shopify'</span>{", "}<span className="str">'Node'</span>{"],\n"}
{"  "}<span className="prop">tools</span>{": ["}<span className="str">'Claude'</span>{", "}<span className="str">'Cursor'</span>{", "}<span className="str">'Copilot'</span>{"],\n"}
{"  "}<span className="prop">experience</span>{": "}<span className="str">'2.5+ years'</span>{",\n"}
{"  "}<span className="prop">basedIn</span>{": "}<span className="str">'Lucknow, IN'</span>{",\n"}
{"};"}</pre>
        </div>
      </div>

      {/* About */}
      <Section id="about" label="About">
        <h2>Turning ideas into polished, production-ready experiences</h2>
        <p className="lede">
          I'm a software developer focused on React and frontend engineering. I've built responsive, component-driven interfaces for e-commerce, internal business tools, and full-stack MERN products, including work with Shopify, WordPress, REST APIs, and authentication. I also work with Claude, Cursor, and GitHub Copilot to support research, implementation, and iteration, while reviewing and validating the code I ship.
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
              <div className="card-actions">
                <a className="card-link" href={p.link} target="_blank" rel="noreferrer">{p.linkLabel} ↗</a>
                {p.secondaryLink && (
                  <a className="card-link" href={p.secondaryLink.href} target="_blank" rel="noreferrer">
                    {p.secondaryLink.label} ↗
                  </a>
                )}
              </div>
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
