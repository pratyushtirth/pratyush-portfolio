import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

type ArchitectureLayer = {
  name: string;
  detail: string;
};

type ProjectCaseStudyProps = {
  number: string;
  title: string;
  category: string;
  summary: string;
  visualImage: string;
  visualAlt: string;
  repository: string;
  stack: string[];
  architecture: ArchitectureLayer[];
  capabilities: string[];
  engineering: string[];
  decisions: { title: string; detail: string }[];
  nextStep: string;
};

export default function ProjectCaseStudy(props: ProjectCaseStudyProps) {
  return (
    <main className="case-page">
      <header className="case-page-nav">
        <Link href="/#projects" className="case-back-link">
          <ArrowLeft size={16} /> Back to all projects
        </Link>
        <Link href="/" className="case-brand">PT<span>.</span></Link>
      </header>

      <section className="case-hero">
        <div className="case-container">
          <span className="case-eyebrow">{props.number} / {props.category}</span>
          <h1>{props.title}<span>.</span></h1>
          <p>{props.summary}</p>
          <div className="case-hero-actions">
            <a href={props.repository} target="_blank" rel="noopener noreferrer" className="button-primary">
              <Github size={17} /> View source code <ArrowUpRight size={16} />
            </a>
            <Link href="/#projects" className="button-secondary">Explore other projects</Link>
          </div>
          <div
            className="case-hero-image"
            role="img"
            aria-label={props.visualAlt}
            style={{ backgroundImage: `linear-gradient(90deg, rgba(8,10,9,0.12), rgba(8,10,9,0.02)), url(${props.visualImage})` }}
          >
            <span>ILLUSTRATIVE PROJECT VISUAL</span>
          </div>
        </div>
      </section>

      <section className="case-section case-container">
        <div className="case-section-heading">
          <span className="section-label">01 / TECHNOLOGY</span>
          <h2>Built with the <span className="accent">right tools.</span></h2>
          <p>The technologies used across the project.</p>
        </div>
        <div className="case-stack">
          {props.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="case-section case-container">
        <div className="case-section-heading">
          <span className="section-label">02 / ARCHITECTURE</span>
          <h2>How the system <span className="accent">fits together.</span></h2>
          <p>A high-level view of the main application layers and their responsibilities.</p>
        </div>
        <div className="case-architecture">
          {props.architecture.map((layer, index) => (
            <div className="case-architecture-item" key={layer.name}>
              <span className="case-architecture-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{layer.name}</h3>
                <p>{layer.detail}</p>
              </div>
              {index < props.architecture.length - 1 && <span className="case-architecture-arrow" aria-hidden="true">↓</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="case-section case-container case-two-column">
        <div>
          <span className="section-label">03 / CAPABILITIES</span>
          <h2>What it <span className="accent">does.</span></h2>
          <ul className="case-bullet-list">
            {props.capabilities.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div>
          <span className="section-label">04 / ENGINEERING</span>
          <h2>Under the <span className="accent">hood.</span></h2>
          <ul className="case-bullet-list">
            {props.engineering.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="case-section case-container">
        <div className="case-section-heading">
          <span className="section-label">05 / TECHNICAL DECISIONS</span>
          <h2>Why it is structured <span className="accent">this way.</span></h2>
        </div>
        <div className="case-decision-grid">
          {props.decisions.map((decision) => (
            <article className="case-decision-card" key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-next case-container">
        <span className="section-label">WHAT I WOULD IMPROVE NEXT</span>
        <p>{props.nextStep}</p>
        <a href={props.repository} target="_blank" rel="noopener noreferrer" className="project-link">
          Explore the repository <ArrowUpRight size={16} />
        </a>
      </section>

      <footer className="case-page-footer case-container">
        <span>DESIGNED & BUILT BY PRATYUSH TIRTH · 2026</span>
        <Link href="/#projects">Back to portfolio ↑</Link>
      </footer>
    </main>
  );
}
