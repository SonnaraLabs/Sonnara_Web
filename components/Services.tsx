"use client";

import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/content";
import { IconTile } from "./ui";

export default function Services() {
  const [openId, setOpenId] = useState<string | null>(services[0].id);

  return (
    <div className="flex flex-col gap-3">
      {services.map((s) => {
        const open = openId === s.id;
        return (
          <article key={s.id} className={`reveal rounded-3xl transition-colors ${open ? "bg-card" : "bg-card/60 hover:bg-card"}`}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`service-${s.id}`}
              onClick={() => setOpenId(open ? null : s.id)}
              className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 p-6 text-left"
            >
              <IconTile icon={s.icon} />
              <span>
                <span className="block text-xl tracking-[-0.02em] sm:text-2xl">{s.title}</span>
                <span className="mt-1 block text-[13px] text-muted">{s.tagline}</span>
              </span>
              <span
                aria-hidden="true"
                className={`relative grid size-10 place-items-center rounded-full border transition duration-500 ${
                  open ? "rotate-45 border-accent bg-accent text-[#050608]" : "border-line"
                }`}
              >
                <Plus className="size-[18px]" strokeWidth={1.7} />
              </span>
            </button>
            <div
              id={`service-${s.id}`}
              role="region"
              className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-6 sm:pl-[5.5rem]">
                  <p className="mb-4 text-sm leading-relaxed text-muted">{s.detail}</p>
                  <ul className="mb-5 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li key={it} className="rounded-full border border-line bg-panel px-3 py-1.5 text-xs">
                        {it}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/expertise/${s.id}/`} tabIndex={open ? undefined : -1} className="group inline-flex items-center gap-2 text-sm text-ink underline-offset-4 hover:underline">
                    See {s.title}
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
