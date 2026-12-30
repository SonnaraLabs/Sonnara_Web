import type { LucideIcon } from "lucide-react";
import { gem, ring, viewBox } from "./mark-paths";

/** Shared Tailwind class recipes. */
export const panel = "relative rounded-[28px] bg-panel p-6 sm:p-10 lg:p-14 transition-colors";
export const card = "relative rounded-3xl bg-card p-6 transition-colors";
export const display =
  "font-normal tracking-[-0.035em] leading-[1.04] text-[clamp(2.1rem,4.6vw,3.9rem)] text-balance";
export const pillBtn =
  "inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm transition hover:bg-ink hover:text-panel";
export const iconBtn =
  "relative grid size-10 place-items-center rounded-full bg-card text-ink transition hover:bg-line";

/** Small grey label above headings, e.g. "Who we are". */
export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`reveal mb-5 text-[13px] text-muted ${className}`}>{children}</p>;
}

/** Line icon on a soft accent tile. Decoration: the words beside it carry the meaning. */
export function IconTile({ icon: Icon, className = "" }: { icon: LucideIcon; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid size-11 shrink-0 place-items-center rounded-[14px] bg-accent-soft text-ink transition-colors ${className}`}>
      <Icon className="size-[21px]" strokeWidth={1.7} />
    </span>
  );
}

/** Icon tile with a small label, used at the top of cards. */
export function IconRow({ icon, tag }: { icon: LucideIcon; tag?: string }) {
  return (
    <span className="flex items-center gap-3">
      <IconTile icon={icon} />
      {tag && <span className="text-[13px] text-muted">{tag}</span>}
    </span>
  );
}

/** Rounded pill standing in for an "o" inside display headings. */
export function O() {
  return (
    <span
      aria-hidden="true"
      className="mx-[0.03em] inline-block h-[0.6em] w-[1.25em] rounded-full border-[0.08em] border-current align-[-0.02em]"
    />
  );
}

/** Logo mark: the ring takes the accent colour, the gem follows the text colour, so it adapts to both themes. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={className}>
      <path d={ring} className="fill-accent" />
      <path d={gem} fill="currentColor" />
    </svg>
  );
}
