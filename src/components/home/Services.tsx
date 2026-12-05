"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Droplets,
  Flame,
  Phone,
  Search,
  ShowerHead,
  Siren,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";
import { serviceDetails } from "@/config/home";
import { services, site } from "@/config/site";

const icons: Record<string, LucideIcon> = {
  "emergency-plumbing": Siren,
  "drain-cleaning": Waves,
  "water-heater": Flame,
  "leak-detection": Droplets,
  "sewer-line": Search,
  "bathroom-kitchen": ShowerHead,
};

export function Services() {
  const [activeId, setActiveId] = useState<string | null>(services[0].id);
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});

  function toggle(id: string) {
    const opening = activeId !== id;
    setActiveId(opening ? id : null);

    // When an upper row collapses, bring the newly opened row back into view.
    if (opening) {
      requestAnimationFrame(() => {
        const el = rowRefs.current[id];
        if (el && el.getBoundingClientRect().top < 80) {
          const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          el.scrollIntoView({
            block: "start",
            behavior: reduce ? "auto" : "smooth",
          });
        }
      });
    }
  }

  return (
    <section
      className="overflow-x-clip bg-mist py-20 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Intro (sticky on desktop) */}
        <div className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-blue">
              <span aria-hidden className="h-px w-9 bg-blue" />
              Our services
            </p>
            <h2
              id="services-heading"
              className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Start with the problem you have today
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Tap what is going on and see how we handle it.
            </p>

            <Link
              href="/services"
              className="mt-6 inline-flex items-center gap-2 whitespace-nowrap font-bold text-blue hover:underline"
            >
              See all services <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>

            <div className="mt-8 hidden rounded-2xl bg-navy p-6 text-white lg:block">
              <p className="font-display text-lg font-bold">
                Not sure which one fits?
              </p>
              <p className="mt-1 text-sm leading-relaxed text-white/70">
                Describe what you see and we will point you to the right fix.
              </p>
              <a
                href={site.phone.href}
                className="mt-4 inline-flex items-center gap-2 whitespace-nowrap font-bold text-orange hover:underline"
              >
                <Phone aria-hidden className="h-4 w-4" />
                {site.phone.display}
              </a>
            </div>
          </div>
        </div>

        {/* Accordion */}
        <ul className="min-w-0 space-y-3 lg:col-span-8">
          {services.map((s, i) => {
            const open = s.id === activeId;
            const detail = serviceDetails[s.id];
            const Icon = icons[s.id] ?? Droplets;

            return (
              <li key={s.id} className="min-w-0">
                <div
                  ref={(el) => {
                    rowRefs.current[s.id] = el;
                  }}
                  className={`scroll-mt-24 overflow-hidden rounded-2xl border bg-white transition-shadow ${
                    open
                      ? "border-navy shadow-lg shadow-navy/10"
                      : "border-navy/10 hover:border-blue/50"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`service-trigger-${s.id}`}
                      aria-expanded={open}
                      aria-controls={`service-panel-${s.id}`}
                      onClick={() => toggle(s.id)}
                      className="flex w-full items-center gap-4 p-4 text-left sm:p-5"
                    >
                      <span
                        aria-hidden
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-colors ${
                          open ? "bg-navy text-orange" : "bg-blue/10 text-blue"
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-bold tracking-[0.14em] text-muted">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="block font-display text-lg font-extrabold leading-snug sm:text-xl">
                          {s.title}
                        </span>
                        {!open && (
                          <span className="mt-1 line-clamp-2 block text-sm font-normal leading-relaxed text-muted">
                            {s.summary}
                          </span>
                        )}
                      </span>

                      <ChevronDown
                        aria-hidden
                        className={`h-5 w-5 shrink-0 text-blue transition-transform duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>

                  {open && (
                    <div
                      id={`service-panel-${s.id}`}
                      role="region"
                      aria-labelledby={`service-trigger-${s.id}`}
                      className="hero-in px-4 pb-5 sm:px-5 sm:pb-6"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-navy/5 sm:aspect-[2/1]">
                        <Photo
                          image={images[s.image]}
                          sizes="(min-width: 1024px) 600px, 100vw"
                          className="h-full w-full"
                        />
                      </div>

                      <p className="mt-5 leading-relaxed text-muted">
                        {detail.problem}
                      </p>

                      <p className="mt-4 rounded-xl bg-mist p-4 text-sm leading-relaxed">
                        <span className="font-bold">How we approach it: </span>
                        {detail.approach}
                      </p>

                      <p className="mt-6 font-display font-bold">
                        What is included
                      </p>
                      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                        {detail.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed"
                          >
                            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue/10 text-blue">
                              <Check
                                aria-hidden
                                className="h-3 w-3"
                                strokeWidth={3.5}
                              />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-col gap-3 border-t border-navy/10 pt-6 sm:flex-row sm:items-center">
                        <Link
                          href={`${site.quoteHref}?service=${s.id}`}
                          className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-orange px-7 py-3.5 text-base font-bold text-navy shadow-lg shadow-orange/25 hover:brightness-95"
                        >
                          Get a quote for this
                        </Link>
                        <Link
                          href={`/services#${s.id}`}
                          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-navy/25 px-7 py-3.5 text-base font-bold hover:border-blue hover:text-blue"
                        >
                          View details{" "}
                          <ArrowRight aria-hidden className="h-4 w-4" />
                        </Link>
                      </div>
                      <p className="mt-4 text-xs text-muted">
                        Free written estimate, approved by you before work
                        starts.
                      </p>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
