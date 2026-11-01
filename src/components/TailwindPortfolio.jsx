"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowRight, BriefcaseBusiness, ChevronRight, Code2, Database, Globe2, Layers3, Mail, Menu, ServerCog, ShieldCheck, X } from "lucide-react";
import MdiGithub from "@/components/GithubIcon";
import { RiLinkedinBoxFill } from "@/components/LinkedinIcon";
import ThemeToggle from "@/components/ThemeToggle";

const projects = [
  { name: "TerraBlocks", type: "Real estate investment platform", status: "Live in production", description: "A unified public website, investor portal, and administration workspace with secure workflows from onboarding through document management.", tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"], art: "terra", url: "https://www.terrablocks.us/" },
  { name: "Nucleus", type: "Multi-tenant mortgage SaaS / LOS & CRM", status: "In progress", description: "Tenant-isolated borrower and staff workflows for applications, loan processing, documents, tasks, and lead management.", tags: ["Next.js", "React", "Supabase", "Tailwind CSS"], art: "nucleus" },
  { name: "Data Feed Optimizer", type: "Data processing & web scraping platform", description: "Scheduled collection, normalization, and queue-driven processing for high-volume external product data.", tags: ["Laravel", "PHP", "MySQL", "Queues"], art: "data-feed" },
  { name: "Lead Snap", type: "Lead management SaaS dashboard", description: "A component-based Vue 3 dashboard connecting polished Figma implementation with Laravel REST APIs and centralized state.", tags: ["Vue 3", "Pinia", "Laravel", "REST APIs"], art: "lead-snap", url: "https://leadsnap.com/" },
  { name: "Breaker19", type: "Carrier & shipment portal", description: "Operational shipment workflows delivered across Vue, Laravel, PostgreSQL, and AWS service integrations.", tags: ["Vue.js", "Laravel", "PostgreSQL", "AWS"], art: "breaker" },
];

const skills = [
  [<Code2 aria-hidden="true" />, "Frontend engineering", ["React", "Next.js", "Vue.js", "Nuxt.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vuetify"]],
  [<ServerCog aria-hidden="true" />, "Backend & APIs", ["Laravel", "PHP", "Node.js", "Express.js", "REST APIs", "Eloquent ORM", "Queues", "WebSockets"]],
  [<Database aria-hidden="true" />, "Data & security", ["PostgreSQL", "MySQL", "Redis", "Supabase", "RLS", "Authentication", "RBAC", "MFA/TOTP"]],
  [<Globe2 aria-hidden="true" />, "Cloud & delivery", ["AWS EC2", "Amazon S3", "Vercel", "DigitalOcean", "Docker", "CI/CD", "GitHub Actions", "Nginx"]],
];
const stack = ["Laravel", "Next.js", "React", "TypeScript", "Vue.js", "PostgreSQL", "Supabase", "AWS", "Node.js"];

const terminalCodeTokens = [
  ["const", "code-purple"],
  [" engineer = {\n  name: "],
  ['"Zeeshan Masood"', "code-green"],
  [",\n  focus: ["],
  ['"SaaS"', "code-green"],
  [", "],
  ['"architecture"', "code-green"],
  ["],\n  stack: ["],
  ['"Laravel"', "code-green"],
  [", "],
  ['"Next.js"', "code-green"],
  ["],\n  ships: "],
  ["true", "code-blue"],
  [",\n  quality: "],
  ['"production-ready"', "code-purple"],
  ["\n};"],
];
const terminalCodeLength = terminalCodeTokens.reduce((total, [text]) => total + text.length, 0);

function LegacyTerminal() {
  return <div className="terminal" aria-label="Example TypeScript architecture object"><div className="terminal-bar"><span className="terminal-dots"><i /><i /><i /></span><span>zeeshan@build: ~/architecture.ts</span><span className="terminal-live">live</span></div><pre aria-hidden="true"><code><span className="code-purple">const</span> engineer = {'{'}{"\n"}  name: <span className="code-green">"Zeeshan Masood"</span>,{"\n"}  focus: [<span className="code-green">"SaaS"</span>, <span className="code-green">"architecture"</span>],{"\n"}  stack: [<span className="code-green">"Laravel"</span>, <span className="code-green">"Next.js"</span>],{"\n"}  ships: <span className="code-blue">true</span>,{"\n"}  quality: <span className="code-purple">"production-ready"</span>{"\n"}{'}'};</code></pre><div className="terminal-footer"><span>⌘</span> building practical systems, end to end</div></div>;
}

function Terminal() {
  const [typedCharacters, setTypedCharacters] = useState(0);
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setTypedCharacters(terminalCodeLength);
      return undefined;
    }

    let typingInterval;
    let completionTimeout;
    const startTimeout = window.setTimeout(() => {
      setShowCursor(true);
      typingInterval = window.setInterval(() => {
        setTypedCharacters((currentLength) => {
          const nextLength = Math.min(currentLength + 1, terminalCodeLength);
          if (nextLength === terminalCodeLength) {
            window.clearInterval(typingInterval);
            completionTimeout = window.setTimeout(() => setShowCursor(false), 650);
          }
          return nextLength;
        });
      }, 30);
    }, 400);

    return () => {
      window.clearTimeout(startTimeout);
      window.clearInterval(typingInterval);
      window.clearTimeout(completionTimeout);
    };
  }, []);

  let remainingCharacters = typedCharacters;
  return <div className="terminal" aria-label="Example TypeScript architecture object"><div className="terminal-bar"><span className="terminal-dots"><i /><i /><i /></span><span>zeeshan@build: ~/architecture.ts</span><span className="terminal-live">live</span></div><pre aria-hidden="true" className="terminal-code"><code>{terminalCodeTokens.map(([text, className], index) => {
    const visibleText = text.slice(0, Math.max(0, remainingCharacters));
    remainingCharacters -= text.length;
    return visibleText ? <span className={className} key={`${text}-${index}`}>{visibleText}</span> : null;
  })}{showCursor && <span className="typing-cursor">|</span>}</code></pre><div className="terminal-footer"><span>{"\u2318"}</span> building practical systems, end to end</div></div>;
}

