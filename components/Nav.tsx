"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { site } from "@/lib/site";
import { PALETTE_EVENT } from "./CommandPalette";
import { ThemeToggle } from "./ThemeToggle";

const LINKS = [
  { href: "/#featured", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#timeline", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-5 sm:px-8" aria-label="Main">
        <Link href="/" className="mr-auto whitespace-nowrap font-semibold">
          {site.fullName}
        </Link>
        <ul className="mr-3 hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="py-2 text-muted hover:text-fg">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(PALETTE_EVENT))}
          className="grid size-10 place-items-center text-muted hover:text-fg"
          aria-label="Search the site"
          title="Search (Ctrl+K)"
        >
          <Search size={18} aria-hidden />
        </button>
        <ThemeToggle />
      </nav>
    </header>
  );
}
