"use client";

import { useState } from "react";
import MdiGithub from "@/components/GithubIcon";
import { RiLinkedinBoxFill } from "@/components/LinkedinIcon";
import {
  ArrowRight,
  Code2,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

const projects = [
  [
    "TerraBlocks",
    "Real Estate Investment Platform",
    "Production grade platform unifying a public website, investor portal and administrative workflows with secure, role based access.",
    ["Next.js", "React", "Supabase", "TypeScript"],
    "from-emerald-950 to-emerald-700",
    "https://www.terrablocks.us/",
  ],
  [
    "Nucleus",
    "Multi-Tenant Mortgage SaaS",
    "Loan origination, CRM, borrower portal and staff workflows with tenant-isolated data and role-based permissions.",
    ["Next.js", "React", "Supabase", "PostgreSQL"],
    "from-blue-950 to-blue-600",
  ],
  [
    "Lead Snap",
    "Lead Management SaaS Dashboard",
    "A Figma-to-production Vue 3 dashboard with Pinia state management and Laravel REST API integration.",
    ["Vue 3", "Pinia", "Laravel", "REST APIs"],
    "from-violet-950 to-violet-600",
    "https://leadsnap.com/",
  ],
  [
    "Data Feed Optimizer",
    "Data Processing & Web Scraping Platform",
    "A Laravel based platform for collecting, normalizing and validating high volume product data through scheduled workflows.",
    ["Laravel", "MySQL", "Queues", "REST APIs"],
    "from-orange-100 to-orange-300",
  ],
  [
    "Pluto Pakistan",
    "E-commerce Platform",
    "Full stack development for an e-commerce platform, using Vue.js and Nuxt.js on the frontend with Laravel powering the backend.",
    ["Vue.js", "Nuxt.js", "Laravel", "PHP"],
    "from-cyan-950 to-cyan-600",
  ],
];

const filters = ["All", "Next.js", "React", "TypeScript", "Laravel", "Vue.js"];

const groups = [
  [
    "Frontend",
    [
      "React",
      "Next.js",
      "Vue 3",
      "NuxtJS",
      "JavaScript",
      "TypeScript",
      "Tailwind",
      "Bootstrap",
    ],
  ],
  ["Backend", ["Laravel", "PHP", "Node.js", "Express", "WebSockets", "Queues"]],
  [
    "Data & Security",
    ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Supabase", "RBAC"],
  ],
  [
    "Cloud & DevOps",
    ["Vercel", "AWS EC2", "Docker", "CI/CD", "GitHub Actions", "Nginx"],
  ],
];

const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Contact",
];

function LegacyArrow() {
  return <span aria-hidden="true">→</span>;
}

function Arrow() {
  return <ArrowRight aria-hidden="true" size={16} strokeWidth={2.5} />;
}

function ButtonLink({ children, className = "", ...props }) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-3 rounded-md px-4 py-3 text-sm font-bold transition ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

function ProjectPreview({ gradient, title }) {
  return (
    <div
      className={`h-44 bg-gradient-to-br ${gradient} p-3 text-white sm:h-52`}
      aria-label={`${title} preview`}
    >
      <div className="flex gap-1">
        <i className="h-1.5 w-1.5 rounded-full bg-white/60" />
        <i className="h-1.5 w-1.5 rounded-full bg-white/60" />
        <i className="h-1.5 w-1.5 rounded-full bg-white/60" />
      </div>
      <div className="mt-8 rounded-lg border border-white/20 bg-slate-950/20 p-4 shadow-lg backdrop-blur-sm">
        <p className="text-xs font-medium uppercase tracking-[0.15em] text-white/70">
          Product preview
        </p>
        <p className="mt-2 text-2xl font-bold">{title}</p>
        <div className="mt-6 flex gap-2">
          <span className="h-2 w-20 rounded bg-white/70" />
          <span className="h-2 w-10 rounded bg-white/40" />
        </div>
      </div>
    </div>
  );
}

