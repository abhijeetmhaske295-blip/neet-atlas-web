import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "NEET Atlas — Offline-First NEET (UG) Study Platform",
  description: "Free, ad-free, NCERT-grounded notes, cheat sheets, and practice questions for NEET (UG).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">{children}</main>
        <footer className="border-t px-5 py-4 text-center text-xs" style={{ borderColor: "var(--border)", color: "var(--ink-muted)" }}>
          NEET Atlas · Free &amp; ad-free final-year project build
        </footer>
      </body>
    </html>
  );
}