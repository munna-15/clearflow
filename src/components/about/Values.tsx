"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Ban, Check } from "lucide-react";
import { values } from "@/config/about";
import { site } from "@/config/site";

/**
 * Scroll-spotlight: the value crossing the middle of the viewport is active.
 * The sticky panel on the left follows it, and the others dim on desktop.
 * All text is always present in the DOM, so nothing is hidden from readers
 * or search engines, and there is no content flash on load.
 */
export function Values() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="bg-white py-24 lg:py-32"
      aria-labelledby="values-heading"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Sticky guide */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-blue">
              <span aria-hidden className="h-px w-9 bg-blue" />
              What we value
            </p>
            <h2
              id="values-heading"
              className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Four principles, and what they mean on the job
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              Anyone can list values. Here is what each one looks like in your
              home, and what we will not do.
            </p>

            {/* Big numeral (desktop) */}
            <p
              key={active}
              aria-hidden
              className="hero-in mt-10 hidden font-display text-[9rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:2px_var(--color-blue)] lg:block"
            >
              0{active + 1}
            </p>

            {/* Progress list (desktop) */}
            <nav aria-label="Values" className="mt-6 hidden lg:block">
              <ol>
                {values.map((v, i) => {
                  const isActive = i === active;
                  return (
                    <li
                      key={v.id}
                      className={`border-l-2 transition-colors duration-300 motion-reduce:transition-none ${
                        i <= active ? "border-orange" : "border-navy/10"
                      }`}
                    >
                      <a
                        href={`#value-${v.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`block py-2 pl-5 font-display text-lg font-bold transition-colors motion-reduce:transition-none ${
                          isActive ? "text-navy" : "text-muted hover:text-blue"
                        }`}
                      >
                        {v.title}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <Link
              href={site.quoteHref}
              className="mt-8 inline-flex items-center gap-2 font-bold text-blue hover:underline"
            >
              Talk to us about your project{" "}
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Value chapters */}
        <div className="lg:col-span-7">
          {values.map((v, i) => {
            const isActive = i === active;
            const { Icon } = v;
            return (
              <article
                key={v.id}
                id={`value-${v.id}`}
                data-index={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className={`scroll-mt-36 border-t border-navy/10 py-12 transition-opacity duration-500 last:border-b motion-reduce:transition-none lg:flex lg:min-h-[64vh] lg:flex-col lg:justify-center ${
                  isActive ? "lg:opacity-100" : "lg:opacity-40"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-full transition-colors duration-500 motion-reduce:transition-none ${
                      isActive ? "bg-blue text-white" : "bg-blue/10 text-blue"
                    }`}
                  >
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue">
                    0{i + 1} &middot; {v.title}
                  </p>
                </div>

                <h3 className="mt-6 text-balance font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl">
                  {v.headline}
                </h3>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
                  {v.body}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-mist p-6">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-blue">
                      <Check aria-hidden className="h-4 w-4" strokeWidth={3} />
                      On the job
                    </p>
                    <p className="mt-3 text-sm leading-relaxed">{v.onTheJob}</p>
                  </div>
                  <div className="rounded-2xl border border-navy/15 p-6">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-orange">
                      <Ban aria-hidden className="h-4 w-4" />
                      We will not
                    </p>
                    <p className="mt-3 text-sm leading-relaxed">{v.wontDo}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
