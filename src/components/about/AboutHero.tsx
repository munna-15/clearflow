import Link from "next/link";
import { Check, Info, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";
import { site } from "@/config/site";

export function AboutHero() {
  return (
    <section
      className="relative overflow-hidden bg-mist"
      aria-labelledby="about-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue/10 blur-[100px]"
      />

      <div className="shell relative grid items-center gap-14 py-16 lg:grid-cols-12 lg:gap-12 lg:py-28">
        <div className="lg:col-span-6">
          <p className="hero-in flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-blue">
            <span aria-hidden className="h-px w-9 bg-blue" />
            About ClearFlow
          </p>
          <h1
            id="about-heading"
            className="hero-in mt-5 text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            Plumbing you can understand,{" "}
            <span className="text-blue">
              from the first call to the final test
            </span>
          </h1>
          <p className="hero-in-delay mt-6 max-w-xl text-lg leading-relaxed text-muted">
            ClearFlow Plumbing serves Austin homes and businesses with repairs,
            installations, and emergency help. Our approach is simple: explain
            the problem, show the options, and let you decide.
          </p>

          <div className="hero-in-delay mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={site.quoteHref}
              className="rounded-full bg-orange px-8 py-4 text-center font-bold text-navy shadow-lg shadow-orange/25 hover:brightness-95"
            >
              Request a Free Quote
            </Link>
            <a
              href={site.phone.href}
              className="flex items-center justify-center gap-2 rounded-full border border-navy/25 px-8 py-4 font-bold hover:border-blue hover:text-blue"
            >
              <Phone aria-hidden className="h-4 w-4" />
              {site.phone.display}
            </a>
          </div>

          <p className="hero-in-delay mt-8 flex max-w-xl items-start gap-2.5 text-xs leading-relaxed text-muted">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            ClearFlow is a fictional demonstration brand. Company details, team,
            and imagery on this site are illustrative.
          </p>
        </div>

        <div className="relative lg:col-span-6">
          <span
            aria-hidden
            className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-[2rem] border-2 border-blue/25 sm:block"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-navy/5 shadow-2xl shadow-navy/15 lg:aspect-[6/7]">
            <Photo
              image={images.about}
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-full w-full"
            />
          </div>

          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur">
            Illustrative team image
          </span>

          <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xl sm:left-6 sm:right-auto sm:max-w-sm lg:-left-6">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange text-navy">
              <Check aria-hidden className="h-5 w-5" strokeWidth={3} />
            </span>
            <div>
              <p className="font-display font-bold leading-tight">
                Price explained before work begins
              </p>
              <p className="mt-0.5 text-sm text-muted">
                Our standard on every call
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
