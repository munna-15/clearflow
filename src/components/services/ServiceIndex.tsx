"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Item = { id: string; label: string };

/**
 * Mobile: a sticky, swipeable pill bar with no visible scrollbar. Soft fades
 * on the edges hint at more items, and the active pill re-centers itself.
 * Desktop: a sticky vertical list in the left column.
 * Highlights the service currently in view.
 */
export function ServiceIndex({ items }: { items: Item[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const [fade, setFade] = useState({ left: false, right: false });
  const listRef = useRef<HTMLUListElement>(null);

  const updateFade = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setFade({
      left: el.scrollLeft > 4,
      right: max > 4 && el.scrollLeft < max - 4,
    });
  }, []);

  // Track which service section is in view.
  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  // Keep the active pill centered inside the bar (mobile only; no page scroll).
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const chip = list.querySelector<HTMLElement>(`[data-id="${activeId}"]`);
    if (!chip) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    list.scrollTo({
      left: chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [activeId]);

  // Set and maintain edge fades.
  useEffect(() => {
    updateFade();
    window.addEventListener("resize", updateFade);
    return () => window.removeEventListener("resize", updateFade);
  }, [updateFade]);

  return (
    <aside className="sticky top-[4.75rem] sm:top-[7.25rem] z-30 -mx-5 border-b border-navy/10 bg-white/95 backdrop-blur sm:-mx-8 lg:top-40 lg:col-span-3 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:backdrop-blur-none">
      <nav aria-label="Service index">
        <p className="hidden pb-3 font-display text-sm font-bold uppercase tracking-[0.12em] text-muted lg:block">
          On this page
        </p>

        <div className="relative">
          <ul
            ref={listRef}
            onScroll={updateFade}
            className="no-scrollbar relative flex gap-2 overflow-x-auto px-5 py-3 sm:px-8 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:py-0"
          >
            {items.map((item, i) => {
              const active = item.id === activeId;
              return (
                <li key={item.id} data-id={item.id} className="shrink-0">
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? "true" : undefined}
                    onClick={() => setActiveId(item.id)}
                    className={`flex items-center gap-3 rounded-full px-4 py-2 text-sm font-semibold transition-colors lg:rounded-lg lg:py-2.5 ${
                      active
                        ? "bg-navy text-white"
                        : "bg-mist text-navy hover:bg-blue/10 hover:text-blue lg:bg-transparent"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`hidden text-xs lg:inline ${active ? "text-orange" : "text-muted"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Edge fades: mobile only, purely visual */}
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent transition-opacity duration-200 lg:hidden ${
              fade.left ? "opacity-100" : "opacity-0"
            }`}
          />
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent transition-opacity duration-200 lg:hidden ${
              fade.right ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </nav>
    </aside>
  );
}
