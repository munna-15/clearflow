"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, MoveHorizontal } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { comparisons } from "@/config/before-after";
import { site } from "@/config/site";

export function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const [touched, setTouched] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const item = comparisons[activeIndex];
  const total = comparisons.length;

  function select(index: number) {
    setActiveIndex(index);
    setPosition(50);
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown")
      next = (index + 1) % total;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (index - 1 + total) % total;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = total - 1;
    else return;

    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section
      className="relative isolate overflow-hidden bg-navy py-20 text-white lg:py-28"
      aria-labelledby="before-after-heading"
    >
      <div
        aria-hidden
        className="absolute -right-40 top-10 -z-10 h-96 w-96 rounded-full bg-orange/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-blue/20 blur-[120px]"
      />

      <div className="shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-2xl">
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-orange">
              <span aria-hidden className="h-px w-9 bg-orange" />
              Before and after
            </p>
            <h2
              id="before-after-heading"
              className="mt-4 text-balance font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl"
            >
              See what careful plumbing work looks like
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-white/65">
            Drag the slider, or use the arrow keys, to compare each space. These
            are illustrative concepts that show the kind of result we aim for.
          </p>
        </div>

        {/* Example selector: always one line */}
        <div className="mt-10 lg:mt-12">
          <p
            id="examples-label"
            className="text-xs font-bold uppercase tracking-[0.16em] text-white/50"
          >
            Choose an example
          </p>
          <div
            role="tablist"
            aria-labelledby="examples-label"
            className="mt-3 grid max-w-xl grid-cols-3 gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur-sm"
          >
            {comparisons.map((c, i) => {
              const selected = i === activeIndex;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`ba-tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls="ba-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`whitespace-nowrap rounded-lg px-2 py-3 text-center text-sm font-bold transition-colors sm:px-4 sm:text-[0.95rem] ${
                    selected
                      ? "bg-orange text-navy shadow-md"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {c.short}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id="ba-panel"
          aria-labelledby={`ba-tab-${item.id}`}
          className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Slider */}
          <div className="min-w-0 lg:col-span-7">
            <div
              key={item.id}
              className="hero-in relative aspect-[4/3] select-none overflow-hidden rounded-3xl bg-white/5 shadow-2xl shadow-black/30 has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-orange"
            >
              <Photo
                image={item.before}
                sizes="(min-width: 1024px) 700px, 100vw"
                className="absolute inset-0 h-full w-full"
              />

              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 0 0 ${position}%)` }}
              >
                <Photo
                  image={item.after}
                  sizes="(min-width: 1024px) 700px, 100vw"
                  className="h-full w-full"
                />
              </div>

              <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-black/60 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] backdrop-blur-md sm:left-6 sm:top-6">
                Before
              </span>
              <span className="pointer-events-none absolute right-4 top-4 z-10 rounded-full bg-orange px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-navy sm:right-6 sm:top-6">
                After
              </span>

              {/* Native range input: full keyboard and screen reader support.
                  touch-pan-y keeps vertical page scrolling working on phones. */}
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={position}
                aria-label={`Compare before and after: ${item.category}`}
                aria-valuetext={`${position}% before, ${100 - position}% after`}
                onChange={(e) => {
                  setPosition(Number(e.target.value));
                  setTouched(true);
                }}
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
              />

              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_14px_rgba(0,0,0,0.45)]"
                style={{ left: `${position}%` }}
              >
                <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-orange text-navy shadow-xl">
                  <MoveHorizontal className="h-5 w-5" />
                </span>
              </div>

              <span
                aria-hidden
                className={`pointer-events-none absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-black/55 px-4 py-2 text-xs font-medium backdrop-blur-md transition-opacity duration-500 sm:bottom-6 ${
                  touched ? "opacity-0" : "opacity-100"
                }`}
              >
                <MoveHorizontal className="h-3.5 w-3.5" />
                Drag to compare
              </span>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/45">
              Concept imagery for demonstration purposes. These are not
              photographs of completed customer projects.
            </p>
          </div>

          {/* Details */}
          <div className="min-w-0 lg:col-span-5">
            <div
              key={item.id}
              className="hero-in rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="whitespace-nowrap rounded-full bg-orange px-3 py-1 text-xs font-bold text-navy">
                  {item.category}
                </span>
                <span className="font-mono text-sm text-white/50">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-6 text-balance font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-4 leading-relaxed text-white/70">
                {item.description}
              </p>

              <p className="mt-6 font-display font-bold">
                What the work covers
              </p>
              <ul className="mt-3 space-y-3">
                {item.covers.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange/20 text-orange">
                      <Check
                        aria-hidden
                        className="h-3 w-3"
                        strokeWidth={3.5}
                      />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>

              <Link
                href={`${site.quoteHref}?service=${item.serviceId}`}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-orange px-7 py-3.5 text-base font-bold text-navy shadow-lg shadow-orange/25 hover:brightness-95 sm:w-auto"
              >
                Get a quote for this kind of work{" "}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
