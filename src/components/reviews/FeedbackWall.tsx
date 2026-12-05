import { Info, Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { sampleFeedback } from "@/config/projects";

export function FeedbackWall() {
  const featured = sampleFeedback.find((f) => f.featured) ?? sampleFeedback[0];
  const others = sampleFeedback.filter((f) => f !== featured);

  return (
    <section
      id="feedback"
      className="scroll-mt-28 bg-mist py-20 lg:py-28"
      aria-labelledby="feedback-wall-heading"
    >
      <div className="shell">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-blue">
            <span aria-hidden className="h-px w-9 bg-blue" />
            Customer feedback
          </p>
          <h2
            id="feedback-wall-heading"
            className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
          >
            The experience we work to deliver
          </h2>
          <p className="mt-5 flex items-start gap-2.5 rounded-xl bg-white p-4 text-sm leading-relaxed text-muted">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            Illustrative demo content. These are written examples, not real
            customer reviews. No ratings, star scores, or review counts are
            claimed.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <figure className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy p-8 text-white sm:p-10">
              <Quote aria-hidden className="h-10 w-10 text-orange" />
              <blockquote className="mt-6 flex-1 text-balance font-display text-2xl font-bold leading-snug sm:text-[1.7rem]">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 border-t border-white/15 pt-5">
                <p className="font-bold">{featured.who}</p>
                <p className="mt-1 text-sm text-white/60">
                  {featured.topic} &middot; Sample feedback
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {others.map((f, i) => (
              <li key={f.who}>
                <Reveal delay={(i % 2) * 100} className="h-full">
                  <figure className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm">
                    <Quote aria-hidden className="h-6 w-6 text-orange" />
                    <blockquote className="mt-3 flex-1 leading-relaxed">
                      &ldquo;{f.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-5 border-t border-navy/10 pt-4">
                      <p className="text-sm font-bold">{f.who}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        {f.topic} &middot; Sample feedback
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
