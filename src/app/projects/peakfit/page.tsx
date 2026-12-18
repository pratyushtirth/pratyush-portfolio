import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";

export const metadata: Metadata = {
  title: "PeakFit Case Study",
  description: "Technical overview of PeakFit, a full-stack AI fitness tracker built with Next.js, Spring Boot, MySQL, and OpenRouter.",
};

export default function PeakFitPage() {
  return (
    <ProjectCaseStudy
      number="01"
      title="PeakFit"
      category="AI · FULL-STACK DEVELOPMENT"
      summary="An AI-powered fitness tracker that brings workout generation, progress tracking, and a connected dashboard into one application. The project uses a Next.js frontend, Spring Boot backend, MySQL persistence, and JWT cookie-based authentication."
      visualImage="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=85"
      visualAlt="Modern gym interior with strength-training equipment, used as an illustrative fitness project visual"
      repository="https://github.com/pratyushtirth/PeakFit"
      stack={["Next.js", "Java", "Spring Boot", "MySQL", "OpenRouter", "LLaMA 3.3 70B", "JWT", "REST APIs"]}
      architecture={[
        { name: "Next.js frontend", detail: "App Router interface for the user-facing fitness experience and dashboard." },
        { name: "Spring Boot REST API", detail: "Java backend responsible for application logic and 16 REST endpoints." },
        { name: "MySQL persistence", detail: "Relational storage for application data." },
        { name: "AI integration", detail: "LLaMA 3.3 70B accessed through OpenRouter for AI-assisted workout generation." },
      ]}
      capabilities={[
        "AI-assisted workout generation.",
        "Fitness progress tracking and an interactive dashboard.",
        "JWT cookie-based authentication.",
        "Frontend and backend communicate through REST APIs.",
      ]}
      engineering={[
        "The application separates the Next.js client from the Spring Boot backend.",
        "Authentication uses JWT cookies rather than relying only on client-side state.",
        "AI capabilities are integrated through OpenRouter while the core application remains backed by a conventional REST API and MySQL.",
      ]}
      decisions={[
        { title: "Separate frontend and backend", detail: "Keeping the Next.js UI and Spring Boot API in distinct layers gives each side a clear responsibility and allows them to evolve independently." },
        { title: "Relational persistence", detail: "MySQL provides structured persistence for the application's core data." },
        { title: "AI as an integrated capability", detail: "The LLM integration supports workout generation while the rest of the product continues to use regular application services." },
      ]}
      nextStep="I would strengthen automated integration tests around authentication and API workflows, then add observability around AI requests so latency, failures, and model responses are easier to diagnose."
    />
  );
}
