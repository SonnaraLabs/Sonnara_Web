"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/nav";
import { site } from "@/lib/seo";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { iconBtn } from "./ui";

// The logo already links home, so the desktop bar leaves "Home" out.
const barNav = nav.filter((l) => l.href !== "/");

const norm = (p: string) => (p.endsWith("/") ? p : p + "/");

export default function Header() {
  const pathname = norm(usePathname() || "/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const raised = scrolled || open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-3 z-50 -mb-[84px] h-[84px] px-3 sm:px-5">
      <div
        className={`relative mx-auto flex h-[72px] items-center justify-between gap-4 overflow-hidden rounded-[24px] px-4 transition-[margin,background-color,border-color,box-shadow] duration-300 sm:px-6 lg:px-8 ${
          raised
            ? "mt-0 border border-line bg-panel/95 shadow-[0_12px_32px_-20px_rgba(10,40,80,0.4)] backdrop-blur-md"
            : "mt-3 border border-transparent"
        }`}
      >
        {/* scroll progress */}
        <span
          aria-hidden="true"
          data-scroll-progress
          className={`absolute bottom-0 left-0 h-[2px] origin-left bg-accent transition-opacity ${raised ? "opacity-100" : "opacity-0"}`}
          style={{ width: "100%", transform: "scaleX(0)" }}
        />

        <Link href="/" aria-label="Sonnara Labs home" className="shrink-0 rounded-xl">
          <Logo compact />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 min-[1080px]:flex">
          {barNav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative rounded-full px-3.5 py-2 text-[15px] transition-colors ${
                isActive(l.href) ? "bg-card text-ink" : "text-ink hover:bg-card"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/contact/"
            className="group hidden h-10 items-center gap-3 rounded-full bg-ink pl-5 pr-4 text-sm text-panel transition-colors hover:bg-accent hover:text-[#050608] sm:inline-flex"
          >
            Start a project
            <svg
              viewBox="0 0 24 24"
              className="size-4 fill-none stroke-current stroke-[1.8] transition group-hover:rotate-45"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className={`${iconBtn} min-[1080px]:hidden`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`absolute h-px w-4 bg-current transition ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-px w-4 bg-current transition ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 rounded-[24px] border border-line bg-panel p-3 shadow-xl min-[1080px]:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col" data-stagger="40">
          {[...nav, { href: "/contact/", label: "Start a project" }].map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-baseline gap-4 rounded-2xl px-4 py-3 text-2xl tracking-tight hover:bg-card ${
                isActive(l.href) ? "text-accent" : ""
              }`}
            >
              <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </Link>
          ))}
        </nav>
        <a href={`mailto:${site.email}`} className="mt-2 block border-t border-line px-4 pb-2 pt-4 text-base text-ink">
          {site.email}
        </a>
      </div>
    </header>
  );
}
