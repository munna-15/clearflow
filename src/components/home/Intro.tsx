import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";

const points = [
  "You hear what we found, in plain language",
  "You get options, not a single take-it-or-leave-it price",
  "You decide before any work begins",
];

export function Intro() {
  return (
    <section
      className="bg-white py-20 lg:py-28"
      aria-labelledby="intro-heading"
    >
      <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-navy/5">
            <Photo
              image={images.about}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-full w-full"
            />
          </div>
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy">
            Illustrative team image
          </span>
        </div>

        <div className="lg:col-span-6">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue">
            Meet ClearFlow
          </p>
          <h2
            id="intro-heading"
            className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl"
          >
            A plumbing company built around clear communication
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Most people call a plumber on a bad day. We keep the visit simple:
            listen, diagnose, explain the options, and do the work you approve.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange text-navy">
                  <Check aria-hidden className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="font-medium">{p}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 font-bold text-blue"
          >
            More about ClearFlow <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
