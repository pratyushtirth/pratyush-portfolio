
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ProjectsSection from "@/components/ProjectsSection";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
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

// Technical skills, grouped by the areas they support
const skillGroups = [
  {
    title: "Languages",
    description: "Core programming languages",
    skills: ["Java", "JavaScript", "TypeScript", "Python"],
  },
  {
    title: "Frontend",
    description: "Interfaces and web experiences",
    skills: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend & Data",
    description: "Application logic and persistence",
    skills: ["Spring Boot", "Node.js", "Express.js", "MySQL", "REST APIs", "JWT"],
  },
  {
    title: "AI & Data Tools",
    description: "AI integration and data workflows",
    skills: ["GenAI", "OpenRouter", "Pandas"],
  },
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


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              second.intersectionRatio - first.intersectionRatio
          );

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.15, 0.3, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <main id="main-content">
      <a className="skip-link" href="#main-content">Skip to content</a>
      {/* NAVIGATION */}
      <header className="navbar">
        <div className="container nav-inner">
          <a
            href="#home"
            className="logo"
            aria-label="Pratyush Tirth — home"
            onClick={() => setMenuOpen(false)}
          >
            PT<span>.</span>
          </a>

          <nav
            id="primary-navigation"
            className={`nav-links ${menuOpen ? "nav-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map((item) => {
              const sectionId = item.href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={isActive ? "active" : ""}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.name}
                </a>
              );
            })}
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
            aria-controls="primary-navigation"
            type="button"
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
            FULL-STACK DEVELOPMENT · AI ENGINEERING
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            I build full-stack
            <br />
            software and
            <br />
            <span className="hero-highlight">
              intelligent products.
            </span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            I&apos;m <strong>Pratyush Tirth</strong>, a software developer
            focused on full-stack engineering and practical AI
            integrations. I work across frontend, backend, APIs,
            and data to turn ideas into useful products.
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
              <Github size={17} /> GitHub
            </a>

            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="button-secondary" aria-label="Connect with Pratyush on LinkedIn">
              <Linkedin size={17} /> LinkedIn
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
            <span>JAVA · NEXT.JS · AI</span>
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

        <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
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
              <article className="education-card">
                <div className="education-card-heading">
                  <span className="small-label">EDUCATION</span>
                  <GraduationCap aria-hidden="true" />
                </div>

                <div className="education-entry">
                  <span className="education-year">2026</span>
                  <div>
                    <h4>Master of Computer Applications</h4>
                    <p>KIIT University</p>
                  </div>
                </div>

                <div className="education-divider" />

                <div className="education-entry">
                  <span className="education-year">BCA</span>
                  <div>
                    <h4>Bachelor of Computer Applications</h4>
                    <p>BIT Mesra</p>
                  </div>
                </div>
              </article>

              <article className="detail-item">
                <span className="detail-number">01</span>
                <div>
                  <span className="small-label">WHAT I BUILD</span>
                  <h4>Full-stack Applications</h4>
                  <p>Modern web applications and backend systems</p>
                </div>
                <Layers3 aria-hidden="true" />
              </article>

              <article className="detail-item">
                <span className="detail-number">02</span>
                <div>
                  <span className="small-label">WHAT I&apos;M EXPLORING</span>
                  <h4>AI-powered Products</h4>
                  <p>Integrating AI into practical software solutions</p>
                </div>
                <BrainCircuit aria-hidden="true" />
              </article>
            </div>
          </div>

          {/* SKILLS */}
          <div className="toolkit">
            <div className="toolkit-heading">
              <span className="small-label">MY TOOLKIT</span>
              <span className="small-label">TECHNICAL SKILLS & TECHNOLOGIES</span>
            </div>

            <div className="skill-groups">
              {skillGroups.map((group, groupIndex) => (
                <motion.article
                  className="skill-group"
                  key={group.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: groupIndex * 0.08 }}
                >
                  <div className="skill-group-heading">
                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.description}</p>
                    </div>
                    <span className="skill-group-count">
                      {String(group.skills.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="skills-list">
                    {group.skills.map((skill) => (
                      <span className="skill-chip" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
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
                <div className="experience-card-topline">
                  <div className="experience-icon">
                    <BriefcaseBusiness size={21} aria-hidden="true" />
                  </div>
                  <span className="experience-duration">{experience.type}</span>
                </div>

                <div className="experience-heading">
                  <div className="experience-role-block">
                    <span className="experience-kicker">PROFESSIONAL EXPERIENCE</span>
                    <h3>{experience.role}</h3>
                    <h4>{experience.company}</h4>
                  </div>
                  <span className="experience-location">{experience.location}</span>
                </div>

                <div className="experience-meta-row">
                  <div className="experience-date">
                    <CalendarDays size={15} aria-hidden="true" />
                    <span>{experience.duration}</span>
                  </div>
                  <span className="experience-meta-divider" />
                  <span className="experience-meta-label">INTERNSHIP</span>
                </div>

                <p className="experience-description">{experience.description}</p>

                <div className="experience-contributions">
                  <span className="small-label">KEY CONTRIBUTIONS</span>
                  <ul className="experience-responsibilities">
                    {experience.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>
                </div>

                <div className="experience-tech-block">
                  <span className="small-label">TOOLS & CONCEPTS</span>
                  <div className="experience-technologies">
                    {experience.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
      {/* PROJECTS SECTION */}
      <ProjectsSection />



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
