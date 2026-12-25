"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Index" },
  { href: "/subjects", label: "Subjects" },
  { href: "/practice", label: "Practice" },
  { href: "/mock-tests", label: "Mocks" },
  { href: "/notebook", label: "Notebook" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("neet_atlas_theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("neet_atlas_theme", next ? "dark" : "light");
  }

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--rule)",
        backgroundColor: "color-mix(in srgb, var(--bg) 94%, transparent)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex items-baseline gap-2.5">
          <span className="font-serif-display text-2xl font-semibold tracking-tight">
            NEET Atlas
          </span>
          <span
            className="hidden font-mono text-[11px] sm:inline"
            style={{ color: "var(--burgundy)" }}
          >
            Ed. 2026
          </span>
        </Link>

        <nav className="flex items-center gap-6" aria-label="Main navigation">
          {NAV_ITEMS.map(({ href, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className="relative py-5 text-sm font-medium transition-colors"
                style={{
                  color: active ? "var(--ink)" : "var(--ink-secondary)",
                }}
              >
                {label}
                {active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: "var(--burgundy)" }}
                  />
                )}
              </Link>
            );
          })}

          <button
            onClick={toggleTheme}
            aria-label="Toggle reading theme"
            className="ml-2 p-1.5 transition-opacity hover:opacity-70"
            style={{ color: "var(--ink-secondary)" }}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}