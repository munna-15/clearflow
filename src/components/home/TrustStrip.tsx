import { Building2, Clock, FileText, ShieldCheck } from "lucide-react";

const points = [
  {
    Icon: FileText,
    title: "Written estimates",
    body: "Approve the price before work starts.",
  },
  {
    Icon: ShieldCheck,
    title: "Tested before we leave",
    body: "Every connection is checked with you.",
  },
  {
    Icon: Clock,
    title: "Emergency line",
    body: "Sample 24-hour availability (demo).",
  },
  {
    Icon: Building2,
    title: "Homes and businesses",
    body: "Residential and light commercial work.",
  },
];

/**
 * Frosted-glass strip that straddles the bottom edge of the hero.
 * It is pulled up with a negative margin, so the hero needs matching
 * bottom padding (see Hero.tsx). White glass keeps the text readable over
 * both the dark photo and the white section below.
 */
export function TrustStrip() {
  return (
    <section
      aria-label="What to expect"
      className="relative z-20 -mt-28 sm:-mt-24 lg:-mt-14"
    >
      <div className="shell">
        <ul className="hero-in-delay grid grid-cols-2 overflow-hidden rounded-3xl border border-white/70 bg-white/95 shadow-2xl shadow-navy/20 ring-1 ring-navy/5 backdrop-blur-xl supports-[backdrop-filter]:bg-white/75 lg:grid-cols-4">
          {points.map(({ Icon, title, body }, i) => (
            <li
              key={title}
              className={`flex flex-col items-start gap-3 border-navy/10 p-5 sm:flex-row sm:items-center sm:gap-4 lg:px-7 lg:py-6 ${
                i >= 2 ? "border-t lg:border-t-0" : ""
              } ${i % 2 === 1 ? "border-l" : ""} ${i > 0 ? "lg:border-l" : ""}`}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-orange">
                <Icon aria-hidden className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display font-bold leading-snug text-navy">
                  {title}
                </p>
                <p className="mt-0.5 text-[13px] leading-snug text-navy/75 sm:text-sm">
                  {body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
