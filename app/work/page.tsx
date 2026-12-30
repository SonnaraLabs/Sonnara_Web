import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { CtaPanel, Marquee, PageHero, SectionHead } from "@/components/blocks";
import { IconRow, card, panel } from "@/components/ui";
import { asset, srcSet } from "@/lib/asset";
import { formats, work } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "Business Systems We Build",
  description: "Loan management, CRM, AI workflows, payments, hospital, hotel, e-commerce and API projects: see the kinds of business software Sonnara Labs designs and builds.",
  path: "/work/",
});

// Full-width cards keep the two-column grid free of gaps.
const isWide = (i: number) => i === 0 || i === 3 || i === work.length - 1;

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumb="Work"
        title="Serious systems, easy to use."
        lede="A look at the kinds of software we build. Screens shown are illustrations with sample data."
        image="/images/loans.webp"
        alt="Illustration of a loan portfolio with repayment progress"
      />

      <section className={panel}>
        <SectionHead
          label="What we make"
          title="Nine kinds of system, made to measure."
          lede="Each one shows a type of project we take from first conversation to launch and support."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {work.map((w, i) => (
            <article
              key={w.title}
              className={`reveal group ${card} flex flex-col gap-5 ${isWide(i) ? "md:col-span-2" : ""}`}
            >
              <IconRow icon={w.icon} tag={w.kicker} />
              <div
                className={`reveal-img relative overflow-hidden rounded-2xl ${
                  isWide(i) ? "aspect-[4/3] sm:aspect-[21/9]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={asset(w.img)} srcSet={srcSet(w.img)} sizes="(min-width: 1024px) 60vw, 100vw"
                  alt={w.alt}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover object-left transition duration-[1.4s] group-hover:!scale-105"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl tracking-[-0.02em] sm:text-4xl">{w.title}</h2>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">{w.text}</p>
                </div>
                <span className="shrink-0 rounded-full border border-line px-4 py-2 text-xs text-muted">{w.tags}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Marquee items={["Microfinance", "CRM", "AI workflows", "Payments", "Hospitals", "Hotels", "ERP"]} />

      <section className={panel}>
        <SectionHead
          label="Things we build"
          title="If your business runs on it, we can build it."
          lede="From a single integration to a full management system, on one consistent foundation."
        />
        <ul className="flex flex-wrap gap-3" data-stagger="35">
          {formats.map((f) => (
            <li
              key={f}
              className="reveal cursor-default rounded-full border border-line px-5 py-3 text-[15px] transition hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-white"
            >
              {f}
            </li>
          ))}
        </ul>
        <div className="reveal mt-12 flex flex-col justify-between gap-6 rounded-3xl bg-card p-6 sm:flex-row sm:items-center sm:p-8">
          <p className="max-w-xl text-[15px] leading-relaxed text-muted">
            Client case studies will be published here once the clients concerned have approved them.
          </p>
          <Link href="/contact/" className="group inline-flex shrink-0 items-center gap-2 text-sm text-ink underline-offset-4 hover:underline">
            Ask about relevant work
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <CtaPanel title="Your system could be next." />
    </>
  );
}
