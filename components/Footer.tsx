import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";
import { panel } from "./ui";
import { services } from "@/lib/content";
import { nav } from "@/lib/nav";
import { site } from "@/lib/seo";

const linkCls = "w-fit text-[15px] text-ink transition-colors hover:text-accent";

export default function Footer() {
  const cols = [
    { title: "Explore", links: nav.map((n) => [n.href, n.label]) },
    { title: "Expertise", links: services.map((s) => [`/expertise/${s.id}/`, s.title]) },
  ];

  return (
    <footer className={`${panel} mt-3 overflow-hidden sm:mt-5`}>
      <div className="grid gap-x-8 gap-y-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1.3fr_1.1fr]">
        <div>
          <Link href="/" aria-label="Sonnara Labs home" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-muted">
            Microfinance, CRM, hospital, hotel and payment systems, and AI workflows, for organizations in Kenya and across East and Central Africa.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <p className="mb-1 text-[13px] text-muted">{col.title}</p>
            {col.links.map(([href, label]) => (
              <Link key={href} href={href} className={linkCls}>
                {label}
              </Link>
            ))}
          </div>
        ))}
        <div className="flex flex-col gap-3">
          <p className="mb-1 text-[13px] text-muted">Contact</p>
          <a href={`mailto:${site.email}`} className={`inline-flex items-center gap-2.5 ${linkCls}`}>
            <Mail aria-hidden="true" className="size-[17px]" strokeWidth={1.7} />
            {site.email}
          </a>
          <Link href="/contact/" className={`inline-flex items-center gap-2.5 ${linkCls}`}>
            <ArrowUpRight aria-hidden="true" className="size-[17px]" strokeWidth={1.7} />
            Start a project
          </Link>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap text-center font-logo text-[clamp(2.6rem,12.5vw,11.5rem)] font-bold leading-[0.8] tracking-[-0.05em] text-ink/[0.05]"
      >
        Sonnara Labs
      </p>
      <div className="flex flex-col justify-between gap-2 border-t border-line pt-6 text-[13px] text-muted sm:flex-row">
        <span>© {new Date().getFullYear()} Sonnara Labs. All rights reserved.</span>
        <span>Made with care. Built to last.</span>
      </div>
    </footer>
  );
}
