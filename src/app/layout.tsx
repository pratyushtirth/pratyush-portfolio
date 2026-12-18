import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://pratyush-portfolio-rho.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Pratyush Tirth | Full-Stack Developer & AI Engineer", template: "%s | Pratyush Tirth" },
  description: "Pratyush Tirth is a software developer and MCA graduate building full-stack applications, backend systems, and practical AI-powered products.",
  applicationName: "Pratyush Tirth Portfolio",
  authors: [{ name: "Pratyush Tirth" }],
  creator: "Pratyush Tirth",
  keywords: ["Pratyush Tirth", "Full-Stack Developer", "Software Developer", "AI Engineer", "Java", "Spring Boot", "React", "Next.js", "TypeScript", "Agentic AI"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: siteUrl, title: "Pratyush Tirth | Full-Stack Developer & AI Engineer", description: "Explore the projects and work of Pratyush Tirth across full-stack development, backend engineering, and AI-powered applications.", siteName: "Pratyush Tirth Portfolio", locale: "en_IN" },
  twitter: { card: "summary", title: "Pratyush Tirth | Full-Stack Developer & AI Engineer", description: "Full-stack software developer building useful applications and practical AI-powered products." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = { themeColor: "#080a09", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (<html lang="en"><body>{children}</body></html>);
}
