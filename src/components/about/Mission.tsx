import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { MissionSteps } from "@/components/about/MissionSteps";
import { mission } from "@/config/about";
import { site } from "@/config/site";

const HIGHLIGHT = "plain language";

function Statement({ text }: { text: string }) {
  const parts = text.split(HIGHLIGHT);
  if (parts.length !== 2) return <>{text}</>;
  return (
    <>
      {parts[0]}
      <span className="text-orange">{HIGHLIGHT}</span>
      {parts[1]}
    </>
  );
}

export function Mission() {
  return (
    <section
      className="relative isolate overflow-hidden bg-navy py-24 text-white lg:py-32"
      aria-labelledby="mission-heading"
    >
      {/* Blueprint grid, purely decorative */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden
        className="absolute -right-40 top-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-blue/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-32 -z-10 h-80 w-80 rounded-full bg-orange/10 blur-[110px]"
      />

      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-orange lg:col-span-3 lg:pt-3">
            <span
              aria-hidden
              className="mr-3 inline-block h-px w-9 bg-orange align-middle"
            />
            {mission.label}
          </p>

          <Reveal className="lg:col-span-9">
            <h2
              id="mission-heading"
              className="text-balance font-display text-3xl font-extrabold leading-[1.18] tracking-tight sm:text-4xl lg:text-[3.25rem]"
            >
              <Statement text={mission.statement} />
            </h2>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-white/55">
              {mission.supporting}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-white/15 pt-10 lg:mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">
                In practice
              </p>
              <p className="mt-2 font-display text-xl font-bold sm:text-2xl">
                Three promises you will notice on every call
              </p>
            </div>
            <Link
              href={site.quoteHref}
              className="inline-flex items-center gap-2 font-bold text-orange hover:underline"
            >
              Get a free quote <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>

          <MissionSteps />
        </div>
      </div>
    </section>
  );
}