export default function TailwindPortfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleProjects = projects.filter(
    ([, , , tags]) => activeFilter === "All" || tags.includes(activeFilter),
  );

  return (
    <main className="mx-auto !max-w-[1600px] !px-4 sm:!px-6 lg:!px-8">
      <header className="flex h-20 items-center justify-between border-b border-slate-200 dark:border-slate-800">
        <a href="#top" className="flex items-center gap-3 font-bold">
          <b className="text-2xl tracking-tighter text-blue-600">ZM</b>
          <span className="hidden sm:inline">Zeeshan Masood</span>
        </a>
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              className="text-sm font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
              href={`#${item.toLowerCase()}`}
            >
              {item}
            </a>
          ))}
        </nav>
        <ButtonLink
          href="mailto:zeeshanmsd93@gmail.com"
          className="bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/20 hover:brightness-110"
        >
          Hire Me
        </ButtonLink>
      </header>

      <section
        id="top"
        className="relative isolate min-h-[560px] overflow-hidden rounded-b-2xl bg-slate-950 px-6 py-16 sm:px-10 lg:min-h-[650px] lg:px-16 lg:py-24"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(3,9,20,.98), rgba(3,9,20,.9) 38%, rgba(3,9,20,.25) 72%), url('/images/portfolio-bg.png')",
          backgroundPosition: "right",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat"
        }}
      >
        <div className="relative z-10 max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-md border border-blue-400/20 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-blue-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Senior Full Stack Engineer
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            I build scalable
            <br />
            <span className="text-violet-400">web applications</span>
            <br />
            that deliver results.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            7+ years of experience building production grade SaaS platforms,
            marketplaces, dashboards and data-driven web applications with
            Laravel, Next.js, React, TypeScript and AI-assisted workflows.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink
              href="#projects"
              className="bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:brightness-110"
            >
              View My Work <Arrow />
            </ButtonLink>
            <ButtonLink
              href="mailto:zeeshanmsd93@gmail.com"
              className="border border-slate-600 text-white hover:border-blue-400"
            >
              Download Resume <Download size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} /> Rawalpindi, Pakistan
            </span>
            <a
              className="inline-flex items-center gap-2"
              href="mailto:zeeshanmsd93@gmail.com"
            >
              <Mail size={15} /> zeeshanmsd93@gmail.com
            </a>
            <a
              className="inline-flex items-center gap-2"
              href="tel:+923369031810"
            >
              <Phone size={15} /> +92 336 9031810
            </a>
          </div>
        </div>
        <div className="absolute right-6 z-10 flex w-[min(100%-3rem,330px)] justify-around rounded-lg border border-slate-600 bg-slate-950/85 p-4 text-white backdrop-blur">
          <a
            className="grid place-items-center gap-1 text-lg"
            href="https://github.com/zee78/"
            target="_blank"
            rel="noreferrer"
          >
            <MdiGithub />
            <small className="text-xs">GitHub</small>
          </a>
          <a
            className="grid place-items-center gap-1 text-lg"
            href="https://www.linkedin.com/in/zeeshan-masood-b80b32b2/"
            target="_blank"
            rel="noreferrer"
          >
            <RiLinkedinBoxFill />
            <small className="text-xs">LinkedIn</small>
          </a>
          <a
            className="grid place-items-center gap-1 text-lg"
            href="mailto:zeeshanmsd93@gmail.com"
          >
            <Mail />
            <small className="text-xs">Email</small>
          </a>
          <a
            className="grid place-items-center gap-1 text-lg"
            href="tel:+923369031810"
          >
            <MessageCircle />
            <small className="text-xs">WhatsApp</small>
          </a>
        </div>
      </section>

      <section className="my-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-4 lg:p-6">
        {[
          ["7+", "Years Experience"],
          ["20+", "Projects Completed"],
          ["Multi-tenant", "SaaS Architecture"],
          ["AI-ready", "Modern Applications"],
        ].map(([value, label]) => (
          <div key={value} className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-50 font-bold text-blue-600 dark:bg-blue-500/10">
              <Code2 size={18} />
            </span>
            <div>
              <b className="block text-lg">{value}</b>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {label}
              </span>
            </div>
          </div>
        ))}
      </section>

      <section
        id="projects"
        className="mb-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Featured Work
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Projects I&apos;m Proud Of
            </h2>
          </div>
          <a className="text-sm font-bold text-blue-600 flex items-center gap-1" href="/projects">
            View All Projects <Arrow />
          </a>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setActiveFilter(item)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${activeFilter === item ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-blue-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {visibleProjects.map(([title, type, copy, tags, gradient, url]) => (
            <article
              key={title}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-950"
            >
              <ProjectPreview gradient={gradient} title={title} />
              <div className="p-5">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm text-blue-600">{type}</p>
                <p className="mt-4 min-h-[72px] text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {copy}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex justify-between border-t border-slate-200 pt-4 text-xs font-bold text-blue-600 dark:border-slate-700">
                  <a
                    className="inline-flex items-center gap-1"
                    href={url || "/projects"}
                    target={url ? "_blank" : undefined}
                    rel={url ? "noreferrer" : undefined}
                  >
                    {url ? "Visit Project" : "Explore Project"}{" "}
                    <ArrowRight size={16} />
                  </a>
                  <a href="/projects" className="flex items-center gap-1">
                    Case Study <Arrow />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="skills"
        className="mb-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Technologies &amp; Tools
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Technologies I Work With
            </h2>
          </div>
          <a
            className="text-sm font-bold text-blue-600 flex items-center gap-1"
            href="https://github.com/zee78/"
            target="_blank"
            rel="noreferrer"
          >
            Explore on GitHub <Arrow />
          </a>
        </div>
        <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 dark:border-slate-700 dark:bg-slate-700 sm:grid-cols-2 xl:grid-cols-4">
          {groups.map(([name, items]) => (
            <div className="bg-white p-5 dark:bg-slate-900" key={name}>
              <h3 className="font-bold">{name}</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {items.map((item) => (
                  <span
                    className="grid justify-items-center gap-1 text-xs text-slate-600 dark:text-slate-300"
                    key={item}
                  >
                    <i className="grid h-7 w-7 place-items-center rounded bg-blue-50 text-xs font-bold not-italic text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                      {item[0]}
                    </i>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <article
          id="about"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            About Me
          </p>
          <h2 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
            Building solutions
            <br />
            with passion and precision.
          </h2>
          <p className="mt-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
            I&apos;m a Senior Full Stack Engineer who builds secure, scalable
            products from architecture and database design to responsive
            interfaces, integrations, cloud deployment and production support.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-slate-700 dark:text-slate-200">
            {[
              "Architecture, multi-tenant design and data isolation",
              "Authentication, authorization, RBAC and MFA/TOTP",
              "REST APIs, third-party integrations and CI/CD",
              "Performance optimization and production support",
            ].map((item) => (
              <li key={item}>
                ✓ <span className="ml-1">{item}</span>
              </li>
            ))}
          </ul>
          <ButtonLink
            href="mailto:zeeshanmsd93@gmail.com"
            className="mt-6 border border-slate-300 text-slate-700 hover:border-blue-500 dark:border-slate-600 dark:text-white"
          >
            More About Me <Arrow />
          </ButtonLink>
        </article>
        <article
          id="experience"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Experience
          </p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            My Professional Journey
          </h2>
          <div className="mt-7 space-y-7 border-l border-slate-300 pl-6 dark:border-slate-700">
            <div className="relative">
              <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-blue-600 ring-4 ring-blue-100 dark:ring-blue-900" />
              <time className="text-xs text-slate-500">Jan 2026 — Present</time>
              <h3 className="mt-2 font-bold">
                Senior Full Stack Engineer / Independent Consultant
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Building production grade SaaS applications for international
                clients across architecture, security, integrations, deployment
                and production support.
              </p>
            </div>
            <div className="relative">
              <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border border-slate-500 bg-white dark:bg-slate-900" />
              <time className="text-xs text-slate-500">
                Nov 2018 — Dec 2025
              </time>
              <h3 className="mt-2 font-bold">Senior Web Developer</h3>
              <b className="text-sm text-blue-600">Peek International</b>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Led development of SaaS platforms, marketplaces and custom
                applications using Laravel, React, Next.js, Vue.js, Node.js and
                TypeScript.
              </p>
            </div>
          </div>
        </article>
      </section>

      <section
        id="contact"
        className="mb-5 grid gap-5 rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-900 to-indigo-900 p-6 text-white sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-blue-500 text-xl">
          <Send size={20} />
        </span>
        <div>
          <h2 className="text-xl font-bold sm:text-2xl">
            Let&apos;s build something amazing together
          </h2>
          <p className="mt-1 text-sm text-blue-100">
            I&apos;m currently available for freelance / full-time
            opportunities.
          </p>
        </div>
        <ButtonLink
          href="mailto:zeeshanmsd93@gmail.com"
          className="bg-white text-blue-700 hover:bg-blue-50"
        >
          Get In Touch <Arrow />
        </ButtonLink>
      </section>

      <footer className="flex flex-col gap-5 py-8 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <a
          className="text-2xl font-bold tracking-tighter text-blue-600"
          href="#top"
        >
          ZM
        </a>
        <p>© 2026 Zeeshan Masood. All rights reserved.</p>
        <div className="flex gap-5">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-semibold hover:text-blue-600"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="flex gap-3">
          <a
            className="grid h-8 w-8 place-items-center rounded border border-slate-300 dark:border-slate-700"
            href="https://github.com/zee78/"
            target="_blank"
            rel="noreferrer"
          >
            <MdiGithub />
          </a>
          <a
            className="grid h-8 w-8 place-items-center rounded border border-slate-300 dark:border-slate-700"
            href="https://www.linkedin.com/in/zeeshan-masood-b80b32b2/"
            target="_blank"
            rel="noreferrer"
          >
            <RiLinkedinBoxFill />
          </a>
        </div>
      </footer>
    </main>
  );
}
