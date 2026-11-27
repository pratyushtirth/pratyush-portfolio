
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pratyush Tirth | Software Developer",
  description:
    "Portfolio of Pratyush Tirth — Software Developer building full-stack applications and AI-powered products.",
  keywords: [
    "Pratyush Tirth",
    "Software Developer",
    "Full Stack Developer",
    "Java",
    "Next.js",
    "AI Developer",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
