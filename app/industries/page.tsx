import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import Words from "@/components/Words";
import { CtaPanel, PageHero } from "@/components/blocks";
import { IconTile } from "@/components/ui";
import { asset, srcSet } from "@/lib/asset";
import { industries } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "Software for Lenders, Hospitals, Hotels & Retail",
  description: "Software for microfinance institutions, SACCOs, hospitals, hotels, forex bureaus, retailers and growing companies across East and Central Africa.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumb="Industries"
        title="Different trades. The same care."
        lede="Every sector has its own rules, rush hours and headaches. We take the time to learn yours."
        image="/images/aerial_city.webp"
        alt="Aerial view of a city at sunset"
      />

      {industries.map((it, i) => (
        <section key={it.id} id={it.id} className="group relative scroll-mt-28 overflow-hidden rounded-[28px] bg-panel">
          <div className="grid lg:grid-cols-2">
            <figure className={`reveal-img relative min-h-[320px] overflow-hidden lg:min-h-[520px] ${i % 2 ? "lg:order-2" : ""}`}>
              <div data-speed="-0.1" className="absolute -inset-y-[15%] inset-x-0">
                <img src={asset(it.img)} srcSet={srcSet(it.img)} sizes="(min-width: 1024px) 60vw, 100vw" alt={it.alt} loading="lazy" className="size-full object-cover object-left" />
              </div>
            </figure>
            <div className="flex flex-col p-6 sm:p-10 lg:p-14">
              <span className="reveal mb-6">
                <IconTile icon={it.icon} />
              </span>
              <h2 className="text-[clamp(2rem,3.6vw,3.2rem)] font-normal leading-[1.05] tracking-[-0.035em]">
                <Words text={it.title} />
              </h2>
              <p className="reveal mt-6 border-l-2 border-accent pl-4 text-xl leading-snug tracking-[-0.01em]">
                {it.challenge}
              </p>
              <p className="reveal mt-6 text-[15px] leading-relaxed text-muted">{it.text}</p>
              <ul className="mt-8 grid gap-2 sm:grid-cols-2" data-stagger="70">
                {it.work.map((w) => (
                  <li key={w} className="reveal flex items-center gap-3 rounded-2xl bg-card px-4 py-3 text-sm">
                    <Check aria-hidden="true" className="size-[18px] shrink-0 text-accent" />
                    {w}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact/"
                className="reveal group/link mt-auto inline-flex items-center gap-2 pt-10 text-sm text-ink hover:text-ink"
              >
                Talk to us about your project
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition group-hover/link:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <CtaPanel title="Whatever your trade, let’s make it run better." />
    </>
  );
}
