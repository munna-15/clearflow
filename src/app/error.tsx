"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AlertTriangle, Phone, RotateCcw } from "lucide-react";
import { site } from "@/config/site";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Hook a real error reporter (Sentry, etc.) in here later.
    console.error(error);
  }, [error]);

  return (
    <section className="bg-mist py-24 lg:py-32">
      <div className="shell max-w-2xl text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-orange/15 text-orange">
          <AlertTriangle aria-hidden className="h-8 w-8" />
        </span>
        <h1 className="mt-8 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Something went wrong on our end
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          The page could not load. You can try again, or call us if it is
          urgent.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-8 py-4 font-bold text-navy hover:brightness-95"
          >
            <RotateCcw aria-hidden className="h-4 w-4" />
            Try again
          </button>
          <a
            href={site.phone.href}
            className="flex items-center justify-center gap-2 rounded-full border border-navy/25 px-8 py-4 font-bold hover:border-blue hover:text-blue"
          >
            <Phone aria-hidden className="h-4 w-4" />
            {site.phone.display}
          </a>
        </div>

        <Link
          href="/"
          className="mt-8 inline-block font-semibold text-blue hover:underline"
        >
          Back to home
        </Link>
        {error.digest && (
          <p className="mt-6 text-xs text-muted">Reference: {error.digest}</p>
        )}
      </div>
    </section>
  );
}
