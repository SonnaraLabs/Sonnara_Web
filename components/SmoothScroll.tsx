"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Site-wide motion driver:
 *  - Lenis inertial smooth scrolling (skipped for reduced-motion users)
 *  - parallax for any element with data-speed="0.1" (positive = slower than scroll)
 *  - scales [data-scroll-progress], the header progress bar
 */
let lenis: Lenis | null = null;

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.12, smoothWheel: true, anchors: { offset: -100 } });
    }
    const root = document.documentElement;
    let frame = 0;
    let last = "";
    const tick = (now: number) => {
      lenis?.raf(now);
      // Only do work when something moved; an idle page costs nothing.
      const max = root.scrollHeight - innerHeight;
      const key = `${scrollY}|${max}|${innerWidth}|${innerHeight}|${location.pathname}`;
      if (key !== last) {
        last = key;
        update(max);
      }
      frame = requestAnimationFrame(tick);
    };

    const update = (max: number) => {
      const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
      const layers = reduce ? [] : Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"));
      // Read every position first, then write, so the browser lays the page out once per frame.
      const boxes = layers.map((el) => el.parentElement!.getBoundingClientRect());
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      layers.forEach((el, i) => {
        const box = boxes[i];
        if (box.bottom < -300 || box.top > innerHeight + 300) return;
        const offset = box.top + box.height / 2 - innerHeight / 2;
        el.style.transform = `translate3d(0, ${(offset * (Number(el.dataset.speed) || 0)).toFixed(1)}px, 0)`;
      });
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // New page: start at the top (or at the hash target).
  useEffect(() => {
    if (location.hash) {
      // Deep link (e.g. /industries/#hospitality): glide to the section once the page has laid out.
      const id = decodeURIComponent(location.hash.slice(1));
      const glide = (immediate: boolean) => {
        const el = document.getElementById(id);
        if (!el) return;
        const y = el.getBoundingClientRect().top + scrollY - 100;
        if (Math.abs(el.getBoundingClientRect().top - 100) < 8) return;
        if (lenis) lenis.scrollTo(y, immediate ? { immediate: true, force: true } : { duration: 0.9, force: true });
        else scrollTo(0, y);
      };
      const t1 = setTimeout(() => glide(false), 300);
      const t2 = setTimeout(() => glide(false), 1700); // correct for late layout shifts
      // Never pull the page back once the visitor has started scrolling.
      const cancel = () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
      const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
      inputs.forEach((n) => addEventListener(n, cancel, { once: true, passive: true }));
      return () => {
        cancel();
        inputs.forEach((n) => removeEventListener(n, cancel));
      };
    }
    // Run after Next.js' own post-navigation scroll so the new page always opens at the top.
    const toTop = () => (lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0));
    toTop();
    const f = requestAnimationFrame(() => requestAnimationFrame(toTop));
    return () => cancelAnimationFrame(f);
  }, [pathname]);

  return null;
}
