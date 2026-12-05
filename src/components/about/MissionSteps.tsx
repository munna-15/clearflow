"use client";

import { useEffect, useRef, useState } from "react";
import {
  FileText,
  MessageSquareText,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";
import { mission } from "@/config/about";

const icons: LucideIcon[] = [MessageSquareText, FileText, ThumbsUp];

/** Pause between one card finishing and the next one starting. */
const STEP_MS = 450;
/** Short pause before the first card, so the section settles first. */
const FIRST_MS = 200;

/**
 * Reveals the cards strictly one after another.
 * Each card reports when it scrolls into view (seen). A card is only
 * revealed once every card before it has been revealed, so the order is
 * always 01, 02, 03, whether all three are visible at once (desktop) or
 * scrolled into view one at a time (mobile).
 *
 * Visitors who prefer reduced motion see everything immediately, and the
 * server-rendered markup is fully visible, so nothing is lost if
 * JavaScript is slow to load.
 */
export function MissionSteps() {
  const total = mission.inPractice.length;
  const listRef = useRef<HTMLOListElement>(null);
  const [animate, setAnimate] = useState(false);
  const [seen, setSeen] = useState<boolean[]>(() => Array(total).fill(false));
  const [shown, setShown] = useState(0);

  // Decide whether to animate, and watch each card.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setAnimate(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (Number.isNaN(index)) continue;
          setSeen((prev) => {
            if (prev[index]) return prev;
            const next = [...prev];
            next[index] = true;
            return next;
          });
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );

    list
      .querySelectorAll("li[data-index]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Advance the queue: reveal the next card only when it has been seen.
  useEffect(() => {
    if (!animate || shown >= total || !seen[shown]) return;
    const timer = window.setTimeout(
      () => setShown((s) => s + 1),
      shown === 0 ? FIRST_MS : STEP_MS,
    );
    return () => window.clearTimeout(timer);
  }, [animate, seen, shown, total]);

  return (
    <ol ref={listRef} className="mt-10 grid gap-6 lg:grid-cols-3">
      {mission.inPractice.map((p, i) => {
        const revealed = !animate || i < shown;
        const Icon = icons[i] ?? MessageSquareText;
        const last = i === total - 1;

        return (
          <li key={p.title} data-index={i} className="relative">
            {/* Connector: node + line leading to the next card (desktop) */}
            <div aria-hidden className="mb-5 hidden items-center gap-3 lg:flex">
              <span
                className={`h-3 w-3 shrink-0 rounded-full border-2 transition-colors duration-500 motion-reduce:transition-none ${
                  revealed
                    ? "border-orange bg-orange"
                    : "border-white/30 bg-transparent"
                }`}
              />
              {!last && (
                <span className="-mr-6 h-px flex-1 bg-white/15">
                  <span
                    className={`block h-full origin-left bg-orange/70 transition-transform duration-[900ms] ease-out motion-reduce:transition-none ${
                      i + 1 < shown || !animate ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </span>
              )}
            </div>

            <article
              className={`group relative h-full overflow-hidden rounded-2xl border bg-white/[0.05] p-7 backdrop-blur-sm transition-[opacity,transform,border-color,background-color] duration-700 ease-out hover:bg-white/[0.08] motion-reduce:transition-none ${
                revealed
                  ? "translate-y-0 scale-100 border-white/15 opacity-100 hover:border-orange/50"
                  : "translate-y-8 scale-[0.98] border-white/0 opacity-0"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange/15 text-orange transition-colors group-hover:bg-orange group-hover:text-navy">
                  <Icon aria-hidden className="h-6 w-6" />
                </span>
                <span
                  aria-hidden
                  className="font-display text-5xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.28)]"
                >
                  0{i + 1}
                </span>
              </div>

              <h3 className="mt-8 font-display text-2xl font-extrabold">
                {p.title}
              </h3>
              <p className="mt-2 max-w-xs leading-relaxed text-white/70">
                {p.body}
              </p>

              {/* Fills in as the card arrives */}
              <span
                aria-hidden
                className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-orange transition-transform duration-[900ms] ease-out motion-reduce:transition-none ${
                  revealed ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </article>
          </li>
        );
      })}
    </ol>
  );
}
