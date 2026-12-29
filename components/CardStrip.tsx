"use client";

import { useEffect, useRef } from "react";

/**
 * Card row that glides left as the page scrolls down (desktop / fine pointer).
 * On touch devices it stays a native swipeable row.
 */
export default function CardStrip({ children, label }: { children: React.ReactNode; label: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const w = wrap.current!;
    const t = track.current!;
    const linked = matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let frame = 0;

    const loop = () => {
      const max = Math.max(0, t.scrollWidth - w.clientWidth);
      const size = Math.min(1, w.clientWidth / t.scrollWidth);
      let progress: number;
      if (linked) {
        // 0 when the row first enters the viewport (or at page top), 1 once it has scrolled well up.
        const top = w.getBoundingClientRect().top + scrollY;
        const start = Math.max(0, top - innerHeight);
        const end = top + w.offsetHeight * 0.6;
        const target = Math.min(1, Math.max(0, (scrollY - start) / Math.max(1, end - start)));
        current += (target - current) * 0.14; // ease toward target
        if (Math.abs(target - current) < 0.0005) current = target;
        t.style.transform = `translate3d(${(-current * max).toFixed(1)}px,0,0)`;
        progress = current;
      } else {
        progress = max > 0 ? w.scrollLeft / max : 0;
      }
      if (bar.current) {
        bar.current.style.width = `${size * 100}%`;
        bar.current.style.transform = `translateX(${(size > 0 ? (progress * (1 - size)) / size : 0) * 100}%)`;
      }
      frame = requestAnimationFrame(loop);
    };
    // Runs only while the row is near the screen.
    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(frame);
        if (e.isIntersecting) frame = requestAnimationFrame(loop);
      },
      { rootMargin: "150px 0px" }
    );
    io.observe(w);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div>
      <div
        ref={wrap}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="-mx-2 overflow-x-auto px-2 pb-2 [scrollbar-width:none] pointer-fine:overflow-hidden [&::-webkit-scrollbar]:hidden"
      >
        <div ref={track} className="flex w-max gap-4 will-change-transform" data-stagger="90">
          {children}
        </div>
      </div>
      <div className="relative mt-5 h-[3px] overflow-hidden rounded-full bg-line" aria-hidden="true">
        <span
          ref={bar}
          className="absolute inset-y-0 left-0 w-[30%] rounded-full bg-ink"
        />
      </div>
    </div>
  );
}
