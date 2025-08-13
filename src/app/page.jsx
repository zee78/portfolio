"use client";
import React from "react";
import EmailIcon from "@/components/EmailIcon"
import PhoneIcon from "@/components/PhoneIcon"
import MapIcon from "@/components/MapIcon"
import MdiGithub from "@/components/GithubIcon";
import { LineMdTwitterX } from "@/components/XIcon";
import { RiLinkedinBoxFill } from "@/components/LinkedinIcon";

function MainComponent() {
  const [activeSection, setActiveSection] = React.useState("home");
  const [isVisible, setIsVisible] = React.useState({});

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const skills = {
    frontend: [
      "React",
      "Vue.js",
      "Next.js",
      "Nuxt.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Vuetify",
    ],
    backend: ["Laravel", "PHP",  "Node.js", "Express.Js", "RESTful APIs", "Socket.IO"],
    database: ["MySQL", "MongoDB", "PostgreSQL"],
    tools: ["Git", "BitBucket" ,"Jira", "ClickUp", "CI/CD", "AWS", "Cpanel"],
    stateManagement: ["Pinia", "Vuex"],
  };

  const projects = [
    {
      title: "Lead Snap - Lead Management Dashboard",
      tech: ["Vue3", "Pinia", "Tailwind CSS", "Laravel", "PHP"],
      description:
        "Converted complete Figma design into Vue3 component-based structure. Integrated Laravel REST APIs for real-time dashboard functionality with state management.",
      features: [
        "Figma to Vue3 conversion",
        "Real-time dashboard",
        "API integration",
      ],
    },
    {
      title: "UrbanSky Dashboard - SaaS Web App",
      tech: ["Vue3", "Bootstrap", "Laravel", "PHP"],
      description:
        "Converted Figma design into Vue3 components using Bootstrap. Integrated Laravel REST APIs for real-time dashboard functionality.",
      features: ["SaaS platform", "Real-time data", "Bootstrap UI"],
    },
    {
      title: "BidOut - SaaS Procurement Platform",
      tech: [
        "Vue.js",
        "Vuetify",
        "Vuex",
        "Node.js",
        "Tailwind CSS",
        "Laravel",
        "PHP",
      ],
      description:
        "Translated Figma design into Vue.js + Vuetify components with Vuex state management. Integrated Node.js APIs for procurement process automation.",
      features: [
        "Procurement automation",
        "State management",
        "API integration",
      ],
    },
    {
      title: "Breaker19 - Carrier & Shipment Portal",
      tech: ["Vue.js", "Vuetify", "Laravel", "AWS", "PostgreSQL"],
      description:
        "Developed Vue.js + Vuetify frontend and Laravel backend following OOP and SOLID principles. Integrated AWS services, custom mailing templates, and payment rate limiters.",
      features: ["AWS integration", "Payment systems", "OOP architecture"],
    },
    {
      title: "961Freelancer - Freelancing Marketplace",
      tech: ["Laravel", "Bootstrap", "Paymob", "PostgreSQL"],
      description:
        "Built complete freelancing platform with Laravel and Bootstrap. Integrated Paymob for secure payment processing, job posting, messaging, and review system.",
      features: ["Payment integration", "Job marketplace", "Secure backend"],
    },
    {
      title: "Engeeli - Freelancing Marketplace",
      tech: ["Laravel", "Bootstrap", "MySQL", "Socket.IO"],
      description:
        "Developed platform using Laravel and Bootstrap with MySQL database. Implemented real-time communication with Socket.IO, payment gateway, and multilingual support.",
      features: ["Real-time chat", "Multilingual support", "Payment gateway"],
    },
  ];

  const experience = {
    company: "Peek International",
    position: "Senior Web Developer",
    duration: "Nov 2017 – Present",
    responsibilities: [
      "Developed interactive web components using HTML, CSS, JavaScript, and React",
      "Collaborated with senior developers to enhance UI/UX of client-facing platforms",
      "Debugged and resolved front-end issues to improve application performance",
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-emerald-900 to-teal-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              ZM
            </div>
            <div className="hidden md:flex space-x-8">
              {[
                "Home",
                "About",
                "Experience",
                "Skills",
                "Projects",
                "Contact",
              ].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-emerald-400 transition-colors duration-300 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="text-center z-10 px-6">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible.home
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Zeeshan Masood
            </h1>
            <h2 className="text-2xl md:text-3xl mb-4 text-emerald-300">
              Software Engineer | Full Stack Developer
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-4xl mx-auto">
              Full-stack web developer with over 8 years of experience building
              scalable, user-friendly SaaS products and custom applications
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#projects"
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105"
              >
                View My Projects
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border-2 border-emerald-400 rounded-full hover:bg-emerald-400 hover:text-gray-900 transition-all duration-300 transform hover:scale-105"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="floating-element absolute top-20 left-10 w-20 h-20 bg-emerald-500/20 rounded-full"></div>
          <div
            className="floating-element absolute top-40 right-20 w-16 h-16 bg-teal-500/20 rounded-full"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="floating-element absolute bottom-40 left-20 w-12 h-12 bg-cyan-500/20 rounded-full"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible.about
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  I'm a passionate full-stack developer with over 8 years of
                  experience building scalable, user-friendly SaaS products and
                  custom applications. Skilled in both frontend and backend
                  development, with a strong focus on clean code, responsive
                  design, and seamless API integration.
                </p>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  Adept at leading teams, translating Figma designs to
                  production, and delivering projects on time. A proactive
                  problem-solver seeking to contribute and grow in a dynamic,
                  innovative environment.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span>Available for opportunities</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                    <span>8+ years experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-teal-400 rounded-full"></div>
                    <span>Masters in Computer Science</span>
                  </div>
                </div>
                <div className="mt-8 space-y-2">
                  <div className="flex items-center gap-3 text-gray-300">
                    <i className="fas fa-envelope text-emerald-400"></i>
                    <span>zeeshanmsd93@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <i className="fas fa-phone text-emerald-400"></i>
                    <span>+92 336 9031810</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <i className="fas fa-map-marker-alt text-emerald-400"></i>
                    <span>Rawalpindi, Punjab, Pakistan</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="w-80 h-80 mx-auto bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full flex items-center justify-center">
                  <div className="text-6xl">👨‍💻</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible.experience
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Work Experience
            </h2>
            <div className="max-w-4xl mx-auto">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-emerald-400/50 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-semibold text-emerald-400 mb-2">
                      {experience.position}
                    </h3>
                    <h4 className="text-xl text-teal-300 mb-2">
                      {experience.company}
                    </h4>
                  </div>
                  <div className="text-gray-400 md:text-right">
                    <span className="bg-emerald-500/20 px-3 py-1 rounded-full text-sm border border-emerald-400/30">
                      {experience.duration}
                    </span>
                  </div>
                </div>
                <ul className="space-y-3">
                  {experience.responsibilities.map((responsibility, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible.skills
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Skills & Technologies
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(skills).map(([category, skillList], index) => (
                <div
                  key={category}
                  className="skill-card bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-emerald-400/50 transition-all duration-300"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <h3 className="text-xl font-semibold mb-4 capitalize text-emerald-400">
                    {category === "stateManagement"
                      ? "State Management"
                      : category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full text-sm border border-emerald-400/30 hover:border-emerald-400 transition-colors duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible.projects
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className="project-card bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-emerald-400/50 transition-all duration-300 transform hover:scale-105"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <h3 className="text-xl font-semibold mb-3 text-emerald-400">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {project.features && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-teal-300 mb-2">
                        Key Features:
                      </h4>
                      <ul className="space-y-1">
                        {project.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-2 text-sm text-gray-400"
                          >
                            <div className="w-1 h-1 bg-emerald-400 rounded-full"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded text-xs border border-teal-400/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible.contact
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Let's Work Together
            </h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-emerald-400">
                  Get In Touch
                </h3>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  I'm always interested in new opportunities and exciting
                  projects. Whether you have a question or want to discuss a
                  potential collaboration, feel free to reach out!
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <EmailIcon />
                    <a href="mailto:zeeshanmsd93@gmail.com">zeeshanmsd93@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-4">
                    <PhoneIcon />
                    <a href="tel:+923369031810">+92 336 9031810</a>
                  </div>
                  <div className="flex items-center gap-4">
                    <MapIcon />
                    <a href="https://maps.app.goo.gl/kFsuzWkN6u95xH3P8" target="_black">Rawalpindi, Punjab, Pakistan</a>
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <a
                    href="https://www.linkedin.com/in/zeeshan-masood-b80b32b2/" target="_blank"
                    className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center hover:bg-emerald-500/30 transition-colors duration-300"
                  >
                    <RiLinkedinBoxFill />
                  </a>
                  <a
                    href="https://github.com/zee78/" target="_blank"
                    className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center hover:bg-teal-500/30 transition-colors duration-300"
                  >
                    <MdiGithub />
                  </a>
                  <a
                    href="https://x.com/zsatti4" target="_blank"
                    className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center hover:bg-cyan-500/30 transition-colors duration-300"
                  >
                    <LineMdTwitterX />
                  </a>
                </div>
              </div>
              <form className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-emerald-400 focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-emerald-400 focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <textarea
                    rows="5"
                    placeholder="Your Message"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-emerald-400 focus:outline-none transition-colors duration-300 resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 Zeeshan Masood. Built with passion and modern technologies.
          </p>
        </div>
      </footer>

      {/* Animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        
        .floating-element {
          animation: float 6s ease-in-out infinite;
        }
        
        .skill-card {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .project-card {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .skill-card:hover, .project-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 20px 40px rgba(16, 185, 129, 0.15);
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1);
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #10b981, #14b8a6);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #059669, #0d9488);
        }
      `}</style>
    </div>
  );
}

export default MainComponent;
