import Link from "next/link";
import { Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";
import { site } from "@/config/site";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-9rem)] flex-col overflow-hidden bg-navy text-white sm:min-h-[calc(100svh-7rem)] lg:min-h-[calc(100svh-4rem)]">
      {/* Full-bleed photograph */}
      <div className="absolute inset-0 -z-20">
        <Photo
          image={images.hero}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-[68%_center]"
        />
      </div>

      {/* Readability overlays */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/5 lg:via-navy/50"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/80 via-transparent to-navy/40"
      />

      {/* Bottom padding leaves room for the trust strip that overlaps the hero edge */}
      <div className="shell relative flex flex-1 flex-col justify-center pb-44 pt-40 sm:pb-36 lg:pb-28 lg:pt-44">
        <div className="max-w-2xl">
          <h1 className="hero-in max-w-2xl text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Plumbing Problems Fixed, With the Price Explained First
          </h1>

          <p className="hero-in-delay mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            From a slow drain to a burst pipe, a ClearFlow technician finds the
            cause, shows you the options, and gives you a clear estimate before
            any work begins.
          </p>

          <div className="hero-in-delay mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={site.quoteHref}
              className="rounded-full bg-orange px-8 py-4 text-center font-bold text-navy shadow-lg shadow-orange/25 hover:brightness-95"
            >
              Get a Free Quote
            </Link>

            <a
              href={site.phone.href}
              className="flex items-center justify-center gap-2 rounded-full border border-white/60 px-8 py-4 font-bold hover:bg-white/10"
            >
              <Phone aria-hidden className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
