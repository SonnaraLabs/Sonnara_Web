import { Check, MessageCircleQuestionMark, PackageCheck } from "lucide-react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Words from "@/components/Words";
import { CtaPanel, PageHero, SectionHead } from "@/components/blocks";
import { IconRow, IconTile, card, panel } from "@/components/ui";
import { differences, process } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "How We Build Software, Step by Step",
  description: "Listen, design, build, launch, refine. Five clear stages with regular demos, an agreed scope and support after your system goes live.",
  path: "/approach/",
});

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function ApproachPage() {
  return (
    <>
      <PageHero
        crumb="Approach"
        title="From rough idea to finished piece."
        lede="Five stages, each with something real to show for it. No surprises on scope, time or cost."
        image="/images/code.webp"
        alt="Illustration of payment code in an editor"
      />

      {/* stage overview */}
      <section className={`${panel} !py-8`}>
        <ol className="grid grid-cols-5 gap-1.5 sm:gap-2" data-stagger="80">
          {process.map((p, i) => (
            <li key={p.title} className="reveal">
              <a href={`#stage-${i + 1}`} className="group block rounded-2xl bg-card px-1 py-3 text-center transition hover:bg-ink hover:text-panel sm:p-5">
                <p.icon aria-hidden="true" className="mx-auto size-5 sm:size-6" strokeWidth={1.6} />
                <span className="mt-2 block text-[13px] sm:text-xl">{p.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {process.map((p, i) => (
        <section key={p.title} id={`stage-${i + 1}`} className={`${panel} scroll-mt-28`}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="reveal mb-4 text-[13px] text-muted">
                Stage {pad(i)} of {pad(process.length - 1)}
              </p>
              <div className="flex items-end gap-5">
                <span className="reveal text-[clamp(4rem,10vw,9rem)] font-extralight leading-[0.8] tracking-[-0.06em] text-accent">
                  {pad(i)}
                </span>
                <h2 className="pb-1 text-[clamp(2.4rem,5vw,4.4rem)] font-normal leading-none tracking-[-0.04em]">
                  <Words text={p.title} />
                </h2>
              </div>
              <p className="reveal mt-8 text-lg leading-relaxed">{p.text}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2" data-stagger="100">
              <div className={`reveal ${card} sm:p-8`}>
                <p className="mb-6"><IconRow icon={MessageCircleQuestionMark} tag="Questions we answer" /></p>
                <ul className="space-y-4">
                  {p.questions.map((q) => (
                    <li key={q} className="text-xl leading-snug tracking-[-0.01em]">
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`reveal ${card} sm:p-8`}>
                <p className="mb-6"><IconRow icon={PackageCheck} tag="What comes out of it" /></p>
                <ul className="space-y-3">
                  {p.outputs.map((o) => (
                    <li key={o} className="flex gap-3 text-[15px]">
                      <Check aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-accent" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="reveal relative h-2 overflow-hidden rounded-full bg-card sm:col-span-2">
                <span
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-blue-600"
                  style={{ width: `${((i + 1) / process.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className={panel}>
        <SectionHead
          label="Principles throughout"
          title="The same standards at every stage."
          lede="These four habits shape every decision, from the first sketch to the latest update."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger="90">
          {differences.map((d) => (
            <div key={d.title} className={`reveal ${card} min-h-[240px] hover:-translate-y-1.5 hover:bg-accent-soft`}>
              <IconTile icon={d.icon} />
              <h3 className="mt-10 text-xl tracking-[-0.02em]">{d.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaPanel title="Let’s start by listening." />
    </>
  );
}
