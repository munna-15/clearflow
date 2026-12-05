import { ArrowDown, Info, Mail, Phone } from "lucide-react";
import { site } from "@/config/site";

export function ContactHero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-navy text-white"
      aria-labelledby="contact-heading"
    >
      <div
        aria-hidden
        className="absolute -right-32 -top-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-blue/30 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-24 -z-10 h-72 w-72 rounded-full bg-orange/10 blur-[110px]"
      />

      <div className="shell grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="hero-in flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-orange">
            <span aria-hidden className="h-px w-9 bg-orange" />
            Contact and free quote
          </p>
          <h1
            id="contact-heading"
            className="hero-in mt-5 text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            Tell us what is going on, and we will take it from there
          </h1>
          <p className="hero-in-delay mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Send a request and we will reply with the next step, or call if it
            cannot wait. Either way, you hear the options and the estimate
            before any work begins.
          </p>

          <div className="hero-in-delay mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#quote-form"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-8 py-4 font-bold text-navy shadow-lg shadow-orange/25 hover:brightness-95"
            >
              Request a Free Quote
              <ArrowDown aria-hidden className="h-4 w-4" />
            </a>
            <a
              href={site.phone.href}
              className="flex items-center justify-center gap-2 rounded-full border border-white/60 px-8 py-4 font-bold hover:bg-white/10"
            >
              <Phone aria-hidden className="h-4 w-4" />
              Call Now
            </a>
          </div>

          <p className="hero-in-delay mt-8 flex max-w-xl items-start gap-2.5 text-xs leading-relaxed text-white/60">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            ClearFlow is a fictional demonstration brand. The form on this page
            does not send your request to a real business.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">
              Prefer to talk?
            </p>
            <a
              href={site.phone.href}
              className="mt-3 flex items-center gap-3 font-display text-3xl font-extrabold tracking-tight hover:text-orange sm:text-4xl"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-orange text-navy">
                <Phone aria-hidden className="h-5 w-5" />
              </span>
              {site.phone.display}
            </a>
            <p className="mt-3 text-sm text-white/70">
              Sample emergency line. Demo content only.
            </p>

            <div className="mt-6 border-t border-white/15 pt-5">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 text-sm font-semibold hover:text-orange"
              >
                <Mail aria-hidden className="h-4 w-4 text-orange" />
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
