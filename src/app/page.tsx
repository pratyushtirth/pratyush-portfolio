
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Menu,
  X,
  Terminal,
  Sparkles,
  Layers3,
  BrainCircuit,
  Mail,
  GraduationCap,
  ExternalLink,
  Download,
  BriefcaseBusiness,
  CalendarDays,
  Dumbbell,
  Activity,
  BookOpen,
  Search,
  Command,
  Database,
  TrendingUp,
} from "lucide-react";

// Professional links
const GITHUB_URL = "https://github.com/pratyushtirth";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/pratyush-tirth-1159642a2/";
const RESUME_URL = "/resume.pdf";
const EMAIL = "pratyushtirth7@gmail.com";

// Navigation links
const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

// Technical skills
const skills = [
  "Java",
  "Spring Boot",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MySQL",
  "REST APIs",
  "JWT",
  "OpenRouter AI",
  "Python",
  "GenAI",
  "Pandas",
];

// Professional experience
const experiences = [
  {
    role: "Java Developer Intern",
    company: "Internship Studio",
    location: "Remote",
    duration: "December 2025 – February 2026",
    type: "3 MONTHS",
    description:
      "Worked on Java development, strengthening programming fundamentals and applying Core Java concepts.",
    responsibilities: [
      "Developed Java-based application modules using OOP and Core Java concepts.",
      "Implemented application logic using DSA and debugging techniques.",
      "Tested, debugged, and optimized code to improve application reliability.",
    ],
    technologies: ["Core Java", "OOP", "DSA", "Debugging"],
  },
];

