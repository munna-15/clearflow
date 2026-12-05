import Link from "next/link";
import { Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";
import { site } from "@/config/site";

export function ReviewsCta() {
  return (
    <section
      className="relative isolate overflow-hidden bg-navy py-20 text-white lg:py-28"
      aria-labelledby="reviews-cta-heading"
    >
      <div aria-hidden className="absolute inset-0 -z-20">
        <Photo
          image={images.projectInstall}
          sizes="100vw"
          className="h-full w-full"
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy/85" />

      <div className="shell text-center">
        <h2
          id="reviews-cta-heading"
          className="mx-auto max-w-3xl text-balance font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        >
          Have a project in mind? Let&rsquo;s talk it through
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
          Describe what you need and we will explain the options and the
          estimate before any work begins.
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
