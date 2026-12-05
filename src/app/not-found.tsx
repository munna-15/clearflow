import Link from "next/link";
import { Droplets, Phone } from "lucide-react";
import { services, site } from "@/config/site";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-24 text-white lg:py-32">
      <div
        aria-hidden
        className="absolute -right-32 -top-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-blue/30 blur-[120px]"
      />
      <div className="shell max-w-3xl text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blue text-white">
          <Droplets aria-hidden className="h-8 w-8" />
        </span>
        <p className="mt-8 font-display text-sm font-bold uppercase tracking-[0.14em] text-orange">
          Error 404
        </p>
        <h1 className="mt-3 text-balance font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          This page seems to have a leak
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">
          The page you are looking for does not exist or has moved. Here are
          some places to get back on track.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-orange px-8 py-4 font-bold text-navy shadow-lg shadow-orange/25 hover:brightness-95"
          >
            Back to home
          </Link>
          <a
            href={site.phone.href}
            className="flex items-center justify-center gap-2 rounded-full border border-white/60 px-8 py-4 font-bold hover:bg-white/10"
          >
            <Phone aria-hidden className="h-4 w-4" />
            {site.phone.display}
          </a>
        </div>

        <div className="mt-14 border-t border-white/15 pt-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">
            Popular services
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services#${s.id}`}
                  className="block rounded-full border border-white/25 px-4 py-2 text-sm font-medium hover:border-orange hover:bg-orange hover:text-navy"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
