import Link from "next/link";
import { Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";
import { site } from "@/config/site";

export function AboutCta() {
  return (
    <section
      className="relative isolate overflow-hidden bg-navy py-20 text-white lg:py-28"
      aria-labelledby="about-cta-heading"
    >
      <div aria-hidden className="absolute inset-0 -z-20">
        <Photo image={images.about} sizes="100vw" className="h-full w-full" />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/70"
      />

      <div className="shell grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h2
            id="about-cta-heading"
            className="text-balance font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            Ready to talk through your plumbing project?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            Describe what is going on and we will explain the options and the
            estimate before any work begins.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={site.quoteHref}
              className="rounded-full bg-orange px-8 py-4 text-center font-bold text-navy shadow-lg shadow-orange/25 hover:brightness-95"
            >
              Request a Free Quote
            </Link>
            <a
              href={site.phone.href}
              className="flex items-center justify-center gap-2 rounded-full border border-white/60 px-8 py-4 font-bold hover:bg-white/10"
            >
              <Phone aria-hidden className="h-4 w-4" />
              {site.phone.display}
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-white/20 bg-white/10 p-7 backdrop-blur-md lg:col-span-5">
          <p className="font-display text-lg font-bold">Business hours</p>
          <p className="text-xs text-white/60">
            Sample information for this demo
          </p>
          <dl className="mt-5 divide-y divide-white/15 text-sm">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 py-3">
                <dt className="text-white/75">{h.days}</dt>
                <dd className="text-right font-semibold">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
