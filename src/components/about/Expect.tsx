"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Check, Gift } from "lucide-react";
import { expectations } from "@/config/about";

export function Expect() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = expectations[active];

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = expectations.length - 1;
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown")
      next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;

    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section
      className="bg-mist py-24 lg:py-32"
      aria-labelledby="expect-heading"
    >
      <div className="shell">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-blue">
            <span aria-hidden className="h-px w-9 bg-blue" />
            What to expect
          </p>
          <h2
            id="expect-heading"
            className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
          >
            What working with us looks like
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Follow a service call from request to follow-up. These are the
            standards this demo brand is built around.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div
            role="tablist"
            aria-label="Stages of a service call"
            aria-orientation="vertical"
            className="grid grid-cols-3 gap-2 lg:col-span-4 lg:grid-cols-1 lg:gap-3"
          >
            {expectations.map((e, i) => {
              const selected = i === active;
              return (
                <button
                  key={e.stage}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`expect-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="expect-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(ev) => onKeyDown(ev, i)}
                  className={`rounded-2xl border p-4 text-left transition-colors lg:p-6 ${
                    selected
                      ? "border-navy bg-navy text-white shadow-lg shadow-navy/15"
                      : "border-navy/10 bg-white hover:border-blue"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`font-display text-sm font-bold ${selected ? "text-orange" : "text-blue"}`}
                  >
                    0{i + 1}
                  </span>
                  <span className="mt-1 block font-display text-base font-extrabold lg:hidden">
                    {e.short}
                  </span>
                  <span className="mt-1 hidden font-display text-xl font-extrabold lg:block">
                    {e.stage}
                  </span>
                  <span
                    className={`mt-1.5 hidden text-sm leading-relaxed lg:block ${
                      selected ? "text-white/70" : "text-muted"
                    }`}
                  >
                    {e.summary}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="expect-panel"
            aria-labelledby={`expect-tab-${active}`}
            className="rounded-3xl bg-white p-6 shadow-sm sm:p-10 lg:col-span-8"
          >
            <div key={active} className="hero-in">
              <div className="flex gap-1.5" aria-hidden>
                {expectations.map((e, i) => (
                  <span
                    key={e.stage}
                    className={`h-1 flex-1 rounded-full transition-colors ${i <= active ? "bg-orange" : "bg-navy/10"}`}
                  />
                ))}
              </div>

              <h3 className="mt-8 font-display text-2xl font-extrabold sm:text-3xl">
                {current.stage}
              </h3>
              <p className="mt-2 text-muted lg:hidden">{current.summary}</p>

              <ul className="mt-8 divide-y divide-navy/10">
                {current.items.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 py-5 first:pt-0"
                  >
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue text-white">
                      <Check aria-hidden className="h-4 w-4" strokeWidth={3} />
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold">
                        {item.title}
                      </p>
                      <p className="mt-1 leading-relaxed text-muted">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-4 flex items-start gap-3 rounded-xl bg-mist p-4 text-sm">
                <Gift
                  aria-hidden
                  className="mt-0.5 h-5 w-5 shrink-0 text-orange"
                />
                <span>
                  <span className="font-bold">You leave this stage with: </span>
                  {current.receive}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
