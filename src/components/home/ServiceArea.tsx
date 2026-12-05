"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { MAP_H, MAP_W, areas, findArea, metroOutline } from "@/config/area-map";
import { site } from "@/config/site";

const outline = metroOutline
  .map(([x, y]) => `${(x / 100) * MAP_W},${(y / 100) * MAP_H}`)
  .join(" ");

export function ServiceArea() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("downtown-austin");
  const [notFound, setNotFound] = useState<string | null>(null);

  const selected = areas.find((a) => a.id === selectedId) ?? areas[0];

  function select(id: string) {
    setSelectedId(id);
    setNotFound(null);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    const match = findArea(q);
    if (match) select(match.id);
    else setNotFound(q);
  }

  return (
    <section
      className="relative isolate overflow-hidden bg-navy py-20 text-white lg:py-28"
      aria-labelledby="area-heading"
    >
      <div
        aria-hidden
        className="absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-blue/25 blur-[110px]"
      />

      <div className="shell grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Search and result */}
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-orange">
            <span aria-hidden className="h-px w-9 bg-orange" />
            Service area
          </p>
          <h2
            id="area-heading"
            className="mt-4 text-balance font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            Serving Austin and nearby communities
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/75">
            Enter your ZIP code or neighborhood, or tap the map. The area shown
            is sample information.
          </p>

          <form
            onSubmit={onSubmit}
            role="search"
            aria-label="Check service area"
            className="mt-8"
          >
            <label htmlFor="area-query" className="block text-sm font-semibold">
              ZIP code, neighborhood, or city
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  aria-hidden
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
                />
                <input
                  id="area-query"
                  name="area"
                  type="text"
                  autoComplete="off"
                  maxLength={120}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (notFound) setNotFound(null);
                  }}
                  placeholder="e.g. 78701 or Hyde Park"
                  className="w-full rounded-full bg-white py-4 pl-12 pr-4 text-base text-navy placeholder:text-muted"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-orange px-8 py-4 font-bold text-navy hover:brightness-95"
              >
                Check my area
              </button>
            </div>
          </form>

          <div
            aria-live="polite"
            className="mt-6 rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm"
          >
            <div key={notFound ?? selected.id} className="hero-in">
              {notFound ? (
                <>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange">
                    Not in our sample list
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold">
                    We could not match &ldquo;{notFound}&rdquo;
                  </h3>
                  <p className="mt-2 leading-relaxed text-white/75">
                    Coverage may still be possible. Send your address with your
                    request and we will confirm.
                  </p>
                  <Link
                    href={`${site.quoteHref}?address=${encodeURIComponent(notFound.slice(0, 120))}`}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-bold text-navy hover:brightness-95"
                  >
                    Send my address{" "}
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </Link>
                </>
              ) : (
                <>
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-orange">
                    <MapPin aria-hidden className="h-4 w-4" />
                    {selected.zone} &middot; In our sample service area
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold">
                    {selected.name}
                  </h3>
                  <p className="mt-2 leading-relaxed text-white/75">
                    {selected.note}
                  </p>
                  <p className="mt-3 text-sm text-white/55">
                    Sample ZIP codes: {selected.zips.join(", ")}
                  </p>
                  <Link
                    href={`${site.quoteHref}?address=${encodeURIComponent(`${selected.name}, TX`)}`}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-bold text-navy hover:brightness-95"
                  >
                    Request service in {selected.name}{" "}
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Dot map */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[28rem] overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04]">
            <svg
              viewBox={`0 0 ${MAP_W} ${MAP_H}`}
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              <defs>
                <pattern
                  id="area-dots"
                  width="11"
                  height="11"
                  patternUnits="userSpaceOnUse"
                >
                  <circle
                    cx="5.5"
                    cy="5.5"
                    r="1.9"
                    fill="rgba(255,255,255,0.28)"
                  />
                </pattern>
                <pattern
                  id="area-dots-hot"
                  width="11"
                  height="11"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="5.5" cy="5.5" r="2.3" fill="#F28B35" />
                </pattern>
                <clipPath id="area-metro">
                  <polygon points={outline} />
                </clipPath>
              </defs>

              <g clipPath="url(#area-metro)">
                <rect width={MAP_W} height={MAP_H} fill="url(#area-dots)" />
                {areas.map((a) => {
                  const on = a.id === selectedId && !notFound;
                  const cx = (a.x / 100) * MAP_W;
                  const cy = (a.y / 100) * MAP_H;
                  return (
                    <g key={a.id}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={84}
                        fill="url(#area-dots-hot)"
                        className={`transition-opacity duration-500 motion-reduce:transition-none ${
                          on ? "opacity-35" : "opacity-0"
                        }`}
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r={46}
                        fill="url(#area-dots-hot)"
                        className={`transition-opacity duration-500 motion-reduce:transition-none ${
                          on ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </g>
                  );
                })}
              </g>
            </svg>

            {areas.map((a) => {
              const on = a.id === selectedId && !notFound;
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-label={a.name}
                  aria-pressed={on}
                  onClick={() => select(a.id)}
                  style={{ left: `${a.x}%`, top: `${a.y}%` }}
                  className={`group absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ${
                    on ? "z-20" : "z-10"
                  }`}
                >
                  {on && (
                    <span
                      aria-hidden
                      className="absolute h-8 w-8 animate-ping rounded-full bg-orange/50 motion-reduce:animate-none"
                    />
                  )}
                  <span
                    aria-hidden
                    className={`relative block rounded-full border-2 transition-all ${
                      on
                        ? "h-4 w-4 border-white bg-orange"
                        : "h-3 w-3 border-navy bg-white group-hover:h-4 group-hover:bg-orange"
                    }`}
                  />
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold text-navy shadow-lg transition-opacity ${
                      a.x > 62 ? "right-full mr-1" : "left-full ml-1"
                    } ${on ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}
                  >
                    {a.name}
                  </span>
                </button>
              );
            })}

            <p className="pointer-events-none absolute inset-x-4 bottom-3 flex justify-between text-[11px] text-white/55">
              <span>Illustrative map, not to scale</span>
              <span aria-hidden>N &uarr;</span>
            </p>
          </div>

          <ul
            aria-label="Sample service areas"
            className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            {areas.map((a) => {
              const on = a.id === selectedId && !notFound;
              return (
                <li key={a.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => select(a.id)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      on
                        ? "border-orange bg-orange text-navy"
                        : "border-white/20 hover:border-white/50"
                    }`}
                  >
                    {a.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
