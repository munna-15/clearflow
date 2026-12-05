"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { ArrowUpRight, Clock, Phone, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/config/site";

type Props = {
  open: boolean;
  onClose: () => void;
  pathname: string;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

/**
 * Full-screen menu. It is rendered outside the header on purpose: the header
 * uses backdrop-blur, which would trap a fixed child inside the header box.
 */
export function MobileMenu({ open, onClose, pathname, returnFocusRef }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    // The desktop navigation takes over at 1280px, so close the menu there.
    const media = window.matchMedia("(min-width: 1280px)");
    const onMedia = () => {
      if (media.matches) onClose();
    };

    document.addEventListener("keydown", onKey);
    media.addEventListener("change", onMedia);

    return () => {
      document.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onMedia);
      document.body.style.overflow = previousOverflow;
      returnFocusRef.current?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  const item = (index: number) => ({
    style: { transitionDelay: open ? `${140 + index * 70}ms` : "0ms" },
    className: `transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
      open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
    }`,
  });

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-[55] flex h-dvh flex-col overflow-y-auto bg-navy text-white transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none xl:hidden ${
        open
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-3 opacity-0"
      }`}
    >
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue/30 blur-[100px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-orange/15 blur-[100px]"
      />
      <div aria-hidden className="grain-layer absolute inset-0" />

      <div className="shell relative flex items-center justify-between py-4">
        <Link href="/" onClick={onClose} aria-label={`${site.name} home`}>
          <Logo light />
        </Link>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 px-5 text-base font-semibold hover:bg-white/10"
        >
          Close
          <X aria-hidden className="h-5 w-5" />
        </button>
      </div>

      <nav
        aria-label="Mobile"
        className="shell relative flex flex-1 flex-col justify-center py-6"
      >
        <ul>
          {site.nav.map((link, i) => {
            const active = pathname === link.href;
            const t = item(i);
            return (
              <li
                key={link.href}
                style={t.style}
                className={`border-b border-white/10 ${t.className}`}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center justify-between gap-4 py-4 font-display text-[1.7rem] font-extrabold tracking-tight sm:text-4xl ${
                    active ? "text-orange" : "text-white"
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      aria-hidden
                      className="w-6 font-sans text-sm font-bold text-orange"
                    >
                      0{i + 1}
                    </span>
                    {link.label}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="h-6 w-6 shrink-0 text-white/40 transition-colors group-hover:text-orange"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        style={item(site.nav.length).style}
        className={`shell relative pb-[max(2rem,env(safe-area-inset-bottom))] ${item(site.nav.length).className}`}
      >
        <a
          href={site.phone.href}
          onClick={onClose}
          className="flex items-center justify-center gap-3 rounded-full bg-orange px-8 py-4 font-display text-lg font-extrabold text-navy shadow-lg shadow-orange/25"
        >
          <Phone aria-hidden className="h-5 w-5" />
          {site.phone.display}
        </a>
        <Link
          href={site.quoteHref}
          onClick={onClose}
          className="mt-3 flex items-center justify-center rounded-full border border-white/40 px-8 py-4 text-lg font-bold hover:bg-white/10"
        >
          Request a Free Quote
        </Link>
        <p className="mt-5 flex items-center justify-center gap-2 text-sm text-white/60">
          <Clock aria-hidden className="h-4 w-4" />
          Sample 24/7 emergency line (demo)
        </p>
      </div>
    </div>
  );
}