function ProjectArtwork({ art, name }) {
  const visuals = {
    terra: <><div className="terra-copy"><small>Real estate investing</small><strong>Invest in your future.</strong><span>Explore opportunities</span></div><div className="terra-buildings"><i /><i /><i /><i /></div><div className="terra-stat"><b>Portfolio</b><span>Active projects</span></div></>,
    nucleus: <><div className="nucleus-copy"><small>Loan workspace</small><strong>Borrower journey</strong></div><div className="nucleus-steps"><span className="active">Application</span><span>Documents</span><span>Review</span><span>Close</span></div><div className="nucleus-card"><b>Prequalification</b><i /><i /></div></>,
    "data-feed": <><div className="feed-copy"><small>Pipeline health</small><strong>Normalized feeds</strong></div><div className="feed-bars"><i /><i /><i /><i /><i /><i /></div><div className="feed-queue"><span>Queue</span><b>24</b><em>processing</em></div></>,
    "lead-snap": <><div className="lead-sidebar"><i /><i /><i /><i /></div><div className="lead-dashboard"><small>Lead performance</small><strong>1,284</strong><div><i /><i /><i /></div></div><div className="lead-list"><span /><span /><span /></div></>,
    breaker: <><div className="breaker-copy"><small>Shipment 10428</small><strong>In transit</strong></div><div className="breaker-route"><i /><span /><i /></div><div className="breaker-load"><b>Carrier assignment</b><span>Driver confirmed</span></div></>,
  };
  return <div className={`project-art ${art}`} aria-label={`${name} visual summary`}><div className="art-browser"><i /><i /><i /><span /></div>{visuals[art]}</div>;
}

