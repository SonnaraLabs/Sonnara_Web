import { Check, Info, PackageCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CtaPanel, PageHero, SectionHead } from "@/components/blocks";
import { IconTile, card, panel } from "@/components/ui";
import { services } from "@/lib/content";
import { abs, breadcrumbs, pageMeta, site } from "@/lib/seo";
import { servicePages } from "@/lib/service-pages";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ service: s.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params;
  const { title, description } = servicePages[service];
  return pageMeta({ title, description, path: `/expertise/${service}/` });
}

export default async function ServicePage({ params }: Props) {
  const { service } = await params;
  const s = services.find((x) => x.id === service)!;
  const page = servicePages[service];
  const path = `/expertise/${s.id}/`;
  const others = services.filter((x) => x.id !== s.id);

  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Expertise", "/expertise/"], [s.title, path]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          serviceType: s.title,
          description: page.description,
          url: abs(path),
          provider: { "@id": abs("/#organization") },
          areaServed: ["Kenya", "East Africa", "Central Africa"],
          audience: { "@type": "BusinessAudience", name: s.bestFor.join(", ") },
        }}
      />
      <PageHero crumb={s.title} parent={["/expertise/", "Expertise"]} title={page.h1} lede={s.intro} image={s.img} alt={s.alt} />

      <section className={panel}>
        <SectionHead label={s.title} title={s.tagline} lede={s.detail} />
        <div className="grid gap-4 md:grid-cols-2" data-stagger="100">
          <div className={`reveal ${card} sm:p-8`}>
            <h2 className="mb-6 flex items-center gap-3 text-xl tracking-[-0.02em]"><IconTile icon={s.icon} />What we do</h2>
            <ul className="space-y-2.5">
              {s.capabilities.map((c) => (
                <li key={c} className="flex gap-3 text-[15px]">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className={`reveal ${card} sm:p-8`}>
            <h2 className="mb-6 flex items-center gap-3 text-xl tracking-[-0.02em]"><IconTile icon={PackageCheck} />What you receive</h2>
            <ul className="space-y-2.5">
              {s.deliverables.map((c) => (
                <li key={c} className="flex gap-3 text-[15px]">
                  <Check aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="reveal mt-8 text-[13px] text-muted">Ideal for</p>
        <ul className="mt-3 flex flex-wrap gap-2" data-stagger="50">
          {s.bestFor.map((c) => (
            <li key={c} className="reveal rounded-full border border-line px-4 py-2 text-sm">
              {c}
            </li>
          ))}
        </ul>
        {s.note && <p className="reveal mt-8 flex gap-3 rounded-2xl bg-card p-4 text-[13px] text-muted"><Info aria-hidden="true" className="size-[18px] shrink-0 text-ink" strokeWidth={1.7} />{s.note}</p>}
      </section>

      <section className={panel}>
        <SectionHead label="Questions" title="Good to know." lede={`What clients usually want to know before starting. If yours is missing, ask ${site.name} directly.`} />
        <div className="divide-y divide-line border-y border-line">
          {page.faqs.map((f) => (
            <div key={f.q} className="reveal grid gap-3 py-8 lg:grid-cols-2 lg:gap-16">
              <h3 className="text-xl leading-snug tracking-[-0.02em] sm:text-2xl">{f.q}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={panel}>
        <h2 className="reveal mb-8 text-3xl tracking-[-0.03em]">Works well with</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger="70">
          {others.map((o) => (
            <Link key={o.id} href={`/expertise/${o.id}/`} className={`reveal ${card} flex min-h-[170px] flex-col hover:-translate-y-1.5 hover:bg-accent-soft`}>
              <IconTile icon={o.icon} />
              <span className="mt-auto pt-8 text-lg leading-tight tracking-[-0.02em]">{o.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
