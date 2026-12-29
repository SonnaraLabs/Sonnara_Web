import { site } from "@/lib/seo";
import { Mark } from "./ui";

/** Full logo: mark, wordmark and tagline. `compact` is the header size. */
export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`inline-flex items-center ${compact ? "gap-2.5 sm:gap-3" : "gap-3"}`}>
      <Mark className={`${compact ? "h-9 sm:h-11" : "h-12"} w-auto shrink-0`} />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className={`font-logo font-bold tracking-[-0.04em] text-ink ${compact ? "text-[19px] sm:text-[23px]" : "text-[26px]"}`}>
          Sonnara <span className="text-accent">Labs</span>
        </span>
        <span className={`mt-1.5 text-muted ${compact ? "text-[10.5px] sm:text-[12px]" : "text-[13px]"}`}>{site.tagline}</span>
      </span>
    </span>
  );
}
