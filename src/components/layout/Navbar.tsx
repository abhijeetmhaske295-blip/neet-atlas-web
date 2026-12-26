"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Index" },
  { href: "/subjects", label: "Subjects" },
  { href: "/lab", label: "Lab" },
  { href: "/practice", label: "Practice" },
  { href: "/mock-tests", label: "Mocks" },
  { href: "/notebook", label: "Notebook" },
  { href: "/login", label: "Sync" },
];

function subscribeTheme(cb: () => void) {
  window.addEventListener("neet-theme-change", cb);
  return () => window.removeEventListener("neet-theme-change", cb);
}

export default function Navbar() {
  const pathname = usePathname();
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => localStorage.getItem("neet_atlas_theme") === "dark",
    () => false
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function toggleTheme() {
    localStorage.setItem("neet_atlas_theme", dark ? "light" : "dark");
    window.dispatchEvent(new Event("neet-theme-change"));
  }

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--rule)",
        backgroundColor: "color-mix(in srgb, var(--bg) 94%, transparent)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link href="/" className="flex shrink-0 items-baseline gap-2">
          <span className="font-serif-display text-2xl font-semibold tracking-tight">
            NEET Atlas
          </span>
          <span className="hidden font-mono text-[11px] sm:inline" style={{ color: "var(--burgundy)" }}>
            Ed. 2026
          </span>
        </Link>

        <nav className="flex items-center gap-4 overflow-x-auto sm:gap-6" aria-label="Main navigation">
          {NAV_ITEMS.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className="relative shrink-0 py-5 text-sm font-medium transition-colors"
                style={{ color: active ? "var(--ink)" : "var(--ink-secondary)" }}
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
            className="ml-1 shrink-0 p-1.5 transition-opacity hover:opacity-70"
            style={{ color: "var(--ink-secondary)" }}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
