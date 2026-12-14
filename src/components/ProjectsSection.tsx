"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Activity,
  Dumbbell,
  TrendingUp,
  Layers3,
  Code2,
  Sparkles,
  BrainCircuit,
  Command,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "PeakFit",
    category: "AI · FULL-STACK DEVELOPMENT",
    description:
      "An AI-powered fitness application featuring personalized workout generation, an interactive fitness dashboard, and an anatomical body-map. Built with responsive interfaces and JWT-based authentication.",
    technologies: ["Next.js", "MySQL", "OpenRouter API", "JWT"],
    github: "https://github.com/pratyushtirth/PeakFit",
    visual: "peakfit",
  },
  {
    number: "02",
    name: "E-Commerce Web Application",
    category: "FULL-STACK · E-COMMERCE",
    description:
      "A full-stack e-commerce platform featuring product browsing, shopping cart, and checkout workflows. Includes backend APIs and dynamic content management through Sanity CMS.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "Stripe API",
      "Sanity.io",
    ],
    github: "https://github.com/pratyushtirth",
    visual: "ecommerce",
  },
  {
    number: "03",
    name: "JARVIS-X",
    category: "AI · DESKTOP AUTOMATION",
    description:
      "A Windows-focused AI desktop assistant with contextual conversation history. Developed system tools for application launching, file management, system information, and automation.",
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "Electron",
      "OpenRouter API",
    ],
    github: "https://github.com/pratyushtirth/JARVIS-X",
    visual: "jarvis",
  },
];

function PeakFitPreview() {
  return (
    <div className="project-visual peakfit-visual">
      <div className="preview-topbar">
        <span>PEAKFIT / DASHBOARD</span>
        <span className="preview-status">● ACTIVE</span>
      </div>

      <div className="fitness-preview">
        <div className="fitness-sidebar">
          <Activity />
          <Dumbbell className="sidebar-active" />
          <TrendingUp />
          <Layers3 />
        </div>

        <div className="fitness-dashboard">
          <span className="preview-eyebrow">YOUR FITNESS OVERVIEW</span>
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
            {[42, 70, 54, 88, 62, 95, 76].map((height, index) => (
              <span key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>

      <div className="preview-glow" />
    </div>
  );
}

function EcommercePreview() {
  return (
    <div className="project-visual ecommerce-visual">
      <div className="preview-topbar">
        <span>STORE / PRODUCT CATALOG</span>
        <span className="preview-status">● ONLINE</span>
      </div>

      <div className="ecommerce-preview">
        <div className="store-heading">
          <div>
            <span className="preview-eyebrow">DISCOVER PRODUCTS</span>
            <h3>Modern Store.</h3>
          </div>

          <div className="store-cart">
            <Layers3 size={17} />
            <span>02</span>
          </div>
        </div>

        <div className="store-products">
          <div className="store-product">
            <div className="store-product-art art-one">
              <Code2 size={26} />
            </div>
            <span>Product One</span>
            <strong>$49.00</strong>
          </div>

          <div className="store-product">
            <div className="store-product-art art-two">
              <Sparkles size={26} />
            </div>
            <span>Product Two</span>
            <strong>$79.00</strong>
          </div>
        </div>

        <div className="store-checkout">
          <span>CHECKOUT</span>
          <ArrowUpRight size={15} />
        </div>
      </div>

      <div className="preview-glow" />
    </div>
  );
}

function JarvisPreview() {
  return (
    <div className="project-visual jarvis-visual">
      <div className="preview-topbar">
        <span>JARVIS-X / ASSISTANT</span>
        <span className="preview-status">● ONLINE</span>
      </div>

      <div className="jarvis-interface">
        <div className="jarvis-orb">
          <div className="orb-ring" />
          <div className="orb-ring orb-ring-two" />
          <div className="orb-core">
            <BrainCircuit size={34} />
          </div>
        </div>

        <span className="jarvis-caption">SYSTEM ASSISTANT</span>

        <div className="jarvis-message">
          <span>USER REQUEST</span>
          <p>Organize my project files</p>
        </div>

        <div className="jarvis-message">
          <span>TOOL EXECUTION</span>
          <p>
            <Command
              size={12}
              style={{ display: "inline", marginRight: 6 }}
            />
            File tools ready...
          </p>
        </div>
      </div>

      <div className="preview-glow" />
    </div>
  );
}

function ProjectPreview({ visual }: { visual: string }) {
  switch (visual) {
    case "peakfit":
      return <PeakFitPreview />;
    case "ecommerce":
      return <EcommercePreview />;
    case "jarvis":
      return <JarvisPreview />;
    default:
      return null;
  }
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <span className="section-label">03 / SELECTED WORK</span>

        <div className="projects-heading">
          <h2 className="section-heading">
            Things I&apos;ve <span className="accent">built.</span>
          </h2>

          <p className="projects-intro">
            A selection of projects where I turn ideas into working software
            through full-stack engineering, automation, and AI.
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
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <ProjectPreview visual={project.visual} />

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
                  View project
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
