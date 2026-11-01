import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { caseStudies, caseStudyBySlug } from "@/data/case-studies";
import ThemeToggle from "@/components/ThemeToggle";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }) {
  const project = caseStudyBySlug[params.slug];
  if (!project) return {};

  const title = `${project.title} Case Study | Zeeshan Masood`;
  return {
    title: { absolute: title },
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.summary,
      type: "article",
      url: `/projects/${project.slug}`,
    },
    twitter: {
      card: "summary",
      title,
      description: project.summary,
    },
  };
}

function ProjectDiagram({ project }) {
  const labels = project.architecture.map(([label]) => label);
  return (
    <div className={`case-diagram diagram-${project.visual}`} aria-label={`${project.title} architecture illustration`}>
      <div className="diagram-topbar"><span /><span /><span /><b>{project.title.toLowerCase()}/architecture</b></div>
      <div className="diagram-body">
        <div className="diagram-node diagram-entry">{labels[0]}</div>
        <div className="diagram-connector" />
        <div className="diagram-node diagram-core">{labels[1]}</div>
        <div className="diagram-branches"><div className="diagram-node">{labels[2]}</div><div className="diagram-node">{labels[3]}</div></div>
      </div>
      <div className="diagram-caption">Illustrative architecture view based on implemented platform responsibilities.</div>
    </div>
  );
}

function DetailList({ title, items }) {
  return <section className="case-detail"><p className="case-kicker">{title}</p><ul>{items.map((item) => <li key={item}><span />{item}</li>)}</ul></section>;
}

export default function CaseStudyPage({ params }) {
  const project = caseStudyBySlug[params.slug];
  if (!project) notFound();
  const index = caseStudies.findIndex(({ slug }) => slug === project.slug);
  const previous = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <main className={`case-shell case-${project.visual}`}>
      <header className="case-nav">
        <Link href="/" className="wordmark" aria-label="Zeeshan Masood home"><span>ZM</span><b>Zeeshan Masood</b></Link>
        <div className="case-nav-actions"><ThemeToggle /><Link href="/projects" className="case-back"><ArrowLeft size={15} /> All projects</Link></div>
      </header>

      <section className="case-hero case-reveal">
        <div className="case-hero-copy">
          <p className="eyebrow">Case study <span className={project.status === "In progress" ? "case-status-progress" : "case-status"}>{project.status}</span></p>
          <p className="case-type">{project.eyebrow}</p>
          <h1>{project.title}</h1>
          <p className="case-summary">{project.summary}</p>
          <div className="case-hero-facts"><span>My role <b>Senior Full Stack Engineer</b></span><div>{project.technologies.slice(0, 5).map((technology) => <i key={technology}>{technology}</i>)}</div></div>
          <div className="case-actions">
            <a className="button button-primary" href="#overview">Explore the work <ArrowRight size={16} /></a>
            {project.externalUrl && <a className="case-external" href={project.externalUrl} target="_blank" rel="noreferrer">Visit project <ExternalLink size={14} /></a>}
          </div>
        </div>
        <ProjectDiagram project={project} />
      </section>

      <section id="overview" className="case-overview case-reveal">
        <div><p className="case-kicker">Overview</p><h2>Building the product foundation <em>with engineering depth.</em></h2></div>
        <div className="case-overview-copy"><p>{project.description}</p><div className="case-role"><span>My role</span><b>{project.role}</b></div></div>
      </section>

      <section className="case-content-grid">
        <DetailList title="Product purpose & considerations" items={project.problem} />
        <DetailList title="Engineering challenges & approach" items={project.challenges} />
      </section>

      <section className="case-responsibilities case-reveal"><div><p className="case-kicker">My responsibilities</p><h2>Delivery across the <em>product lifecycle.</em></h2></div><ol>{project.responsibilities.map((responsibility, itemIndex) => <li key={responsibility}><span>0{itemIndex + 1}</span><p>{responsibility}</p></li>)}</ol></section>

      <section className="case-architecture case-reveal">
        <div className="case-architecture-heading"><p className="case-kicker">Technical architecture</p><h2>Decisions shaped around <em>operational workflows.</em></h2></div>
        <div className="architecture-list">{project.architecture.map(([label, detail], itemIndex) => <article key={label}><span>0{itemIndex + 1}</span><div><h3>{label}</h3><p>{detail}</p></div></article>)}</div>
      </section>

      <section className="case-features case-reveal"><div><p className="case-kicker">Key capabilities</p><h2>What the platform <em>supports.</em></h2></div><ul>{project.features.map((feature) => <li key={feature}><span>+</span>{feature}</li>)}</ul></section>

      <section className="case-results case-reveal"><p className="case-kicker">Current outcome</p><div>{project.results.map((result) => <p key={result}>{result}</p>)}</div></section>

      <section className="case-stack case-reveal"><p className="case-kicker">Technology stack</p><div>{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></section>

      <nav className="case-pagination" aria-label="Case study navigation">
        <Link href={`/projects/${previous.slug}`}><span>Previous case study</span><b><ArrowLeft size={15} /> {previous.title}</b></Link>
        <Link href={`/projects/${next.slug}`}><span>Next case study</span><b>{next.title} <ArrowRight size={15} /></b></Link>
      </nav>

      <section className="case-contact"><div><p className="eyebrow">Have a similar product to build?</p><h2>Let&apos;s talk through the architecture.</h2></div><a className="button button-light" href="mailto:zeeshanmsd93@gmail.com">Start a conversation <ArrowRight size={17} /></a></section>
    </main>
  );
}
