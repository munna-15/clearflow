"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Clock, Mail, Menu, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { site } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`${isHome ? "fixed inset-x-0 top-0" : "sticky top-0"} z-50 transition-colors duration-300 ${
          transparent
            ? "border-b border-transparent bg-transparent"
            : "border-b border-navy/10 bg-white/95 backdrop-blur"
        }`}
      >
        {/* Contact bar: hidden on phones, where the bottom call bar does this job */}
        <div className="hidden bg-navy text-[0.95rem] text-white sm:block">
          <div className="shell flex flex-wrap items-center justify-center gap-x-8 gap-y-1 py-2">
            <a
              href={site.phone.href}
              className="flex items-center gap-2 font-medium hover:text-orange"
            >
              <Phone aria-hidden className="h-4 w-4" />
              {site.phone.display}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 hover:text-orange"
            >
              <Mail aria-hidden className="h-4 w-4" />
              {site.email}
            </a>
            <span className="hidden items-center gap-2 text-white/80 md:flex">
              <Clock aria-hidden className="h-4 w-4" />
              Sample 24/7 emergency line (demo)
            </span>
          </div>
        </div>

        <div className="shell flex items-center justify-between py-3.5">
          <Link href="/" aria-label={`${site.name} home`}>
            <Logo light={transparent} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 xl:flex">
            {site.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-base font-semibold transition-colors ${
                    transparent
                      ? active
                        ? "text-orange"
                        : "text-white hover:text-orange"
                      : active
                        ? "text-blue"
                        : "text-navy hover:text-blue"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <a
            href={site.phone.href}
            className="hidden items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-base font-bold text-navy shadow-lg shadow-orange/25 hover:brightness-95 xl:flex"
          >
            <Phone aria-hidden className="h-4 w-4" />
            {site.phone.display}
          </a>

          <button
            ref={toggleRef}
            type="button"
            className={`inline-flex h-12 items-center gap-2.5 rounded-full border px-5 text-base font-semibold xl:hidden ${
              transparent
                ? "border-white/50 text-white"
                : "border-navy/20 text-navy"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            Menu
            <Menu aria-hidden className="h-5 w-5" />
          </button>
        </div>
      </header>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        pathname={pathname}
        returnFocusRef={toggleRef}
      />
    </>
  );
}
