import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Services from "@/components/Services";
import CardStrip from "@/components/CardStrip";
import HeroVisual from "@/components/HeroVisual";
import Words from "@/components/Words";
import { CtaPanel, ExploreLink, Marquee, SectionHead } from "@/components/blocks";
import { IconRow, IconTile, O, card, panel, pillBtn } from "@/components/ui";
import { asset, srcSet } from "@/lib/asset";
import { disciplines, industries, process, services, values, work } from "@/lib/content";

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function Home() {
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section aria-labelledby="hero-title" className={`${panel} hero-in overflow-hidden !pt-32 lg:!pt-36`}>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(300px,400px)]">
          <div className="relative z-10">
            <p className="reveal mb-6 text-[13px] text-ink">Microfinance, CRM, hospital, hotel &amp; payment systems, with AI built in</p>
            <h1 id="hero-title" className="text-[clamp(2.7rem,6.2vw,5.6rem)] font-normal leading-[1.02] tracking-[-0.04em]">
              <span aria-hidden="true" className="reveal inline-block whitespace-nowrap">
                S<O />ftware,
              </span>
              <span className="sr-only">Software, </span>
              <br />
              <span className="font-light" aria-hidden="true">–</span>
              <Words text="Finely Crafted" delay={250} />
            </h1>
            <p className="reveal mt-8 max-w-md text-sm leading-relaxed text-ink [--d:500ms]">
              We build the serious systems that lenders, hospitals, hotels and growing companies run on, with a goldsmith’s
              attention to detail.
            </p>
            <div className="reveal mt-8 flex flex-wrap items-center gap-6 [--d:650ms]">
              <Link className={pillBtn} href="/contact/">
                Start a project
              </Link>
              <Link className="group inline-flex items-center gap-2 text-sm text-ink hover:text-ink" href="/expertise/">
                Explore our expertise
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <div className="reveal [--d:300ms]">
            <HeroVisual />
          </div>
        </div>

        {/* disciplines strip — glides left as you scroll */}
        <div className="mt-12 lg:mt-6">
          <CardStrip label="Sonnara Labs services">
            {services.map((s) => (
              <Link
                key={s.id}
                href={`/expertise/${s.id}/`}
                className={`reveal ${card} group flex w-[280px] shrink-0 flex-col gap-4 hover:-translate-y-1.5 hover:shadow-xl sm:w-[340px]`}
              >
                <IconRow icon={s.icon} tag={s.short} />
                <img src={asset(s.img)} srcSet={srcSet(s.img)} sizes="340px" alt="" loading="lazy" className="aspect-[16/8] w-full rounded-xl object-cover object-left" />
                <span className="text-2xl leading-tight tracking-[-0.02em]">{s.title}</span>
                <span className="text-sm leading-relaxed text-muted">{s.tagline}</span>
                <span className="mt-auto flex items-center gap-2 pt-2 text-[13px] text-ink">
                  Learn more <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </CardStrip>
        </div>
      </section>

      {/* ───────── ABOUT PREVIEW ───────── */}
      <section className={panel}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="reveal mb-5 text-[13px] text-muted">Who we are</p>
            <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] font-normal leading-[1.04] tracking-[-0.035em]">
              <Words text="Good software is a craft." />
            </h2>
          </div>
          <div className="reveal">
            <p className="mb-5 text-lg leading-relaxed sm:text-xl">
              Our name comes from sonara, the Swahili word for a goldsmith. We bring the same patience to software:
              understand the material, shape it carefully and finish it properly, so it does its job for years.
            </p>
            <ExploreLink href="/about/">More about Sonnara Labs</ExploreLink>
          </div>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <figure className="reveal-img relative min-h-[340px] overflow-hidden rounded-3xl">
            <div data-speed="-0.1" className="absolute -inset-y-[15%] inset-x-0">
              <img
                src={asset("/images/team_meeting.webp")} srcSet={srcSet("/images/team_meeting.webp")} sizes="(min-width: 1024px) 60vw, 100vw"
                alt="Team collaborating around a whiteboard in a modern office"
                loading="lazy"
                className="size-full object-cover"
              />
            </div>
          </figure>
          <div className="grid gap-4" data-stagger="100">
            {values.map((v) => (
              <div key={v.title} className={`reveal ${card} hover:translate-x-1`}>
                <IconTile icon={v.icon} />
                <h3 className="mt-5 text-2xl tracking-[-0.02em]">{v.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── EXPERTISE PREVIEW ───────── */}
      <section className={panel}>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="reveal mb-5 text-[13px] text-muted">Integrated expertise</p>
            <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] font-normal leading-[1.04] tracking-[-0.035em]">
              <Words text="One workshop." />
              <br />
              <span aria-hidden="true" className="reveal inline-block [--d:200ms]">
                <span className="font-light">–</span>Every layer,{" "}
                <span className="whitespace-nowrap">
                  d<O />ne well.
                </span>
              </span>
              <span className="sr-only">Every layer, done well.</span>
            </h2>
            <p className="reveal mt-6 max-w-md text-[15px] leading-relaxed text-muted">
              Design, code, AI, payments and servers under one roof. The people who plan your system are the ones who build
              it and look after it.
            </p>
            <div className="reveal mt-8">
              <ExploreLink href="/expertise/">Explore all expertise</ExploreLink>
            </div>
          </div>
          <Services />
        </div>
      </section>

      <Marquee items={disciplines} />

      {/* ───────── WORK PREVIEW ───────── */}
      <section className={panel}>
        <SectionHead
          label="What we make"
          title="Serious systems, easy to use."
          lede="A look at the kinds of software we build. Screens shown are illustrations with sample data."
          href="/work/"
          cta="See all work"
        />
        <div className="grid gap-4 md:grid-cols-2" data-stagger="120">
          {work.slice(0, 3).map((w) => (
            <Link
              key={w.title}
              href="/work/"
              className={`reveal group ${card} flex flex-col gap-4 ${w.wide ? "md:col-span-2" : ""}`}
            >
              <IconRow icon={w.icon} tag={w.kicker} />
              <span className={`relative block overflow-hidden rounded-2xl ${w.wide ? "aspect-[21/9]" : "aspect-[4/3]"}`}>
                <img
                  src={asset(w.img)} srcSet={srcSet(w.img)} sizes="(min-width: 1024px) 60vw, 100vw"
                  alt={w.alt}
                  loading="lazy"
                  className="size-full object-cover object-left transition duration-[1.2s] group-hover:scale-105"
                />
              </span>
              <span className="flex items-end justify-between gap-4">
                <span>
                  <span className="block text-2xl tracking-[-0.02em] sm:text-3xl">{w.title}</span>
                  <span className="mt-1 block text-[13px] text-muted">{w.tags}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-panel"
                >
                  <ArrowUpRight className="size-[18px]" strokeWidth={1.7} />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── APPROACH PREVIEW ───────── */}
      <section className={panel}>
        <SectionHead
          label="How we work"
          title="From rough idea to finished piece."
          lede="Five clear stages. You see real progress at each one, and you always know what comes next."
          href="/approach/"
          cta="See the process"
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" data-stagger="90">
          {process.map((p, i) => (
            <li key={p.title} className={`reveal ${card} group flex min-h-[230px] flex-col hover:-translate-y-1.5 hover:bg-accent-soft`}>
              <span className="flex items-center justify-between">
                <IconTile icon={p.icon} className="group-hover:bg-panel" />
                <span className="text-sm text-muted">{pad(i)}</span>
              </span>
              <span className="mt-5 h-px w-8 bg-ink/30 transition-all duration-500 group-hover:w-full group-hover:bg-accent" />
              <h3 className="mb-2 mt-8 text-3xl tracking-[-0.03em]">{p.title}</h3>
              <p className="text-[13px] leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── QUOTE ───────── */}
      <section aria-label="Philosophy" className="relative grid min-h-[75vh] place-items-center overflow-hidden rounded-[28px] p-8 text-white">
        <div data-speed="-0.2" className="absolute -inset-y-[20%] inset-x-0 -z-10">
          <img
            src={asset("/images/mountain_sunset.webp")} srcSet={srcSet("/images/mountain_sunset.webp")} sizes="(min-width: 1024px) 60vw, 100vw"
            alt="Mountain silhouettes beneath a glowing sunset sky"
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-black/35" />
        <blockquote className="max-w-4xl text-center">
          <p className="text-[clamp(2rem,5vw,4.2rem)] font-light leading-[1.08] tracking-[-0.035em]">
            <Words text="“Anyone can make it shine. The craft is in making it hold.”" />
          </p>
          <footer className="reveal mt-8 text-[13px] text-white/75 [--d:600ms]">Sonnara Labs. Software, finely crafted</footer>
        </blockquote>
      </section>

      {/* ───────── INDUSTRIES PREVIEW ───────── */}
      <section className={panel}>
        <SectionHead
          label="Who we build for"
          title="Different trades. The same care."
          lede="Every sector has its own rules, rush hours and headaches. We take the time to learn yours."
          href="/industries/"
          cta="Explore industries"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger="80">
          {industries.map((it) => (
            <Link
              key={it.id}
              href={`/industries/#${it.id}`}
              className={`reveal group ${card} relative overflow-hidden hover:-translate-y-1.5`}
            >
              <img
                src={asset(it.img)} srcSet={srcSet(it.img)} sizes="(min-width: 1024px) 60vw, 100vw"
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-left opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 opacity-0 transition duration-700 group-hover:opacity-100" />
              <span className="relative block transition-colors duration-500 group-hover:text-white">
                <IconTile icon={it.icon} className="group-hover:bg-white/20 group-hover:text-white" />
                <span className="mb-2 mt-9 block text-xl leading-snug tracking-[-0.02em]">{it.title}</span>
                <span className="block text-[13px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/80">
                  {it.text}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
