import MdiGithub from "@/components/GithubIcon";
import { RiLinkedinBoxFill } from "@/components/LinkedinIcon";
import TailwindPortfolio from "@/components/TailwindPortfolio";

const projects = [
  [
    "TerraBlocks",
    "Real Estate Investment Platform",
    "Full-stack platform for real estate investments with investor onboarding, project management, documents and admin panels.",
    ["Next.js", "Supabase", "TypeScript", "Tailwind"],
    "estate",
  ],
  [
    "Lead Snap",
    "Lead Management Dashboard",
    "SaaS dashboard for managing leads, analytics, real-time updates and seamless team collaboration.",
    ["Vue 3", "Pinia", "Laravel", "Tailwind"],
    "dashboard",
  ],
  [
    "Real-time Chat App",
    "Chat, Audio & Video Calling",
    "One-to-one and group chat, real-time presence, audio and video calling using modern web technologies.",
    ["React", "Node.js", "Socket.IO", "Jitsi"],
    "chat",
  ],
  [
    "961Freelancer",
    "Freelancing Marketplace",
    "A marketplace with jobs, proposals, contracts, milestones, payments, messaging and reviews.",
    ["Laravel", "Bootstrap", "Paymob", "PostgreSQL"],
    "market",
  ],
];
const groups = [
  [
    "Frontend",
    [
      "React",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "TypeScript",
      "Tailwind",
      "Bootstrap",
    ],
  ],
  ["Backend", ["Laravel", "PHP", "Node.js", "Express"]],
  ["Database & BaaS", ["MySQL", "PostgreSQL", "Supabase", "Redis"]],
  ["Tools & DevOps", ["Git", "Docker", "AWS", "Vercel", "Linux"]],
];
function Arrow() {
  return <span aria-hidden="true">→</span>;
}
function Preview({ type }) {
  return (
    <div className={`preview ${type}`}>
      <div className="browser">
        <i />
        <i />
        <i />
        <b />
      </div>
      {type === "estate" && (
        <>
          <div className="estate-copy">
            <small>REAL ESTATE INVESTMENTS</small>
            <strong>
              Invest in your
              <br />
              future.
            </strong>
            <button>Explore properties</button>
          </div>
          <div className="estate-buildings">
            <i />
            <i />
            <i />
          </div>
        </>
      )}
      {type === "dashboard" && (
        <>
          <aside>
            <b>LS</b>
            <i />
            <i />
            <i />
            <i />
          </aside>
          <div className="dash-main">
            <b>Good morning</b>
            <div>
              <i />
              <i />
              <i />
            </div>
            <p />
            <p />
            <p />
          </div>
        </>
      )}
      {type === "chat" && (
        <>
          <aside>
            <b>◉</b>
            <i />
            <i />
            <i />
            <i />
          </aside>
          <div className="messages">
            <b>Team discussion</b>
            <p />
            <p />
            <p />
            <p />
          </div>
          <div className="members">
            <i />
            <i />
            <i />
          </div>
        </>
      )}
      {type === "market" && (
        <>
          <div className="market-nav">
            <b>961Freelancer</b>
            <span />
            <span />
            <button>Post a project</button>
          </div>
          <div className="market-copy">
            <strong>
              Connect with
              <br />
              great talent
            </strong>
            <p />
            <p />
            <button>Find freelancers</button>
          </div>
        </>
      )}
    </div>
  );
}
function LegacyHome() {
  return (
    <main>
      <nav>
        <a className="brand" href="#top">
          <b>ZM</b>
          <span>Zeeshan Masood</span>
        </a>
        <div className="nav-links">
          <a href="#top">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="hire" href="mailto:zeeshanmsd93@gmail.com">
          Hire Me
        </a>
      </nav>
      <section id="top" className="hero">
        <div className="hero-text">
          <p className="status">
            <i /> Senior Full Stack Developer
          </p>
          <h1>
            I build scalable
            <br />
            <em>web applications</em>
            <br />
            that deliver results.
          </h1>
          <p>
            7+ years of experience building SaaS platforms, dashboards and
            marketplaces using Laravel, React, Next.js, Vue.js and modern
            technologies. Passionate about clean code, performance and
            exceptional user experiences.
          </p>
          <div className="actions">
            <a className="primary" href="#projects">
              View My Work <Arrow />
            </a>
            <a className="secondary" href="mailto:zeeshanmsd93@gmail.com">
              Download Resume ↓
            </a>
          </div>
          <div className="quick">
            <span>⌖ &nbsp; Rawalpindi, Pakistan</span>
            <a href="mailto:zeeshanmsd93@gmail.com">
              ✉ &nbsp; zeeshanmsd93@gmail.com
            </a>
            <a href="tel:+923369031810">◌ &nbsp; +92 336 9031810</a>
          </div>
        </div>
        <div className="portrait">
          <div className="orbit one" />
          <div className="orbit two" />
          <div className="portrait-dots" />
          <div className="avatar">
            <span>ZM</span>
          </div>
          <div className="social-card">
            <a
              href="https://github.com/zee78/"
              target="_blank"
              rel="noreferrer"
            >
              <MdiGithub />
              <small>GitHub</small>
            </a>
            <a
              href="https://www.linkedin.com/in/zeeshan-masood-b80b32b2/"
              target="_blank"
              rel="noreferrer"
            >
              <RiLinkedinBoxFill />
              <small>LinkedIn</small>
            </a>
            <a href="mailto:zeeshanmsd93@gmail.com">
              <b>✉</b>
              <small>Email</small>
            </a>
            <a href="tel:+923369031810">
              <b>◉</b>
              <small>WhatsApp</small>
            </a>
          </div>
        </div>
      </section>
      <section className="stats">
        <div>
          <i>▣</i>
          <b>7+</b>
          <span>Years Experience</span>
        </div>
        <div>
          <i>&lt;/&gt;</i>
          <b>20+</b>
          <span>Projects Completed</span>
        </div>
        <div>
          <i>↗</i>
          <b>SaaS</b>
          <span>Platforms Built</span>
        </div>
        <div>
          <i>♙</i>
          <b>Happy Clients</b>
          <span>Worldwide</span>
        </div>
      </section>
      <section id="projects" className="panel projects">
        <header>
          <div>
            <p>Featured Work</p>
            <h2>Projects I&apos;m Proud Of</h2>
          </div>
          <a href="#contact">
            View All Projects <Arrow />
          </a>
        </header>
        <div className="filters">
          <b>All</b>
          <span>Laravel</span>
          <span>Next.js</span>
          <span>Vue.js</span>
          <span>React</span>
          <span>SaaS</span>
        </div>
        <div className="project-grid">
          {projects.map(([title, type, copy, tags, visual]) => (
            <article key={title}>
              <Preview type={visual} />
              <div className="card-body">
                <h3>{title}</h3>
                <p className="type">{type}</p>
                <p className="copy">{copy}</p>
                <div className="tags">
                  {tags.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
                <footer>
                  <a href="#contact">Live Demo ↗</a>
                  <a href="#contact">
                    Case Study <Arrow />
                  </a>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="skills" className="panel skills">
        <header>
          <div>
            <p>Technologies &amp; Tools</p>
            <h2>Technologies I Work With</h2>
          </div>
          <a href="https://github.com/zee78/" target="_blank" rel="noreferrer">
            Explore on GitHub <Arrow />
          </a>
        </header>
        <div className="skill-grid">
          {groups.map(([name, items]) => (
            <div key={name}>
              <h3>{name}</h3>
              <div>
                {items.map((item) => (
                  <span key={item}>
                    <i>{item[0]}</i>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="about-exp">
        <article id="about" className="panel about">
          <p>About Me</p>
          <h2>
            Building solutions
            <br />
            with passion and precision.
          </h2>
          <span>
            I&apos;m a Full Stack Developer who enjoys turning complex problems
            into simple, reliable and scalable solutions. I work across the
            entire stack—from database design and backend logic to beautiful
            frontend interfaces and cloud deployments.
          </span>
          <ul>
            <li>Clean, maintainable and scalable code</li>
            <li>Performance, security and best practices</li>
            <li>Agile collaboration and clear communication</li>
            <li>Always learning and exploring new technologies</li>
          </ul>
          <a className="secondary" href="mailto:zeeshanmsd93@gmail.com">
            More About Me <Arrow />
          </a>
        </article>
        <article id="experience" className="panel experience">
          <p>Experience</p>
          <h2>My Professional Journey</h2>
          <div className="timeline">
            <div>
              <time>Jan 2026 — Present</time>
              <section>
                <h3>Full Stack Developer (Freelance / Consultant)</h3>
                <span>
                  Building modern web applications and SaaS platforms using
                  Next.js, Supabase, Laravel, Node.js and cloud technologies.
                </span>
              </section>
            </div>
            <div>
              <time>Nov 2018 — Dec 2025</time>
              <section>
                <h3>Senior Web Developer</h3>
                <b>Peek International</b>
                <span>
                  Led development of multiple SaaS platforms, dashboards and
                  marketplaces using Laravel, Vue.js, React, Node.js and modern
                  technologies.
                </span>
                <ul>
                  <li>
                    Designed & developed REST APIs and complex business logic
                  </li>
                  <li>
                    Integrated payments, third-party services and cloud
                    solutions
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </article>
      </section>
      <section id="contact" className="contact">
        <i>✈</i>
        <div>
          <h2>Let&apos;s build something amazing together</h2>
          <p>
            I&apos;m currently available for freelance / full-time
            opportunities.
          </p>
        </div>
        <a className="primary" href="mailto:zeeshanmsd93@gmail.com">
          Get In Touch <Arrow />
        </a>
      </section>
      <footer className="site-footer">
        <a className="brand" href="#top">
          <b>ZM</b>
        </a>
        <p>© 2026 Zeeshan Masood. All rights reserved.</p>
        <div className="footer-links">
          <a href="#top">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-social">
          <a href="https://github.com/zee78/" target="_blank" rel="noreferrer">
            <MdiGithub />
          </a>
          <a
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

export default TailwindPortfolio;
