import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://raoofnaushad.com"),
  title: "Raoof Naushad — AI Solutions Architect",
  description:
    "AI Solutions Architect with 8+ years designing enterprise-grade AI systems — secure LLM gateways, multi-agent platforms, Document Intelligence, and RAG. Lead architect for regulated, compliance-heavy AI.",
  keywords: [
    "AI Solutions Architect",
    "LLM Gateway",
    "Multi-Agent Systems",
    "RAG",
    "LangGraph",
    "MCP",
    "Raoof Naushad",
  ],
  authors: [{ name: "Raoof Naushad" }],
  openGraph: {
    title: "Raoof Naushad — AI Solutions Architect",
    description:
      "Building secure, agentic AI systems for regulated enterprises. 8+ years, patent-pending GenAI, multi-agent platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${display.variable} ${sans.variable} ${mono.variable} min-h-full flex flex-col antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
