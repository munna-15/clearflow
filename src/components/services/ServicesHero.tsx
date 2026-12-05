import Link from "next/link";
import { Check, ChevronRight, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { images } from "@/config/images";
import { site } from "@/config/site";

export function ServicesHero() {
  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-navy text-white"
        aria-labelledby="services-hero-heading"
      >
        <div
          aria-hidden
          className="absolute -right-32 -top-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-blue/30 blur-[120px]"
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -left-24 -z-10 h-72 w-72 rounded-full bg-orange/10 blur-[110px]"
        />
        <div aria-hidden className="grain-layer absolute inset-0 -z-10" />

        <div className="shell grid items-center gap-10 pb-12 pt-10 lg:grid-cols-12 lg:gap-14 lg:pb-20 lg:pt-14">
          {/* Copy */}
          <div className="min-w-0 lg:col-span-6">
            <nav aria-label="Breadcrumb" className="hero-in">
              <ol className="flex items-center gap-1.5 text-sm text-white/60">
                <li>
                  <Link href="/" className="hover:text-orange">
                    Home
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li aria-current="page" className="font-semibold text-white">
                  Services
                </li>
              </ol>
            </nav>

            <h1
              id="services-hero-heading"
              className="hero-in mt-6 text-balance font-display text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.5rem]"
            >
              Plumbing services for{" "}
              <span className="underline decoration-orange decoration-[4px] underline-offset-[8px] lg:decoration-[5px] lg:underline-offset-[10px]">
                the problem in front of you
              </span>
            </h1>

            <p className="hero-in-delay mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Emergency repairs, clogged drains, water heaters, hidden leaks,
              sewer lines, and remodel plumbing. Each one explained in plain
              language, with the estimate before the work.
            </p>

            <div className="hero-in-delay mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={site.quoteHref}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-orange px-8 py-4 text-base font-bold text-navy shadow-lg shadow-orange/30 hover:brightness-95"
              >
                Request a Free Quote
              </Link>
              <a
                href={site.phone.href}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/60 px-8 py-4 text-base font-bold hover:bg-white/10"
              >
                <Phone aria-hidden className="h-4 w-4" />
                {site.phone.display}
              </a>
            </div>

            <p className="hero-in-delay mt-6 flex items-center gap-2 text-sm text-white/75">
              <Check
                aria-hidden
                className="h-4 w-4 shrink-0 text-orange"
                strokeWidth={3}
              />
              Free written estimates, approved by you before work starts
            </p>
          </div>

          {/* Photo */}
          <div className="hero-in-delay relative min-w-0 lg:col-span-6">
            <span
              aria-hidden
              className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-[2rem] border-2 border-orange/40 sm:block"
            />
            <div className="relative h-60 overflow-hidden rounded-[2rem] bg-white/5 shadow-2xl shadow-black/30 sm:h-80 lg:aspect-[5/6] lg:h-auto">
              <Photo
                image={images.emergency}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-full w-full"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"
              />
            </div>

            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white py-3 pl-3 pr-5 text-navy shadow-xl sm:left-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange">
                <Check aria-hidden className="h-5 w-5" strokeWidth={3} />
              </span>
              <p className="font-display text-sm font-bold leading-tight sm:text-base">
                Price explained
                <br />
                before work begins
              </p>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider from="bg-navy" to="text-white" />
    </>
  );
}
