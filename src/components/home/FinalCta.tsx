import Link from "next/link";
import { Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";
import { site } from "@/config/site";

export function FinalCta() {
  return (
    <section
      className="relative isolate overflow-hidden bg-navy py-24 text-white lg:py-32"
      aria-labelledby="cta-heading"
    >
      <div aria-hidden className="absolute inset-0 -z-20">
        <Photo
          image={images.emergency}
          sizes="100vw"
          className="h-full w-full"
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy/85" />

      <div className="shell text-center">
        <h2
          id="cta-heading"
          className="mx-auto max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        >
          Tell us what is going on with your plumbing
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
          Send a request or call. We explain the options and the price before
          anything starts.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={site.quoteHref}
            className="rounded-full bg-orange px-9 py-4 font-bold text-navy shadow-lg shadow-orange/25 hover:brightness-95"
          >
            Request a Free Quote
          </Link>
          <a
            href={site.phone.href}
            className="flex items-center justify-center gap-2 rounded-full border border-white/60 px-9 py-4 font-bold hover:bg-white/10"
          >
            <Phone aria-hidden className="h-4 w-4" />
            {site.phone.display}
          </a>
        </div>
        <p className="mt-6 text-xs text-white/55">
          Demo brand. Contact details are sample content.
        </p>
      </div>
    </section>
  );
}
