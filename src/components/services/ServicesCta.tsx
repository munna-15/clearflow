import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/config/site";

export function ServicesCta() {
  return (
    <section
      className="bg-blue py-16 text-white lg:py-20"
      aria-labelledby="services-cta-heading"
    >
      <div className="shell flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h2
            id="services-cta-heading"
            className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Not sure which service you need?
          </h2>
          <p className="mt-3 text-lg text-white/85">
            Describe what is happening and we will point you to the right fix.
            You can attach photos with your request.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href={site.quoteHref}
            className="rounded-full bg-orange px-8 py-4 text-center font-bold text-navy hover:brightness-95"
          >
            Request a Free Quote
          </Link>
          <a
            href={site.phone.href}
            className="flex items-center justify-center gap-2 rounded-full border border-white/50 px-8 py-4 font-bold hover:bg-white/10"
          >
            <Phone aria-hidden className="h-4 w-4" />
            {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
