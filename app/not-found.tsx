import type { Metadata } from "next";
import { ExploreLink } from "@/components/blocks";
import { panel } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className={`${panel} hero-in !pt-40`}>
      <h1 className="reveal mb-6 text-[clamp(2.6rem,6.4vw,5.8rem)] leading-[1.02] tracking-[-0.04em]">This page isn’t here.</h1>
      <p className="reveal mb-8 text-[15px] text-muted">It may have moved. The homepage is a good place to start again.</p>
      <ExploreLink href="/">Go to the homepage</ExploreLink>
    </section>
  );
}
