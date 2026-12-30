"use client";

import { Moon, Sun } from "lucide-react";
import { iconBtn } from "./ui";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      localStorage.setItem("sl-theme", next);
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  };

  const svg = "absolute size-[18px] transition duration-500";

  return (
    <button className={iconBtn} type="button" onClick={toggle} aria-label="Toggle light and dark mode" title="Toggle theme">
      <Sun className={`icon-sun ${svg}`} strokeWidth={1.7} aria-hidden="true" />
      <Moon className={`icon-moon ${svg}`} strokeWidth={1.7} aria-hidden="true" />
    </button>
  );
}
