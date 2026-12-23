"use client";

import { Moon, Sun } from "lucide-react";

// Both icons are rendered and CSS shows the right one, so the server HTML is correct for every visitor.
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: the choice lasts for this page */
    }
  };
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark" title="Light or dark" className="theme-toggle grid size-10 place-items-center text-muted hover:text-fg">
      <Sun size={18} className="sun" aria-hidden />
      <Moon size={18} className="moon" aria-hidden />
    </button>
  );
}
