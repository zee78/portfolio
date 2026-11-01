"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowLeft, ArrowRight, ExternalLink, FileText } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const projects = [
  {
    slug: "terrablocks",
    title: "TerraBlocks",
    type: "Real Estate Investment Platform",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "shadcn/ui",
      "Vercel",
    ],
    url: "https://www.terrablocks.us/",
    caseStudy: [
      "Delivered a production platform spanning a public website, investor portal and administrative workflows.",
      "Implemented secure role-based access with Supabase Auth, row-level security and MFA.",
      "Built responsive product interfaces with Next.js, React, TypeScript, Tailwind CSS and shadcn/ui.",
      "Used PostgreSQL and Vercel to support reliable data workflows and deployment.",
    ],
  },
  {
    slug: "nucleus",
    title: "Nucleus",
    type: "Multi-Tenant Mortgage SaaS / LOS & CRM",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    caseStudy: [
      "Developed a multi-tenant mortgage SaaS platform covering loan origination, CRM and borrower portal workflows.",
      "Created staff-facing workflows with tenant-isolated data and role-based permissions.",
      "Built with Next.js, React, TypeScript, Supabase, PostgreSQL and Tailwind CSS.",
    ],
  },
  {
    title: "Pluto Pakistan",
    type: "E-commerce Platform - Part-time Full Stack Developer",
    technologies: ["Vue.js", "Nuxt.js", "Laravel", "PHP"],
    url: "https://plutopakistan.com/",
    caseStudy: [
      "Part-time full stack development for a production e-commerce platform.",
      "Developing frontend features with Vue.js and Nuxt.js.",
      "Supporting Laravel backend functionality and integrations.",
    ],
  },
  {
    slug: "lead-snap",
    title: "Lead Snap",
    type: "Local SEO, CRM & Sales SaaS Platform",
    technologies: [
      "Vue 3",
      "Pinia",
      "Tailwind CSS",
      "Laravel",
      "MySQL",
      "REST APIs",
    ],
    url: "https://leadsnap.com/",
    caseStudy: [
      "Developed and maintained CRM modules for lead capture, contact management and automation workflows.",
      "Built Google Business Profile tools, including heatmaps, geo-grid ranking analysis, automated posting and AI-assisted review replies.",
      "Implemented call-tracking workflows, including recording, tagging and reporting.",
      "Improved dashboards and reporting with Vue, Pinia, Tailwind CSS, Laravel, MySQL and API-driven architecture.",
    ],
  },
  {
    slug: "data-feed-optimizer",
    title: "Data Feed Optimizer",
    type: "Data Processing & Web Scraping Platform",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Queues",
      "Scheduler",
      "REST APIs",
    ],
    caseStudy: [
      "Created scheduled Laravel workflows to collect, normalize and validate high-volume product data.",
      "Used MySQL, queues, schedulers and REST APIs to support scalable processing pipelines.",
    ],
  },
  {
    title: "Breaker19",
    type: "Carrier & Shipment Portal",
    technologies: [
      "Vue.js",
      "Vuetify",
      "Laravel",
      "PostgreSQL",
      "AWS",
      "DynamoDB",
    ],
    url: "https://www.breaker19.app/",
    caseStudy: [
      "Built a carrier portal for handling shipments created through the companion mobile applications.",
      "Implemented carrier and driver assignment workflows with Turvo API integration for shipment coordination.",
      "Converted Figma designs into component-based Vue.js and Vuetify interfaces, integrated with Laravel REST APIs.",
      "Contributed Laravel backend work using SOLID OOP patterns, DTOs, custom validation, PostgreSQL, DynamoDB, S3, mailing, chat and monitoring integrations.",
    ],
  },
  {
    title: "961Freelancer",
    type: "Freelancing Marketplace",
    technologies: ["Laravel", "PHP", "PostgreSQL", "Bootstrap", "Paymob"],
    caseStudy: [
      "Built a freelancing marketplace that connects buyers with freelancers through job listings and proposals.",
      "Implemented collaboration workflows for portfolios, direct communication, contracts, payments and reviews.",
      "Developed with Laravel, PHP, PostgreSQL, Bootstrap and Paymob payments.",
    ],
  },
  {
    title: "UrbanSky Dashboard",
    type: "Dashboard & REST API Integration",
    technologies: ["Vue 3", "Bootstrap", "Laravel", "REST APIs"],
    caseStudy: [
      "Led frontend delivery for a SaaS web dashboard.",
      "Converted the full Figma design into reusable Vue 3 and Bootstrap components.",
      "Integrated Laravel REST APIs to connect the dashboard interface to application workflows.",
    ],
  },
  {
    title: "BidOut",
    type: "Procurement Platform",
    technologies: [
      "Vue.js",
      "Nuxt.js",
      "Vuetify",
      "Vuex",
      "Node.js",
      "State Management",
    ],
    url: "https://bidout.app/",
    caseStudy: [
      "Delivered frontend work for an energy-industry procurement SaaS that connects service providers and buyers.",
      "Converted Figma designs into component-based Vue.js and Vuetify interfaces.",
      "Integrated Node.js REST APIs and used Vuex for predictable client-side state management.",
      "Supported workflows designed to streamline bidding, engineering, supply chain and procurement processes.",
    ],
  },
  {
    title: "Engezli",
    type: "Multilingual Marketplace",
    technologies: [
      "Laravel",
      "Messaging",
      "Payment Workflows",
      "Ratings",
    ],
    caseStudy: [
      "Developed multilingual marketplace functionality for communication, payment and rating workflows.",
      "Focused on the core platform features required for a trusted buyer and seller experience.",
    ],
  },
  {
    title: "Real-Time Chat Application",
    type: "Chat, Presence, Audio & Video Application",
    technologies: ["React", "Node.js", "Socket.IO", "Jitsi Meet"],
    caseStudy: [
      "Created a real-time communication application with chat, presence indicators and group calling.",
      "Used React, Node.js, Socket.IO and Jitsi Meet for real-time messaging and audio/video capabilities.",
    ],
  },
  {
    title: "EnergyTubs",
    type: "Customizable Bathtub E-commerce Platform",
    technologies: ["React", "Node.js", "MongoDB", "Bootstrap"],
    url: "https://energytubs.com/",
    caseStudy: [
      "Built an e-commerce experience for customizable bathtubs, allowing customers to select product features and create a unique configuration.",
      "Created a product-management dashboard for maintaining items available for sale.",
      "Developed with React, Node.js, MongoDB and Bootstrap.",
    ],
  },
  {
    title: "Virtual Talent",
    type: "Talent Recruitment Landing Platform",
    technologies: ["React", "Node.js", "MongoDB", "Bootstrap"],
    url: "https://virtual-talent.co/",
    caseStudy: [
      "Developed a landing platform for a cross-border talent and recruitment business.",
      "Presented the service offering in a responsive React, Node.js, MongoDB and Bootstrap implementation.",
    ],
  },
  {
    title: "Totally TableTop",
    type: "Convention Management Platform",
    technologies: ["React", "Laravel", "MySQL", "Tailwind CSS"],
    url: "https://totallytabletop.com/",
    caseStudy: [
      "Built a convention management platform for public and private gaming events.",
      "Implemented stall reservations, gaming-table creation and participation requests, and game buying and selling workflows.",
      "Added accommodation sharing, attendance tracking, in-app chat, suspicious-activity reporting and admin monitoring.",
      "Supported activity visibility controls and user feeds using React, Laravel, MySQL and Tailwind CSS.",
    ],
  },
  {
    title: "exIQtive",
    type: "SaaS Account Management Platform",
    technologies: ["Storybook", "Component Library", "SaaS"],
    url: "https://exiqtive.com/",
    caseStudy: [
      "Developed and documented reusable block-level UI components for a SaaS account-management platform.",
      "Used Storybook to strengthen consistency, reuse and maintainability across the frontend.",
    ],
  },
  {
    title: "Gaming Dashboard UI",
    type: "Gaming Analytics Dashboard",
    technologies: ["Vue 3", "Custom CSS", "Vercel"],
    url: "https://gaming-dashboard-khaki.vercel.app/",
    caseStudy: [
      "Designed and implemented a gaming dashboard interface for player statistics, payments, bonuses and operational controls.",
      "Built responsive navigation, filters, tables, data cards and dashboard modules for desktop and tablet use.",
      "Implemented with Vue 3, custom CSS and Vercel deployment.",
    ],
  },
  {
    title: "Phase",
    type: "Music Marketplace & SaaS Platform",
    technologies: ["Vue.js", "Vuex", "Laravel", "MySQL", "Socket.IO", "AWS"],
    url: "http://ec2-3-83-44-213.compute-1.amazonaws.com/",
    caseStudy: [
      "Built a music marketplace and SaaS platform where users can upload, buy and sell albums.",
      "Implemented sharing for posts, images and music, plus real-time community chat with Socket.IO.",
      "Used Vue.js and Vuex for the frontend, Laravel and MySQL for the backend, and AWS S3 and EC2 for infrastructure.",
    ],
  },
  {
    title: "On-Fire",
    type: "Event Booking Progressive Web App",
    technologies: ["Vue.js", "Pinia", "PWA"],
    url: "https://onfire-webapp.netlify.app/",
    caseStudy: [
      "Built an event-booking PWA for discovering, booking and managing tickets across different locations.",
      "Converted Figma designs into a responsive Vue.js interface with Pinia state management.",
      "Implemented event browsing, location filtering, ticket ordering and multi-spot selection.",
    ],
  },
  {
    title: "Bizinix",
    type: "Business Consulting Website",
    technologies: ["Vue 3", "Pinia", "TypeScript", "Tailwind CSS"],
    url: "https://bizinix.sk/",
    caseStudy: [
      "Created a consulting website presenting IT solutions, financial consulting, marketing strategy and business-process optimization services.",
      "Designed a polished, user-friendly experience to communicate the company value proposition, case studies and client outcomes.",
      "Built with Vue 3, Pinia, TypeScript and Tailwind CSS.",
    ],
  },
  {
    title: "Wizio Dashboard",
    type: "Web Dashboard",
    technologies: ["Dashboard", "Web Application"],
    url: "https://dashboard.wizio.co.uk/",
    caseStudy: [
      "Developed a dashboard-oriented web application experience for operational workflows.",
    ],
  },
  {
    title: "IQ TestOnline",
    type: "Online IQ Assessment Platform",
    technologies: ["Vue.js", "Pinia", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    caseStudy: [
      "Built an online cognitive assessment platform covering problem-solving, logical reasoning, numerical skills and verbal comprehension.",
      "Implemented interactive tests with instant performance feedback and detailed result breakdowns.",
      "Added user profiles, test history and performance analytics for progress tracking.",
      "Developed the platform with Vue.js, Pinia, Tailwind CSS, Node.js, Express.js and MongoDB.",
    ],
  },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(9);
  const filters = ["All", "SaaS", "Marketplaces", "Dashboards", "E-commerce", "Integrations"];
  const featuredProjects = projects.slice(0, 2);
  const getCategories = (project) => {
    const searchable = `${project.title} ${project.type} ${project.technologies.join(" ")}`.toLowerCase();
    const categories = [];
    if (searchable.includes("saas")) categories.push("SaaS");
    if (searchable.includes("marketplace")) categories.push("Marketplaces");
    if (searchable.includes("dashboard")) categories.push("Dashboards");
    if (searchable.includes("e-commerce") || searchable.includes("ecommerce")) categories.push("E-commerce");
    if (searchable.includes("api") || searchable.includes("integration") || searchable.includes("socket")) categories.push("Integrations");
    return categories;
  };
  const projectsForGrid = useMemo(() => {
    const source = activeFilter === "All" ? projects.slice(2) : projects;
    return source.filter((project) => activeFilter === "All" || getCategories(project).includes(activeFilter));
  }, [activeFilter]);
  const visibleProjects = projectsForGrid.slice(0, visibleCount);

  function changeFilter(filter) {
    setActiveFilter(filter);
    setVisibleCount(9);
  }

  return (
    <main className="projects-list-shell">
      <header className="projects-list-nav">
        <Link href="/" className="wordmark">
          <span>ZM</span>
          <b>Zeeshan Masood</b>
        </Link>
        <div className="projects-nav-actions"><ThemeToggle /><Link href="/#projects" className="projects-list-back"><ArrowLeft size={16} /> Back to portfolio</Link></div>
      </header>
      <section className="projects-list-hero">
        <p className="eyebrow">Selected work</p>
        <h1>Production work, <em>built with operational depth.</em></h1>
        <p>
          Browse SaaS products, marketplaces, dashboards, integrations, and
          business applications built across the full stack.
        </p>
      </section>
      <section className="projects-featured" aria-labelledby="featured-projects">
        <div className="projects-section-heading"><p className="eyebrow">Featured case studies</p><h2 id="featured-projects">Complex products, <em>owned end to end.</em></h2></div>
        <div className="featured-project-grid">
          {featuredProjects.map(({ slug, title, type, technologies, url, caseStudy }, index) => <article className={`featured-project-card featured-${index + 1}`} key={title}>
            <div className="featured-project-visual" aria-hidden="true"><span>{index === 0 ? "Investor platform" : "Loan workspace"}</span><b>{index === 0 ? "Public site · Portal · Admin" : "Tenant · Branch · Team"}</b><div><i /><i /><i /></div></div>
            <div className="featured-project-copy"><p className="projects-list-type">{type}</p><h3>{title}</h3><p>{caseStudy[0]}</p><div className="projects-list-tags">{technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><div className="projects-list-links"><Link href={`/projects/${slug}`} className="case-study-link">View case study <ArrowRight size={15} /></Link>{url && <a href={url} target="_blank" rel="noreferrer" className="project-visit-link">Visit project <ExternalLink size={15} /></a>}</div></div>
          </article>)}
        </div>
      </section>
      <section className="projects-browser" aria-labelledby="all-projects">
        <div className="projects-browser-heading"><div><p className="eyebrow">Project browser</p><h2 id="all-projects">Explore the complete collection.</h2></div><span>{projectsForGrid.length} projects</span></div>
        <div className="projects-filter-row" role="toolbar" aria-label="Filter projects by category">
          {filters.map((filter) => <button type="button" key={filter} onClick={() => changeFilter(filter)} className={activeFilter === filter ? "is-active" : ""} aria-pressed={activeFilter === filter}>{filter}</button>)}
        </div>
        <div className="projects-list-grid" aria-live="polite">
        {visibleProjects.map(({ slug, title, type, technologies, url, caseStudy }, index) => {
          const caseStudyPoints = Array.isArray(caseStudy)
            ? caseStudy
            : [caseStudy];

          return (
            <article
              key={title}
              className={`projects-list-card ${slug ? "has-case-study" : ""}`}
            >
               <div className="projects-list-card-top"><span>{String(index + 1).padStart(2, "0")}</span>{slug && <b>Case study</b>}</div>
               <div className={`projects-card-visual visual-${(index % 6) + 1}`} aria-hidden="true"><i /><i /><i /><span>{title}</span></div>
              <p className="projects-list-type">{type}</p>
              <h2>{title}</h2>
               <p className="projects-card-summary">{caseStudyPoints[0]}</p>
              <div className="projects-list-tags">
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <details className="projects-list-details">
                <summary>
                  <FileText size={16} />
                  Case study
                  <ArrowRight size={15} />
                </summary>
                <ul>
                  {caseStudyPoints.map((point) => (
                    <li key={point}>
                      <i />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </details>
              <div className="projects-list-links">
                {slug && (
                  <Link
                    href={`/projects/${slug}`}
                    className="case-study-link"
                  >
                    Read case study <ArrowRight size={15} />
                  </Link>
                )}
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-visit-link"
                  >
                    Visit project <ExternalLink size={15} />
                  </a>
                ) : !slug ? (
                  <a
                    href="mailto:zeeshanmsd93@gmail.com"
                    className="project-visit-link"
                  >
                    Ask about this project <ArrowRight size={15} />
                  </a>
                ) : null}
              </div>
            </article>
          );
        })}
        </div>
        {visibleCount < projectsForGrid.length && <div className="projects-load-more"><button type="button" onClick={() => setVisibleCount((count) => count + 6)}>Load more projects <ArrowDownRight size={16} /></button></div>}
      </section>
    </main>
  );
}