// Featured projects
const projects = [
  {
    number: "01",
    name: "PeakFit",
    category: "AI · FULL-STACK DEVELOPMENT",
    description:
      "A full-stack AI fitness tracker combining workout and progress tracking with AI-generated fitness insights. Built with JWT cookie-based authentication, a Spring Boot REST API, and LLaMA 3.3 integration.",
    technologies: [
      "Next.js",
      "Spring Boot",
      "Java",
      "MySQL",
      "JWT",
      "LLaMA 3.3",
    ],
    github: "https://github.com/pratyushtirth/PeakFit",
  },
  {
    number: "02",
    name: "JARVIS-X",
    category: "AI · AUTOMATION",
    description:
      "An AI-powered personal assistant that turns natural-language requests into actions through system utilities and file-management tools, backed by an LLM integration.",
    technologies: [
      "Next.js",
      "Express.js",
      "Node.js",
      "OpenRouter",
      "AI Tooling",
    ],
    github: "https://github.com/pratyushtirth/JARVIS-X",
  },
  {
    number: "03",
    name: "DubaiEstate AI 360",
    category: "GENAI · REAL ESTATE ANALYTICS",
    description:
      "An agentic AI real-estate investment project built around grounded retrieval from Dubai transaction data, deterministic assistant responses, and market-level transaction analysis.",
    technologies: [
      "Python",
      "GenAI",
      "Pandas",
      "Grounded Retrieval",
      "LLMs",
    ],
    github:
      "https://github.com/NEOSKILLZ/DubaiEstate-AI-360-Agentic-AI-Powered-Real-Estate-Investment",
  },
  {
    number: "04",
    name: "BookNest",
    category: "WEB DEVELOPMENT",
    description:
      "A full-stack reading and library management platform where users organize personal libraries, create and share custom shelves, track reading progress, and manage book lending with real-time updates.",
    technologies: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Socket.IO",
      "JWT",
    ],
    github: "https://github.com/pratyushtirth/BookNest",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      {/* NAVIGATION */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#home" className="logo">
            PT<span>.</span>
          </a>

          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </nav>

          <a
            href={RESUME_URL}
            download="Pratyush_Tirth_Resume.pdf"
            className="nav-cta"
          >
            Resume <Download size={16} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero container" id="home">
        <div className="hero-content">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="availability-dot" />
            SOFTWARE DEVELOPER
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Building digital
            <br />
            experiences that
            <br />
            <span className="hero-highlight">
              make an impact.
            </span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Hey, I&apos;m <strong>Pratyush Tirth</strong> — a
            software developer focused on building full-stack
            applications, intelligent systems, and meaningful
            digital products.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <a href="#projects" className="button-primary">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a
              href={RESUME_URL}
              download="Pratyush_Tirth_Resume.pdf"
              className="button-secondary"
            >
              <Download size={17} /> Download Resume
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              <Code2 size={17} /> GitHub
            </a>
          </motion.div>

          <motion.div
            className="hero-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <span>MCA GRADUATE · 2026</span>
            <span className="meta-divider" />
            <span>FULL-STACK & AI</span>
          </motion.div>
        </div>

        {/* HERO VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
        >
          <div className="visual-glow" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="code-window">
            <div className="window-header">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="window-title">developer.ts</span>
              <Terminal size={15} />
            </div>

            <div className="code-content">
              <div>
                <span>01</span> <b>const</b> developer = {"{"}
              </div>
              <div>
                <span>02</span> &nbsp;&nbsp;name:{" "}
                <em>&quot;Pratyush&quot;</em>,
              </div>
              <div>
                <span>03</span> &nbsp;&nbsp;role:{" "}
                <em>&quot;Software Developer&quot;</em>,
              </div>
              <div>
                <span>04</span> &nbsp;&nbsp;focus:{" "}
                <em>&quot;Full-stack & AI&quot;</em>,
              </div>
              <div>
                <span>05</span> &nbsp;&nbsp;mindset:{" "}
                <em>&quot;Always building&quot;</em>
              </div>
              <div>
                <span>06</span> {"}"}
              </div>
              <div>
                <span>07</span> <i>_</i>
              </div>
            </div>

            <div className="window-footer">
              <span>
                <span className="status-dot" /> SYSTEM READY
              </span>
              <span>UTF-8</span>
            </div>
          </div>

          <div className="floating-card floating-card-top">
            <Sparkles size={16} className="accent-icon" />
            <span>Ideas into products</span>
          </div>

          <div className="floating-card floating-card-bottom">
            <Code2 size={16} className="accent-icon" />
            <span>Clean code. Real impact.</span>
          </div>
        </motion.div>

        <a href="#about" className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section">
        <div className="container">
          <span className="section-label">01 / ABOUT ME</span>

          <h2 className="section-heading">
            More than just <span className="accent">code.</span>
          </h2>

          <div className="about-grid">
            <div className="about-copy">
              <span className="small-label">
                A LITTLE ABOUT MYSELF
              </span>

              <h3>
                I enjoy turning complex problems into{" "}
                <span className="accent">
                  meaningful solutions.
                </span>
              </h3>

              <p>
                I&apos;m Pratyush Tirth, a software developer
                and MCA graduate passionate about building
                full-stack applications and AI-powered products.
                I enjoy working across the stack, learning new
                technologies, and transforming ideas into
                practical software.
              </p>

              <p>
                My focus is on writing maintainable code,
                building useful products, and continuously
                improving as a developer.
              </p>
            </div>

            <div className="about-details">
              <div className="detail-item">
                <span className="detail-number">01</span>
                <div>
                  <span className="small-label">EDUCATION</span>
                  <h4>Master of Computer Applications</h4>
                  <p>KIIT University · 2026</p>
                  <p>
                    Bachelor of Computer Applications · BIT Mesra
                  </p>
                </div>
                <GraduationCap />
              </div>

              <div className="detail-item">
                <span className="detail-number">02</span>
                <div>
                  <span className="small-label">WHAT I BUILD</span>
                  <h4>Full-stack Applications</h4>
                  <p>
                    Modern web applications and backend systems
                  </p>
                </div>
                <Layers3 />
              </div>

              <div className="detail-item">
                <span className="detail-number">03</span>
                <div>
                  <span className="small-label">
                    WHAT I&apos;M EXPLORING
                  </span>
                  <h4>AI-powered Products</h4>
                  <p>
                    Integrating AI into practical software
                    solutions
                  </p>
                </div>
                <BrainCircuit />
              </div>
            </div>
          </div>

          {/* SKILLS */}
          <div className="toolkit">
            <div className="toolkit-heading">
              <span className="small-label">MY TOOLKIT</span>
              <span className="small-label">
                TECHNOLOGIES I WORK WITH
              </span>
            </div>

            <div className="skills-list">
              {skills.map((skill, index) => (
                <motion.span
                  className="skill-chip"
                  key={skill}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section
        id="experience"
        className="section experience-section"
      >
        <div className="container">
          <span className="section-label">
            02 / PROFESSIONAL JOURNEY
          </span>

          <h2 className="section-heading">
            Where I&apos;ve <span className="accent">worked.</span>
          </h2>

          <div className="experience-list">
            {experiences.map((experience, index) => (
              <motion.article
                className="experience-card"
                key={experience.company}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
              >
                <div className="experience-top">
                  <div className="experience-icon">
                    <BriefcaseBusiness size={22} />
                  </div>

                  <span className="experience-duration">
                    {experience.type}
                  </span>
                </div>

                <div className="experience-heading">
                  <div>
                    <h3>{experience.role}</h3>
                    <h4>{experience.company}</h4>
                  </div>

                  <span className="experience-location">
                    {experience.location}
                  </span>
                </div>

                <div className="experience-date">
                  <CalendarDays size={16} />
                  {experience.duration}
                </div>

                <p className="experience-description">
                  {experience.description}
                </p>

                <ul className="experience-responsibilities">
                  {experience.responsibilities.map(
                    (responsibility) => (
                      <li key={responsibility}>
                        {responsibility}
                      </li>
                    )
                  )}
                </ul>

                <div className="experience-technologies">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="section projects-section"
      >
        <div className="container">
          <span className="section-label">
            03 / SELECTED WORK
          </span>

          <div className="projects-heading">
            <h2 className="section-heading">
              Things I&apos;ve{" "}
              <span className="accent">built.</span>
            </h2>
            <p className="projects-intro">
              A selection of projects where I turn ideas into
              working software through full-stack engineering,
              automation, and AI.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >
                {/* PROJECT VISUAL PREVIEWS */}
                {project.name === "PeakFit" && (
                  <div className="project-visual peakfit-visual">
                    <div className="preview-topbar">
                      <span>PEAKFIT / DASHBOARD</span>
                      <span className="preview-status">
                        ● ACTIVE
                      </span>
                    </div>

                    <div className="fitness-preview">
                      <div className="fitness-sidebar">
                        <Activity />
                        <Dumbbell className="sidebar-active" />
                        <TrendingUp />
                        <Layers3 />
                      </div>

                      <div className="fitness-dashboard">
                        <span className="preview-eyebrow">
                          YOUR FITNESS OVERVIEW
                        </span>

                        <h3>Welcome back!</h3>

                        <div className="fitness-stats">
                          <div>
                            <strong>12</strong>
                            <small>Workouts</small>
                          </div>
                          <div>
                            <strong>8.5k</strong>
                            <small>Calories</small>
                          </div>
                        </div>

                        <div className="progress-track">
                          <span />
                        </div>

                        <div className="fitness-chart">
                          {[42, 70, 54, 88, 62, 95, 76].map(
                            (height, i) => (
                              <span
                                key={i}
                                style={{ height: `${height}%` }}
                              />
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="preview-glow" />
                  </div>
                )}

                {project.name === "JARVIS-X" && (
                  <div className="project-visual jarvis-visual">
                    <div className="preview-topbar">
                      <span>JARVIS-X / ASSISTANT</span>
                      <span className="preview-status">
                        ● ONLINE
                      </span>
                    </div>

                    <div className="jarvis-interface">
                      <div className="jarvis-orb">
                        <div className="orb-ring" />
                        <div className="orb-ring orb-ring-two" />
                        <div className="orb-core">
                          <BrainCircuit size={34} />
                        </div>
                      </div>

                      <span className="jarvis-caption">
                        SYSTEM ASSISTANT
                      </span>

                      <div className="jarvis-message">
                        <span>USER REQUEST</span>
                        <p>Organize my project files</p>
                      </div>

                      <div className="jarvis-message">
                        <span>TOOL EXECUTION</span>
                        <p>
                          <Command
                            size={12}
                            style={{
                              display: "inline",
                              marginRight: 6,
                            }}
                          />
                          File tools ready...
                        </p>
                      </div>
                    </div>

                    <div className="preview-glow" />
                  </div>
                )}

                {project.name === "DubaiEstate AI 360" && (
                  <div className="project-visual estate-visual">
                    <div className="preview-topbar">
                      <span>DUBAIESTATE / ANALYTICS</span>
                      <span className="preview-status">
                        ● DATA READY
                      </span>
                    </div>

                    <div className="estate-dashboard">
                      <span className="preview-eyebrow">
                        MARKET OVERVIEW
                      </span>

                      <h3>Dubai Real Estate</h3>

                      <div className="estate-metrics">
                        <div>
                          <small>TRANSACTIONS</small>
                          <strong>134K+</strong>
                        </div>
                        <div>
                          <small>AVG. VALUE</small>
                          <strong>3.05M</strong>
                        </div>
                      </div>

                      <div className="estate-chart">
                        {[45, 63, 52, 83, 65, 95, 76, 88].map(
                          (height, i) => (
                            <span
                              key={i}
                              style={{ height: `${height}%` }}
                            />
                          )
                        )}
                      </div>

                      <div className="estate-footer">
                        <span>
                          <Database
                            size={11}
                            style={{
                              display: "inline",
                              marginRight: 5,
                            }}
                          />
                          TRANSACTION DATA
                        </span>
                        <span>
                          <TrendingUp
                            size={11}
                            style={{
                              display: "inline",
                              marginRight: 4,
                            }}
                          />
                          MARKET INSIGHTS
                        </span>
                      </div>
                    </div>

                    <div className="preview-glow" />
                  </div>
                )}

                {project.name === "BookNest" && (
                  <div className="project-visual booknest-visual">
                    <div className="preview-topbar">
                      <span>BOOKNEST / MY LIBRARY</span>
                      <span className="preview-status">
                        ● CONNECTED
                      </span>
                    </div>

                    <div className="booknest-preview">
                      <div className="booknest-heading">
                        <div>
                          <span className="preview-eyebrow">
                            YOUR PERSONAL SPACE
                          </span>
                          <h3>My Library</h3>
                        </div>
                        <Search size={17} />
                      </div>

                      <div className="booknest-shelf">
                        <div className="book-cover book-one">
                          <BookOpen size={20} />
                        </div>
                        <div className="book-cover book-two">
                          <BookOpen size={20} />
                        </div>
                        <div className="book-cover book-three">
                          <BookOpen size={20} />
                        </div>
                        <div className="book-cover book-four">
                          <BookOpen size={20} />
                        </div>
                      </div>

                      <div className="booknest-progress">
                        <div>
                          <span>READING PROGRESS</span>
                          <strong>68%</strong>
                        </div>
                        <div className="book-progress-track">
                          <span />
                        </div>
                      </div>

                      <div className="booknest-bottom">
                        <span>
                          <BookOpen size={12} /> MY BOOKS
                        </span>
                        <span>READING · WANT TO READ · FINISHED</span>
                      </div>
                    </div>

                    <div className="preview-glow" />
                  </div>
                )}

                {/* PROJECT INFORMATION */}
                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.number} / PROJECT</span>
                    <span>{project.category}</span>
                  </div>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View project <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="section contact-section"
      >
        <div className="container">
          <span className="section-label">04 / CONTACT</span>

          <div className="contact-content">
            <div>
              <span className="small-label">
                HAVE AN IDEA OR OPPORTUNITY?
              </span>

              <h2 className="section-heading">
                Let&apos;s create something{" "}
                <span className="accent">great.</span>
              </h2>

              <p>
                I&apos;m open to connecting with people,
                exploring opportunities, and building
                meaningful products.
              </p>

              <a
                href={`mailto:${EMAIL}`}
                className="button-primary"
              >
                Get in touch <Mail size={17} />
              </a>
            </div>

            <div className="contact-links">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ExternalLink size={16} />
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ExternalLink size={16} />
              </a>

              <a href={`mailto:${EMAIL}`}>
                Email <Mail size={16} />
              </a>

              <a
                href={RESUME_URL}
                download="Pratyush_Tirth_Resume.pdf"
              >
                Download Resume <Download size={16} />
              </a>
            </div>
          </div>

          {/* FOOTER */}
          <footer className="footer">
            <a href="#home" className="logo">
              PT<span>.</span>
            </a>

            <span>
              DESIGNED & BUILT BY PRATYUSH TIRTH · 2026
            </span>

            <a href="#home">BACK TO TOP ↑</a>
          </footer>
        </div>
      </section>
    </main>
  );
}
