export const caseStudies = [
  {
    slug: "terrablocks",
    title: "TerraBlocks",
    eyebrow: "Real estate investment platform",
    status: "Live in production",
    summary:
      "A production platform that brings a public website, investor portal, and administrative workflows into one application.",
    description:
      "TerraBlocks supports investor-facing and internal operational workflows through responsive interfaces, role-aware access, document management, and project administration.",
    role:
      "Senior Full Stack Engineer responsible for application and database architecture, frontend and backend development, authentication workflows, deployment, and production support.",
    responsibilities: [
      "Built reusable responsive interfaces with Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui.",
      "Implemented Supabase Auth flows for registration, verification, recovery, approval-based access, and MFA/TOTP.",
      "Designed PostgreSQL schemas and Row Level Security policies for investor, administrative, project, and platform data.",
      "Managed GitHub and Vercel deployment workflows, configuration, and production troubleshooting.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "shadcn/ui", "Vercel"],
    problem: [
      "Connect public, investor, and administrative experiences without fragmenting the application architecture.",
      "Protect investor and administrative data with structured authentication, role-based access, and database-level controls.",
      "Support onboarding, project, document, team, and configuration workflows in a maintainable product foundation.",
    ],
    architecture: [
      ["Experience", "Next.js App Router, React, TypeScript, Tailwind CSS, and shadcn/ui component patterns."],
      ["Identity", "Supabase Auth flows for registration, verification, password recovery, approval-based access, and MFA/TOTP."],
      ["Data", "PostgreSQL schemas and Row Level Security policies for investor, administrative, project, and platform data."],
      ["Delivery", "GitHub and Vercel deployment workflows, environment configuration, domains, and production troubleshooting."],
    ],
    features: ["Investor onboarding and dashboards", "Role-based administration", "Project and document management", "Lead, contact, and team administration", "Account recovery and MFA/TOTP", "Platform configuration workflows"],
    challenges: [
      "Designed data access boundaries with PostgreSQL Row Level Security alongside role-based administrative workflows.",
      "Implemented a complete account lifecycle, including verification, approval-based access, recovery, and multi-factor authentication.",
      "Kept public and authenticated experiences cohesive through reusable responsive components and a unified application architecture.",
    ],
    results: ["Fully developed and deployed production platform.", "Production deployment and support managed through GitHub and Vercel."],
    externalUrl: "https://www.terrablocks.us/",
    visual: "terrablocks",
  },
  {
    slug: "nucleus",
    title: "Nucleus",
    eyebrow: "Multi-tenant mortgage SaaS / LOS & CRM",
    status: "In progress",
    summary:
      "A multi-tenant mortgage SaaS platform combining loan origination, CRM, borrower portal, and internal staff workflows.",
    description:
      "Nucleus is being developed around a tenant, branch, team, and user hierarchy with tenant-isolated access and structured mortgage application workflows.",
    role:
      "Senior Full Stack Engineer contributing application architecture, database design, authentication and authorization, reusable frontend workflows, and production-ready engineering practices.",
    responsibilities: [
      "Designed application architecture around tenant, branch, team, and user hierarchy.",
      "Built reusable borrower and staff-facing interfaces for structured application workflows.",
      "Implemented workflows for loan processing, documents, stages, assignments, tasks, notes, conditions, and history.",
      "Contributed mortgage calculations, prequalification, fee management, lead/contact management, and document tracking.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    problem: [
      "Model tenant, branch, team, and user relationships while maintaining tenant-isolated access to operational data.",
      "Provide coherent borrower and staff workflows for applications, loan processing, documents, tasks, and conditions.",
      "Make mortgage-specific functionality available within a reusable and structured product interface.",
    ],
    architecture: [
      ["Product UI", "Next.js, React, TypeScript, and Tailwind CSS for reusable borrower and staff-facing interfaces."],
      ["Tenancy", "Tenant, branch, team, and user hierarchy with tenant-isolated data access and role-based permissions."],
      ["Workflows", "Structured application flows for loan stages, assignments, notes, documents, tasks, conditions, and history."],
      ["Data", "Supabase and PostgreSQL supporting application data, authentication/authorization, and scalable database design."],
    ],
    features: ["Borrower save, resume, and submit flows", "Loan stages, assignments, tasks, notes, and conditions", "Mortgage calculations and prequalification", "Fee, document, and activity tracking", "Lead and contact management", "Borrower and staff portals"],
    challenges: [
      "Designed tenant-isolated data access around a hierarchy that includes tenants, branches, teams, and users.",
      "Structured a wide set of operational mortgage workflows so they remain understandable to both borrower and internal users.",
      "Built reusable responsive interfaces around a growing product workflow rather than isolated screens.",
    ],
    results: ["Project remains under active development.", "Architecture and workflows are being built for production-ready SaaS delivery."],
    visual: "nucleus",
  },
  {
    slug: "lead-snap",
    title: "Lead Snap",
    eyebrow: "Lead management SaaS dashboard",
    status: "Production platform",
    summary:
      "A SaaS dashboard for lead capture, contact management, automation, reporting, and related operational workflows.",
    description:
      "The work connected a complete Figma implementation with reusable Vue 3 components, centralized Pinia state, and Laravel REST API integration.",
    role:
      "Full stack contributor responsible for reusable Vue 3 UI implementation, Laravel API integration, centralized state management, feature development, and frontend/integration issue resolution.",
    responsibilities: [
      "Converted complete Figma designs into reusable Vue 3 components.",
      "Integrated Laravel REST APIs across dashboard workflows.",
      "Implemented centralized client-side state management with Pinia.",
      "Developed product features from UI implementation through API integration and resolved integration issues.",
    ],
    technologies: ["Vue 3", "Pinia", "Tailwind CSS", "Laravel", "MySQL", "REST APIs"],
    problem: [
      "Translate complete product designs into a reusable component system without losing dashboard clarity.",
      "Connect interface workflows to Laravel REST APIs and maintain predictable client-side state.",
      "Support CRM-related feature development across lead, contact, automation, and reporting workflows.",
    ],
    architecture: [
      ["Frontend", "Vue 3 component-based interface implementation from Figma designs."],
      ["State", "Pinia for centralized client-side state management."],
      ["Application API", "Laravel REST APIs for dashboard workflows and feature integration."],
      ["Data", "MySQL-backed SaaS application workflows and reporting."],
    ],
    features: ["Lead capture and contact-management modules", "Automation workflows", "Google Business Profile tools", "Heatmaps and geo-grid ranking analysis", "Automated posting and review reply workflows", "Call tracking, recording, tagging, and reporting"],
    challenges: [
      "Converted detailed Figma designs into reusable Vue 3 components rather than one-off page implementations.",
      "Managed API-connected product state through Pinia while delivering new features and resolving integration issues.",
      "Worked across dashboard and reporting experiences that bring multiple SaaS workflows together.",
    ],
    results: ["Delivered feature work from UI implementation through API integration.", "Supported a production SaaS dashboard with reusable frontend patterns."],
    externalUrl: "https://leadsnap.com/",
    visual: "lead-snap",
  },
  {
    slug: "data-feed-optimizer",
    title: "Data Feed Optimizer",
    eyebrow: "Data processing & web scraping platform",
    status: "Production deployment",
    summary:
      "A Laravel-based platform for collecting, normalizing, validating, and storing high-volume product data from external sources.",
    description:
      "The platform uses scheduled collection and queue-based processing with error handling and retries to support reliable data synchronization.",
    role:
      "Full stack engineer responsible for Laravel scraping and processing workflows, queue and scheduler implementation, data normalization, and DigitalOcean production deployment.",
    responsibilities: [
      "Built Laravel workflows to collect, normalize, validate, and store external product data.",
      "Implemented scheduled and queue-based synchronization jobs.",
      "Added error handling and retry logic for reliable processing workflows.",
      "Managed production deployment on DigitalOcean.",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "Queues", "Scheduler", "REST APIs", "DigitalOcean"],
    problem: [
      "Collect and process large volumes of product data from multiple external sources on a dependable schedule.",
      "Normalize, validate, and persist data for downstream processing and reporting.",
      "Handle failures and retries without relying on a single synchronous processing path.",
    ],
    architecture: [
      ["Collection", "Laravel workflows collect data from external sources through scheduled jobs."],
      ["Processing", "Queue-based jobs normalize, validate, and store data without coupling each stage to a browser request."],
      ["Reliability", "Error handling and retry logic support reliable synchronization workflows."],
      ["Delivery", "DigitalOcean production deployment for the application and its processing workflows."],
    ],
    features: ["Scheduled data collection", "Queue-based synchronization", "Normalization and validation", "Retry and error-handling workflows", "MySQL data storage", "Production deployment"],
    challenges: [
      "Separated scheduled collection from processing work through queues to support high-volume synchronization.",
      "Applied normalization and validation before storage so source data could be handled consistently.",
      "Built retry and error-handling workflows for external-source reliability concerns.",
    ],
    results: ["Production deployment managed on DigitalOcean.", "Created a scalable processing pipeline using schedules, queues, and retry handling."],
    visual: "data-feed",
  },
];

export const caseStudyBySlug = Object.fromEntries(
  caseStudies.map((caseStudy) => [caseStudy.slug, caseStudy]),
);
