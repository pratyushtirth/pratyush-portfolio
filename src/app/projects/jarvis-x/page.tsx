import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";

export const metadata: Metadata = {
  title: "JARVIS-X Case Study",
  description: "Technical overview of JARVIS-X, a tool-enabled AI desktop assistant built with Next.js, Express, and OpenRouter.",
};

export default function JarvisPage() {
  return (
    <ProjectCaseStudy
      number="02"
      title="JARVIS-X"
      category="AI · DESKTOP ASSISTANT"
      summary="A desktop-oriented AI assistant that combines conversational interaction with tool-based system actions. The project uses a Next.js frontend, an Express backend, OpenRouter integration, and dedicated system and file tool modules."
      visualImage="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85"
      visualAlt="Close-up of a technology circuit board, used as an illustrative AI assistant project visual"
      repository="https://github.com/pratyushtirth/JARVIS-X"
      stack={["Next.js", "Node.js", "Express.js", "OpenRouter", "System Tools", "File Tools", "JavaScript"]}
      architecture={[
        { name: "Next.js assistant interface", detail: "User-facing conversational interface running on port 3000." },
        { name: "Express backend", detail: "Backend API and orchestration layer running on port 5000." },
        { name: "OpenRouter integration", detail: "Connects the assistant to the selected language model." },
        { name: "Tool modules", detail: "Dedicated systemTools.js and fileTools.js modules for supported local actions." },
      ]}
      capabilities={[
        "Conversational interaction with contextual history.",
        "System tools for launching applications and retrieving system information.",
        "File tools for supported file-management tasks.",
        "LLM integration through OpenRouter.",
      ]}
      engineering={[
        "The frontend and backend run as separate applications with clearly separated responsibilities.",
        "System and file operations are grouped into dedicated tool modules.",
        "The assistant combines model responses with tool execution rather than treating every request as a text-only response.",
      ]}
      decisions={[
        { title: "Tool separation", detail: "Keeping system and file tools in dedicated modules makes the assistant easier to extend and keeps individual capabilities isolated from the conversational UI." },
        { title: "Backend orchestration", detail: "The Express backend acts as the bridge between the frontend, model integration, and available tools." },
        { title: "Context-aware interaction", detail: "Conversation history helps preserve context across follow-up requests." },
      ]}
      nextStep="I would add a permission and confirmation layer for sensitive system actions, stronger input validation for tool arguments, and structured logs for tool execution outcomes."
    />
  );
}
