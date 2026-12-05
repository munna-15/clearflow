import { Quote } from "lucide-react";
import { feedback } from "@/config/home";

export function Feedback() {
  return (
    <section
      className="bg-mist py-20 lg:py-28"
      aria-labelledby="feedback-heading"
    >
      <div className="shell">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue">
            Customer feedback
          </p>
          <h2
            id="feedback-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            The kind of experience we aim to deliver
          </h2>
          <p className="mt-5 rounded-md border-l-4 border-orange bg-white px-4 py-3 text-sm leading-relaxed text-muted">
            Illustrative demo content. These are written examples, not real
            customer reviews, and no ratings or review counts are claimed.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {feedback.map((f) => (
            <figure
              key={f.who}
              className="flex flex-col rounded-2xl bg-white p-8 shadow-sm"
            >
              <Quote aria-hidden className="h-8 w-8 text-orange" />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed">
                &ldquo;{f.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-navy/10 pt-4">
                <p className="text-sm font-bold">{f.who}</p>
                <p className="mt-1 text-xs text-muted">
                  {f.topic} &middot; Sample feedback
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
