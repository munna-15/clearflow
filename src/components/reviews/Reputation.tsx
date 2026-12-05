import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { reputationSteps } from "@/config/projects";

export function Reputation() {
  return (
    <section
      className="bg-white py-20 lg:py-28"
      aria-labelledby="reputation-heading"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-blue">
            <span aria-hidden className="h-px w-9 bg-blue" />
            Our reputation
          </p>
          <h2
            id="reputation-heading"
            className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Reviews are earned, not written for you
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            This is how a real plumbing company would collect and show customer
            feedback, and where its verified reviews would appear on this page.
          </p>

          {/* Placeholder for real reviews */}
          <div className="mt-8 rounded-2xl border-2 border-dashed border-navy/20 bg-mist p-6">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-blue/10 text-blue">
              <Star aria-hidden className="h-5 w-5" />
            </span>
            <p className="mt-4 font-display font-bold">
              Your verified reviews would appear here
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Demo placeholder. A real company would connect its Google Business
              Profile or another verified review source.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {reputationSteps.map((s, i) => (
            <li key={s.title} className="border-t border-navy/10 last:border-b">
              <Reveal delay={i * 100}>
                <div className="grid gap-3 py-8 sm:grid-cols-[4.5rem_1fr] sm:gap-6">
                  <span
                    aria-hidden
                    className="font-display text-5xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-blue)]"
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-lg leading-relaxed text-muted">
                      {s.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
