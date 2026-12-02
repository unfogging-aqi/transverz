import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";

import { SITE_CONFIG } from "../config/site";

const NAV_LINKS = [
  { href: "#product", label: "Product" },
  { href: "#second-brain", label: "Second Brain" },
  { href: "#deployment", label: "Connected & Air-Gap" },
  { href: "#privacy", label: "Privacy" },
  { href: "#use-cases", label: "Use Cases" },
];

export default function Navbar({ dark, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-default bg-bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2.5 group">
          <img
            src="./favicon.png"
            alt="Transverz logo"
            className="h-8 w-8 rounded-full shadow-sm transition-transform group-hover:scale-105"
          />
          <span className="text-lg font-semibold tracking-tight text-text-primary">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-default bg-bg-page text-text-secondary transition-colors hover:border-border-brand hover:text-text-brand"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#demo"
            className="hidden items-center gap-1.5 rounded-xl bg-bg-primary px-4 py-2 text-sm font-semibold text-text-inverse shadow-sm transition-colors hover:bg-bg-primary-hover sm:inline-flex"
          >
            Book a Demo
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-default text-text-secondary md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border-default bg-bg-surface px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-text-secondary hover:bg-bg-brand-surface hover:text-text-brand"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#demo"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-bg-primary px-4 py-2.5 text-sm font-semibold text-text-inverse"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
