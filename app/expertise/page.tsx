import { ArrowRight, Check, Info } from "lucide-react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import Words from "@/components/Words";
import { CtaPanel, PageHero } from "@/components/blocks";
import { IconRow, panel } from "@/components/ui";
import { asset, srcSet } from "@/lib/asset";
import { services } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "Custom Software Development Services",
  description: "Microfinance and CRM software, AI workflows, hospital and hotel systems, payments, web platforms and support, all designed and built by one team.",
  path: "/expertise/",
});

export default function ExpertisePage() {
  return (
    <>
      <PageHero
        crumb="Expertise"
        title="One workshop. Every layer."
        lede="Design, code, AI, payments and servers under one roof, so the system you planned is the system you get."
        image="/images/infrastructure.webp"
        alt="Illustration of an application connected to a database, queue and monitoring"
      />

      {/* jump nav */}
      <nav aria-label="Services" className={`${panel} !py-6`}>
        <ul className="flex flex-wrap gap-2" data-stagger="60">
          {services.map((s) => (
            <li key={s.id} className="reveal">
              <Link
                href={`#${s.id}`}
                className="inline-flex items-center gap-3 rounded-full bg-card px-5 py-3 text-sm transition hover:bg-ink hover:text-panel"
              >
                <s.icon aria-hidden="true" className="size-[18px]" strokeWidth={1.7} />
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`${panel} scroll-mt-28`}>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <p className="reveal mb-6">
                <IconRow icon={s.icon} tag={s.short} />
              </p>
              <h2 className="text-[clamp(2.1rem,4.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.035em]">
                <Words text={s.title} />
              </h2>
              <p className="reveal mt-3 text-lg text-accent">{s.tagline}</p>
              <p className="reveal mt-6 text-[15px] leading-relaxed text-muted">{s.intro}</p>
              <p className="reveal mt-4 text-[15px] leading-relaxed text-muted">{s.detail}</p>
              {s.note && <p className="reveal mt-6 flex gap-3 rounded-2xl bg-card p-4 text-[13px] text-muted"><Info aria-hidden="true" className="size-[18px] shrink-0 text-ink" strokeWidth={1.7} />{s.note}</p>}
            </div>
            <figure className={`reveal-img relative min-h-[360px] overflow-hidden rounded-3xl ${i % 2 ? "lg:order-1" : ""}`}>
              <div data-speed="-0.1" className="absolute -inset-y-[15%] inset-x-0">
                <img src={asset(s.img)} srcSet={srcSet(s.img)} sizes="(min-width: 1024px) 60vw, 100vw" alt={s.alt} loading="lazy" className="size-full object-cover object-left" />
              </div>
            </figure>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3" data-stagger="100">
            <div className="reveal rounded-3xl bg-card p-6 sm:p-8">
              <p className="mb-5 text-[13px] text-muted">What we do</p>
              <ul className="space-y-2.5">
                {s.capabilities.map((c) => (
                  <li key={c} className="flex gap-3 text-[15px]">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal rounded-3xl bg-card p-6 sm:p-8">
              <p className="mb-5 text-[13px] text-muted">What you receive</p>
              <ul className="space-y-2.5">
                {s.deliverables.map((c) => (
                  <li key={c} className="flex gap-3 text-[15px]">
                    <Check aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal flex flex-col rounded-3xl bg-ink p-6 text-panel sm:p-8">
              <p className="mb-5 text-[13px] text-panel/75">Ideal for</p>
              <ul className="flex flex-wrap gap-2">
                {s.bestFor.map((c) => (
                  <li key={c} className="rounded-full border border-panel/20 px-3 py-1.5 text-[13px]">
                    {c}
                  </li>
                ))}
              </ul>
              <Link
                href={`/expertise/${s.id}/`}
                className="group mt-auto inline-flex items-center gap-2 pt-8 text-sm text-panel/80 hover:text-panel"
              >
                See {s.title}
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <CtaPanel title="One system. Every detail. Let’s begin." />
    </>
  );
}
