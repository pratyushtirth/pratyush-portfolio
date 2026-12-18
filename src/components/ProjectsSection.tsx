"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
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
      "An AI-powered fitness tracker with personalized workout generation, fitness progress tracking, and an interactive dashboard. Built with a Next.js frontend, Spring Boot backend, MySQL persistence, and JWT cookie-based authentication.",
    technologies: [
      "Next.js",
      "Java",
      "Spring Boot",
      "MySQL",
      "OpenRouter",
      "JWT",
    ],
    github: "https://github.com/pratyushtirth/PeakFit",
    linkLabel: "View source code",
    visual: "peakfit",
    detailHref: "/projects/peakfit",
    caseStudy: {
      overview: "PeakFit combines fitness tracking with AI-assisted workout generation in a full-stack application. The frontend and backend are separate applications, with persistent user data stored in MySQL.",
      architecture: [
        { label: "Web client", detail: "Next.js App Router interface" },
        { label: "REST API", detail: "Spring Boot application layer" },
        { label: "Persistence", detail: "MySQL database" },
        { label: "AI integration", detail: "LLaMA 3.3 70B through OpenRouter" },
      ],
      engineering: [
        "JWT cookie-based authentication connects the authenticated user experience with protected backend operations.",
        "The Spring Boot API exposes 16 REST endpoints for application functionality.",
        "AI-assisted workout generation is integrated alongside regular application features rather than replacing the core backend workflow.",
      ],
      focus: "Keeping UI, API, authentication, persistence, and AI integration as distinct responsibilities makes the application easier to reason about and extend."
    },
  },
  {
    number: "02",
    name: "JARVIS-X",
    category: "AI · DESKTOP ASSISTANT",
    description:
      "An AI desktop assistant with contextual conversation history and tool-based actions. Its system and file tools support tasks such as launching applications, managing files, and retrieving system information.",
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "OpenRouter",
      "System Tools",
    ],
    github: "https://github.com/pratyushtirth/JARVIS-X",
    linkLabel: "View source code",
    visual: "jarvis",
    detailHref: "/projects/jarvis-x",
    caseStudy: {
      overview: "JARVIS-X is a desktop-oriented AI assistant with a Next.js interface and an Express backend. It combines LLM responses with explicit tools so the assistant can interact with local system capabilities.",
      architecture: [
        { label: "Assistant UI", detail: "Next.js frontend · port 3000" },
        { label: "Backend API", detail: "Express server · port 5000" },
        { label: "LLM layer", detail: "OpenRouter integration" },
        { label: "Tool layer", detail: "System tools and file tools" },
      ],
      engineering: [
        "System and file operations are organized into dedicated tool modules rather than being mixed into UI components.",
        "The assistant can use tools for tasks such as launching applications, managing files, and retrieving system information.",
        "Conversation context supports more coherent follow-up interactions."
      ],
      focus: "Separating the conversational interface, backend orchestration, model integration, and executable tools creates clearer boundaries between language generation and real system actions."
    },
  },
  {
    number: "03",
    name: "DubaiEstate AI",
    category: "AGENTIC AI · DATA ANALYTICS",
    description:
      "A real-estate analytics and GenAI project focused on Dubai transaction data. Work includes data-grounded retrieval, market-summary reporting, and an application architecture using FastAPI with a React and Vite frontend.",
    technologies: [
      "Python",
      "FastAPI",
      "Pandas",
      "React",
      "Vite",
      "Apache ECharts",
    ],
    github:
      "https://github.com/NEOSKILLZ/DubaiEstate-AI-360-Agentic-AI-Powered-Real-Estate-Investment",
    linkLabel: "View project repository",
    visual: "estate",
    caseStudy: null,
  },
  {
    number: "04",
    name: "E-Commerce Web Application",
    category: "FULL-STACK · E-COMMERCE",
    description:
      "A full-stack online store with product browsing, shopping-cart and checkout workflows. Integrates backend APIs, Stripe payment processing, and Sanity CMS for dynamic content management.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "Stripe",
      "Sanity CMS",
    ],
    github: "https://github.com/pratyushtirth",
    linkLabel: "Explore GitHub profile",
    visual: "ecommerce",
    caseStudy: null,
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

function EstatePreview() {
  return (
    <div className="project-visual estate-visual">
      <div className="preview-topbar">
        <span>DUBAI ESTATE / MARKET INTELLIGENCE</span>
        <span className="preview-status">● DATA-DRIVEN</span>
      </div>

      <div className="estate-dashboard">
        <span className="preview-eyebrow">DUBAI PROPERTY MARKET</span>
        <h3>Market overview</h3>
        <div className="estate-metrics">
          <div>
            <span>TRANSACTIONS</span>
            <strong>134K+</strong>
          </div>
          <div>
            <span>MARKET VALUE</span>
            <strong>AED 410B+</strong>
          </div>
        </div>
        <div className="estate-bars" aria-hidden="true">
          {[38, 62, 48, 82, 57, 92, 70, 100, 76, 88].map((height, index) => (
            <span key={index} style={{ height: `${height}%` }} />
          ))}
        </div>
        <span className="estate-caption">TRANSACTION DATA · MARKET INSIGHTS</span>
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
    case "estate":
      return <EstatePreview />;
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
            A closer look at the applications, AI systems, and data-driven
            products I&apos;ve worked on. Explore the source code and technical
            direction behind each project.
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

                <div className="project-card-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {project.linkLabel}
                    <ArrowUpRight size={16} />
                  </a>

                  {project.detailHref && (
                    <a href={project.detailHref} className="project-link project-detail-link">
                      Full technical breakdown <ArrowUpRight size={16} />
                    </a>
                  )}

                  {project.caseStudy && (
                    <details className="case-study">
                      <summary>
                        Explore case study
                        <ChevronDown size={16} aria-hidden="true" />
                      </summary>

                      <div className="case-study-content">
                        <div className="case-study-block">
                          <span className="case-study-label">OVERVIEW</span>
                          <p>{project.caseStudy.overview}</p>
                        </div>

                        <div className="case-study-block">
                          <span className="case-study-label">SYSTEM ARCHITECTURE</span>
                          <div className="architecture-flow">
                            {project.caseStudy.architecture.map((layer, layerIndex) => (
                              <div className="architecture-step" key={layer.label}>
                                <span className="architecture-index">{String(layerIndex + 1).padStart(2, "0")}</span>
                                <div>
                                  <strong>{layer.label}</strong>
                                  <span>{layer.detail}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="case-study-block">
                          <span className="case-study-label">ENGINEERING NOTES</span>
                          <ul>
                            {project.caseStudy.engineering.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="case-study-focus">
                          <span className="case-study-label">DESIGN FOCUS</span>
                          <p>{project.caseStudy.focus}</p>
                        </div>
                      </div>
                    </details>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
