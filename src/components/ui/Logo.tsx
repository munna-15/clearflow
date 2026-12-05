import { brand } from "@/config/brand";

type LogoProps = {
  /** Use on dark or photo backgrounds. */
  light?: boolean;
  className?: string;
};

/**
 * Colors come from the theme (set in src/config/brand.ts), so a rebrand
 * recolors the mark automatically. To use a client's own logo, replace the
 * shapes inside this <svg>.
 */
export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden>
      <rect width="40" height="40" rx="11" className="fill-blue" />
      <path
        d="M20 7C20 7 11.5 16.5 11.5 23a8.5 8.5 0 0 0 17 0C28.5 16.5 20 7 20 7Z"
        className="fill-white"
      />
      <path
        d="M14 24.5q3-2.6 6 0t6 0"
        className="stroke-orange"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ light = false, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.6rem] font-extrabold tracking-tight ${
            light ? "text-white" : "text-navy"
          }`}
        >
          {brand.name.first}
        </span>
        <span
          className={`mt-1 text-[0.68rem] font-bold uppercase tracking-[0.32em] ${
            light ? "text-white/75" : "text-muted"
          }`}
        >
          {brand.name.second}
        </span>
      </span>
    </span>
  );
}