export default function TailwindPortfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    document.documentElement.classList.add("has-scroll-animations");
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-scroll-animations");
    };
  }, []);
  return <main className="portfolio-shell">
    <header className="site-nav">
      <a href="#top" className="wordmark" aria-label="Zeeshan Masood home"><span>ZM</span><b>Zeeshan Masood</b></a>
      <nav id="site-navigation" className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Primary navigation">
        {[["About", "about"], ["Work", "work"], ["Capabilities", "capabilities"], ["Experience", "experience"]].map(([label, id]) => <a onClick={() => setMenuOpen(false)} href={`#${id}`} key={id}>{label}</a>)}
        <a className="nav-contact" onClick={() => setMenuOpen(false)} href="#contact">Let&apos;s talk <ArrowRight size={14} /></a>
        <ThemeToggle mobile />
      </nav>
      <div className="nav-actions"><ThemeToggle /><a className="nav-cta" href="#contact">Start a conversation <ArrowRight size={15} /></a></div>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-controls="site-navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <section id="top" className="hero-section">
      <div className="hero-copy reveal"><p className="eyebrow"><span /> Senior Full Stack Engineer</p><h1>Building scalable <em>SaaS products</em> from idea to production.</h1><p className="hero-description">Senior Full Stack Engineer specializing in Laravel, Next.js, React, TypeScript, and production-ready SaaS applications. I turn complex business requirements into secure, scalable digital products.</p><div className="hero-actions"><a className="button button-primary" href="#work">View projects <ArrowDownRight size={17} /></a><a className="button button-secondary" href="#contact">Let&apos;s talk <ArrowRight size={17} /></a></div><div className="hero-tech"><span>Core stack</span><b>Laravel</b><b>Next.js</b><b>React</b><b>TypeScript</b></div></div>
      <div className="hero-terminal reveal reveal-delay"><div className="terminal-orbit orbit-one" /><div className="terminal-orbit orbit-two" /><Terminal /></div>
    </section>
    <section className="trust-strip" aria-label="Professional focus"><div><b>8+ years</b><span>building production software</span></div><div><b>End-to-end ownership</b><span>architecture to deployment</span></div><div><b>Security-minded</b><span>auth, roles, and data access</span></div></section>
    <section id="about" className="about-section section-grid"><div className="section-label"><span>01</span><p>How I work</p></div><div className="about-copy reveal"><p className="eyebrow">A systems-minded partner</p><h2>Software that serves the business <em>and the people using it.</em></h2><div className="about-details"><p>I work across application architecture, relational data design, backend business logic, and modern product interfaces. The goal is not simply to ship features: it is to create software that is maintainable, secure, and ready for real operational use.</p><aside className="expertise-panel" aria-label="Engineering expertise"><span>Engineering focus</span><b>Architecture <i>+</i> delivery</b><small>From tenant-aware access and data design to deployment and production support.</small></aside></div><div className="principles"><span><ShieldCheck /> Authentication, authorization, and tenant-aware access</span><span><Layers3 /> Reusable interfaces and structured application workflows</span><span><BriefcaseBusiness /> Clear ownership through deployment and production support</span></div></div></section>
    <section id="work" className="work-section"><div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Products with <em>real operational depth.</em></h2></div><a className="text-link" href="/projects">Explore all projects <ArrowRight size={16} /></a></div><div className="project-grid">{projects.map((project, index) => <article className={`project-card ${index === 0 ? "project-feature" : ""} ${index === 1 ? "project-secondary" : ""} reveal reveal-${index + 1}`} key={project.name}><ProjectArtwork art={project.art} name={project.name} /><div className="project-body"><div className="project-meta"><span>{project.type}</span>{project.status && <b className={project.status === "In progress" ? "status-progress" : "status-live"}>{project.status}</b>}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href={project.url || "/projects"} target={project.url ? "_blank" : undefined} rel={project.url ? "noreferrer" : undefined} className="project-link">{project.url ? "Visit project" : "View project details"} <ChevronRight size={16} /></a></div></article>)}</div></section>
    <section id="capabilities" className="capabilities-section"><div className="section-heading"><div><p className="eyebrow">Technical range</p><h2>A practical stack for <em>complex products.</em></h2></div></div><div className="marquee" aria-label="Primary technology stack" tabIndex={0}><div className="marquee-track">{[...stack, ...stack].map((item, index) => <span key={`${item}-${index}`}>{item}<i>✦</i></span>)}</div></div><div className="skills-grid">{skills.map(([icon, title, items]) => <article key={title} className="skill-card reveal"><div className="skill-icon">{icon}</div><h3>{title}</h3><div>{items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div></section>
    <section id="experience" className="experience-section section-grid"><div className="section-label"><span>02</span><p>Experience</p></div><div><div className="section-heading"><div><p className="eyebrow">Professional journey</p><h2>Reliable delivery, <em>over the long term.</em></h2></div></div><div className="timeline"><article className="timeline-item current reveal"><time>Jan 2026 — Present</time><div><span className="timeline-dot" /><p className="timeline-role">Senior Full Stack Engineer <i>/</i> Independent Consultant</p><p>Building production-grade SaaS applications for international clients across architecture, database design, frontend and backend delivery, authentication, integrations, deployment, and production support.</p><ul><li>TerraBlocks — fully developed and deployed real estate investment platform.</li><li>Nucleus — multi-tenant mortgage SaaS currently in progress.</li></ul></div></article><article className="timeline-item reveal"><time>Nov 2018 — Dec 2025</time><div><span className="timeline-dot" /><p className="timeline-role">Senior Web Developer <i>at</i> Peek International</p><p>Developed Laravel-based SaaS platforms, marketplaces, and business applications with secure APIs, optimized relational databases, modern Vue/React interfaces, and production deployments.</p><ul><li>Payment integrations including Stripe, PayPal, and Paymob.</li><li>AWS EC2, DigitalOcean, VPS, Nginx/Apache, and CI/CD delivery.</li></ul></div></article></div></div></section>
    <section id="contact" className="contact-section reveal"><div><p className="eyebrow">Available for the right opportunity</p><h2>Have a product problem worth solving?</h2><p>Let&apos;s discuss the architecture, the product, or the next feature your team needs to ship.</p></div><a className="button button-light" href="mailto:zeeshanmsd93@gmail.com">Get in touch <ArrowRight size={18} /></a></section>
    <footer className="site-footer"><a href="#top" className="wordmark"><span>ZM</span><b>Zeeshan Masood</b></a><p>Senior Full Stack Engineer · Rawalpindi, Pakistan</p><div><a href="https://github.com/zee78/" target="_blank" rel="noreferrer" aria-label="GitHub"><MdiGithub /></a><a href="https://www.linkedin.com/in/zeeshan-masood-b80b32b2/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><RiLinkedinBoxFill /></a><a href="mailto:zeeshanmsd93@gmail.com" aria-label="Email"><Mail /></a></div></footer>
  </main>;
}
