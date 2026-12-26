import { Suspense } from "react";
import type { Metadata } from "next";
import { Inter, Newsreader, JetBrains_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-newsreader",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "NEET Atlas — Scholarly Study Index",
  description:
    "Free, ad-free, NCERT-grounded notes, formula sheets, and practice questions for NEET (UG).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${mono.variable}`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <Suspense fallback={<div className="h-16 border-b" style={{ borderColor: "var(--rule)" }} />}><Navbar /></Suspense>
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
          {children}
        </main>
        <footer
          className="border-t px-6 py-5"
          style={{ borderColor: "var(--rule)", color: "var(--ink-muted)" }}
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-serif-display text-sm" style={{ color: "var(--ink)" }}>
              NEET Atlas
            </span>
            <span>Edition I · Free &amp; ad-free study index · Zero login required</span>
          </div>
        </footer>
              <SiteFooter />
      </body>
    </html>
  );
}