import { CircleQuestionMark, Search, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Words from "@/components/Words";
import { CtaPanel, PageHero, SectionHead } from "@/components/blocks";
import { IconRow, IconTile, Mark, card, panel } from "@/components/ui";
import { asset, srcSet } from "@/lib/asset";
import { differences, values } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "About Sonnara Labs, a Software Studio in East Africa",
  description: "Sonnara Labs is an independent software studio named after the Swahili word for goldsmith. See how we think, what we value and who builds your system.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        title="We make software the way goldsmiths make rings."
        lede="Sonnara Labs is an independent software studio. We design, build and look after core systems, from microfinance and CRM to hospitals, hotels and AI workflows, for organizations across East and Central Africa."
        image="/images/team_meeting.webp"
        alt="Team collaborating around a whiteboard in a modern office"
      />

      {/* Story */}
      <section className={panel}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="reveal mb-5 text-[13px] text-muted">Our story</p>
            <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] font-normal leading-[1.04] tracking-[-0.035em]">
              <Words text="Named after the goldsmith." />
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed sm:text-xl" data-stagger="120">
            <p className="reveal">In Swahili, a sonara is a goldsmith: someone who turns raw material into something precise, useful and lasting.</p>
            <p className="reveal text-muted">
              Too much business software is the opposite. It is rushed out, hard to use and abandoned after launch, and
              the people who depend on it are left to work around its faults.
            </p>
            <p className="reveal text-muted">
              Sonnara Labs exists to do it properly. We learn how your business runs, design something that fits it,
              build it with proven tools and stay around to keep it in good shape.
            </p>
            <p className="reveal">Our logo says the same thing: a ring, set with a pair of code brackets.</p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className={panel}>
        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <figure className="reveal-img relative min-h-[420px] overflow-hidden rounded-3xl">
            <div data-speed="-0.12" className="absolute -inset-y-[15%] inset-x-0">
              <img src={asset("/images/glass_tower.webp")} srcSet={srcSet("/images/glass_tower.webp")} sizes="(min-width: 1024px) 60vw, 100vw" alt="Glass office tower reflecting clouds" className="size-full object-cover" />
            </div>
          </figure>
          <div className={`reveal ${card} flex flex-col sm:p-10`}>
            <IconRow icon={Search} tag="How we think" />
            <h2 className="mt-8 text-3xl leading-snug tracking-[-0.025em] sm:text-4xl">
              The real problem is often one step behind the request.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              So we begin with questions. A few good ones early on can save months of building the wrong thing.
            </p>
            <ul className="mt-auto divide-y divide-line border-t border-line pt-2" data-stagger="80">
              {[
                "What takes too long today?",
                "Where do mistakes happen?",
                "What do managers need to see?",
                "What would make the day easier?",
              ].map((q) => (
                <li key={q} className="reveal flex items-center gap-3 py-4 text-[15px]">
                  <CircleQuestionMark aria-hidden="true" className="size-[18px] shrink-0 text-accent" strokeWidth={1.7} /> {q}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={panel}>
        <SectionHead label="What we stand for" title="Work with care. Speak plainly. Build to last." />
        <div className="grid gap-4 md:grid-cols-3" data-stagger="120">
          {values.map((v) => (
            <div key={v.title} className={`reveal ${card} min-h-[280px] hover:-translate-y-1.5 hover:bg-accent-soft sm:p-8`}>
              <IconTile icon={v.icon} />
              <h3 className="mt-16 text-3xl tracking-[-0.03em]">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className={panel}>
        <SectionHead
          label="Why Sonnara Labs"
          title="Small studio. Serious standards."
          lede="You deal directly with the people doing the work, from the first call to long after launch."
        />
        <div className="divide-y divide-line border-y border-line">
          {differences.map((d) => (
            <div key={d.title} className="reveal group grid gap-4 py-8 transition sm:grid-cols-[6rem_1fr_1.2fr] sm:items-center">
              <IconTile icon={d.icon} />
              <h3 className="text-2xl tracking-[-0.02em] transition group-hover:translate-x-2 sm:text-3xl">{d.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className={panel}>
        <SectionHead label="Leadership" title="You talk to the maker." />
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className={`reveal ${card} flex flex-col gap-8 sm:flex-row sm:items-center sm:p-10`}>
            <div
              aria-hidden="true"
              className="grid size-32 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-blue-600 text-4xl text-white shadow-[0_20px_50px_-20px_var(--accent)]"
            >
              <Mark className="h-20 w-auto text-white [&_.fill-accent]:fill-white" />
            </div>
            <div>
              <p className="text-[13px] text-muted">Founder &amp; lead developer</p>
              <h3 className="mt-2 text-4xl tracking-[-0.03em]">Lumasia</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Full-stack developer working across interface design, backend systems, payments and infrastructure.
              </p>
            </div>
          </div>
          <div className={`reveal ${card} flex flex-col justify-between sm:p-10`}>
            <IconRow icon={UsersRound} tag="Our model" />
            <p className="mt-10 text-xl leading-relaxed tracking-[-0.01em]">
              We keep the core team small and bring in trusted specialists when a project needs them. You get the right
              skills without paying for layers you never meet.
            </p>
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
