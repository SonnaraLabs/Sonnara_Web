import { Mark } from "./ui";

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-3">
      <Mark className="h-11 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="font-logo text-2xl font-bold tracking-[-0.04em]">
          Sonnara <span className="text-accent">Labs</span>
        </span>
        <span className="mt-1.5 text-[12px] text-muted">Software, finely crafted</span>
      </span>
    </span>
  );
}
