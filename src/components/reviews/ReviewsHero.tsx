import Link from "next/link";
import { ArrowDown, Info } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";

const jumps = [
  { label: "Sample projects", href: "#projects" },
  { label: "Before and after", href: "#before-after" },
  { label: "Customer feedback", href: "#feedback" },
];

export function ReviewsHero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-navy text-white"
      aria-labelledby="reviews-heading"
    >
      <div
        aria-hidden
        className="absolute -right-32 -top-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-blue/30 blur-[120px]"
      />

      <div className="shell grid items-center gap-14 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-6">
          <p className="hero-in flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-orange">
            <span aria-hidden className="h-px w-9 bg-orange" />
            Reviews and projects
          </p>
          <h1
            id="reviews-heading"
            className="hero-in mt-5 text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            The kind of work and service we aim to be known for
          </h1>
          <p className="hero-in-delay mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Browse sample projects, compare before and after concepts, and read
            examples of the feedback we work to earn.
          </p>

          <ul className="hero-in-delay mt-8 flex flex-wrap gap-3">
            {jumps.map((j) => (
              <li key={j.href}>
                <Link
                  href={j.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-orange hover:bg-orange hover:text-navy"
                >
                  {j.label}
                  <ArrowDown aria-hidden className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>

          <p className="hero-in-delay mt-8 flex max-w-xl items-start gap-2.5 text-xs leading-relaxed text-white/60">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            ClearFlow is a fictional demonstration brand. Every project and
            piece of feedback on this page is sample content, not a real client
            job or review.
          </p>
        </div>

        {/* Staggered collage */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          <div className="space-y-4">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-white/5">
              <Photo
                image={images.projectKitchen}
                priority
                sizes="(min-width: 1024px) 270px, 50vw"
                className="h-full w-full"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-2xl bg-white/5">
              <Photo
                image={images.waterHeater}
                sizes="(min-width: 1024px) 270px, 50vw"
                className="h-full w-full"
              />
            </div>
          </div>
          <div className="space-y-4 pt-10">
            <div className="aspect-square overflow-hidden rounded-2xl bg-white/5">
              <Photo
                image={images.projectBathroom}
                priority
                sizes="(min-width: 1024px) 270px, 50vw"
                className="h-full w-full"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-white/5">
              <Photo
                image={images.projectInstall}
                sizes="(min-width: 1024px) 270px, 50vw"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
