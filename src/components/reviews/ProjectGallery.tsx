"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";
import { projectCategories, projects } from "@/config/projects";
import { site } from "@/config/site";

export function ProjectGallery() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.category === active);
  const categoryLabel = (id: string) =>
    projectCategories.find((c) => c.id === id)?.label ?? id;

  return (
    <section
      id="projects"
      className="scroll-mt-28 bg-white py-20 lg:py-28"
      aria-labelledby="projects-gallery-heading"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-blue">
              <span aria-hidden className="h-px w-9 bg-blue" />
              Sample projects
            </p>
            <h2
              id="projects-gallery-heading"
              className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Careful work, from small fixes to whole-home projects
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Illustrative scenarios showing the kind of work we do. These are
              not real completed client jobs.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
        >
          {[{ id: "all", label: "All projects" }, ...projectCategories].map(
            (c) => {
              const selected = c.id === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(c.id)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-navy bg-navy text-white"
                      : "border-navy/15 bg-white text-navy hover:border-blue hover:text-blue"
                  }`}
                >
                  {c.label}
                </button>
              );
            },
          )}
        </div>

        <p className="mt-4 text-sm text-muted" role="status" aria-live="polite">
          Showing {filtered.length} sample{" "}
          {filtered.length === 1 ? "project" : "projects"}
        </p>

        {/* Grid */}
        <div
          key={active}
          className="hero-in mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((p, i) => {
            const featured = i === 0 && filtered.length >= 3;
            return (
              <article
                key={p.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition-shadow hover:shadow-xl hover:shadow-navy/5 ${
                  featured ? "lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-navy/5 ${featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}
                >
                  <Photo
                    image={images[p.image]}
                    sizes={
                      featured
                        ? "(min-width: 1024px) 720px, 100vw"
                        : "(min-width: 1024px) 360px, 100vw"
                    }
                    className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-orange px-3 py-1 text-xs font-bold text-navy">
                      {categoryLabel(p.category)}
                    </span>
                    <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur">
                      Sample project
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-extrabold leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{p.summary}</p>

                  <details className="group/details mt-5 border-t border-navy/10 pt-4">
                    <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-bold text-blue">
                      What the work covers
                      <ChevronDown
                        aria-hidden
                        className="h-4 w-4 transition-transform group-open/details:rotate-180"
                      />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {p.situation}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {p.covers.map((c) => (
                        <li
                          key={c}
                          className="flex items-start gap-2.5 text-sm leading-relaxed"
                        >
                          <Check
                            aria-hidden
                            className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                            strokeWidth={3}
                          />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </details>

                  <Link
                    href={`${site.quoteHref}?service=${p.serviceId}`}
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-blue hover:underline"
                  >
                    Get a quote for work like this{" "}
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
