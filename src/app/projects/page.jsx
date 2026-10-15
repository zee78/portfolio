import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, FileText } from "lucide-react";

const projects = [
  {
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
  return (
    <main className="mx-auto min-h-screen max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <Link href="/" className="flex items-center gap-3 font-bold">
          <b className="text-2xl tracking-tighter text-blue-600">ZM</b>
          <span>Zeeshan Masood</span>
        </Link>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-bold transition hover:border-blue-500 hover:text-blue-600 dark:border-slate-700"
        >
          <ArrowLeft size={16} /> Back to portfolio
        </Link>
      </header>
      <section className="py-12 sm:py-16">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
          Selected work
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          Production focused products across SaaS, marketplaces, data and
          operations.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
          A selection of platforms and applications built across frontend
          engineering, backend systems, integrations, security and cloud
          deployment.
        </p>
      </section>
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map(({ title, type, technologies, url, caseStudy }) => {
          const caseStudyPoints = Array.isArray(caseStudy)
            ? caseStudy
            : [caseStudy];

          return (
            <article
              key={title}
              className="flex min-h-64 flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-blue-50 font-bold text-blue-600 dark:bg-blue-500/10">
                {title.slice(0, 1)}
              </span>
              <p className="mt-5 text-sm text-blue-600">{type}</p>
              <h2 className="mt-2 text-xl font-bold">{title}</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <details className="group mt-5 rounded-lg bg-slate-50 p-4 text-sm dark:bg-slate-800/70">
                <summary className="flex cursor-pointer list-none items-center gap-2 font-bold text-slate-800 marker:hidden dark:text-slate-100">
                  <FileText size={16} className="text-blue-600" />
                  Case study
                  <ArrowRight
                    size={15}
                    className="ml-auto transition group-open:rotate-90"
                  />
                </summary>
                <ul className="mt-3 space-y-2 leading-6 text-slate-600 dark:text-slate-300">
                  {caseStudyPoints.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </details>
              <div className="mt-auto pt-7">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-500"
                  >
                    Visit project <ExternalLink size={15} />
                  </a>
                ) : (
                  <a
                    href="mailto:zeeshanmsd93@gmail.com"
                    className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-500"
                  >
                    Ask about this project <ArrowRight size={15} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
