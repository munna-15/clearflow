import Link from "next/link";
import { AlertTriangle, Check, ChevronDown, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";
import type { ServicePage } from "@/config/services";
import { site } from "@/config/site";

type Variant = "emergency" | "imageLeft" | "imageRight";

type Props = {
  service: ServicePage;
  index: number;
  variant: Variant;
};

function Approach({
  steps,
  dark,
}: {
  steps: ServicePage["approach"];
  dark: boolean;
}) {
  return (
    <div>
      <h3 className="font-display text-lg font-bold">How we approach it</h3>
      <ol className="mt-4 grid gap-5 sm:grid-cols-3">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`border-t-2 pt-4 ${dark ? "border-orange" : "border-blue"}`}
          >
            <span
              className={`text-sm font-bold ${dark ? "text-orange" : "text-blue"}`}
            >
              Step {i + 1}
            </span>
            <p className="mt-1 font-display font-bold">{step.title}</p>
            <p
              className={`mt-1.5 text-sm leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}
            >
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Faqs({ faqs, dark }: { faqs: ServicePage["faqs"]; dark: boolean }) {
  return (
    <div>
      <h3 className="font-display text-lg font-bold">Related questions</h3>
      <div
        className={`mt-3 divide-y border-y ${dark ? "divide-white/15 border-white/15" : "divide-navy/10 border-navy/10"}`}
      >
        {faqs.map((f) => (
          <details key={f.q} className="group py-4">
            <summary
              className={`flex cursor-pointer items-center justify-between gap-4 font-semibold ${
                dark ? "hover:text-orange" : "hover:text-blue"
              }`}
            >
              {f.q}
              <ChevronDown
                aria-hidden
                className={`h-5 w-5 shrink-0 transition-transform group-open:rotate-180 ${
                  dark ? "text-orange" : "text-blue"
                }`}
              />
            </summary>
            <p
              className={`mt-2 max-w-2xl text-sm leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}
            >
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function ServiceSection({ service, index, variant }: Props) {
  const number = String(index + 1).padStart(2, "0");
  const quoteHref = `${site.quoteHref}?service=${service.id}`;
  const headingId = `${service.id}-heading`;

  if (variant === "emergency") {
    return (
      <section
        id={service.id}
        aria-labelledby={headingId}
        className="scroll-mt-48 overflow-hidden rounded-3xl bg-navy text-white lg:scroll-mt-40"
      >
        <div className="aspect-[16/7] overflow-hidden bg-white/5">
          <Photo
            image={images[service.image]}
            sizes="(min-width: 1024px) 800px, 100vw"
            className="h-full w-full"
          />
        </div>

        <div className="space-y-10 p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-orange">
                {number} &middot; Available around the clock (sample)
              </p>
              <h2
                id={headingId}
                className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                {service.title}
              </h2>
              <p className="mt-2 font-display text-lg font-semibold text-white/90">
                {service.tagline}
              </p>
              <p className="mt-4 leading-relaxed text-white/75">
                {service.problem}
              </p>

              <p className="mt-6 font-display font-bold">You might notice</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {service.signs.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-white/25 px-3.5 py-1.5 text-sm"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl bg-white p-6 text-navy">
                <p className="font-display text-lg font-extrabold">
                  Water running right now?
                </p>
                <p className="mt-1 text-sm text-muted">
                  Call first. We will talk you through the shutoff.
                </p>
                <a
                  href={site.phone.href}
                  className="mt-4 flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-3.5 font-display text-lg font-extrabold hover:brightness-95"
                >
                  <Phone aria-hidden className="h-5 w-5" />
                  {site.phone.display}
                </a>
                <p className="mt-3 text-center text-xs text-muted">
                  Sample emergency line. Demo content only.
                </p>
              </div>

              {service.note && (
                <p className="flex items-start gap-3 rounded-xl border border-orange/50 bg-orange/10 p-4 text-sm leading-relaxed">
                  <AlertTriangle
                    aria-hidden
                    className="mt-0.5 h-5 w-5 shrink-0 text-orange"
                  />
                  {service.note}
                </p>
              )}

              <div>
                <p className="font-display font-bold">What is included</p>
                <ul className="mt-3 space-y-2.5">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed"
                    >
                      <Check
                        aria-hidden
                        className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                        strokeWidth={3}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <Approach steps={service.approach} dark />
          <Faqs faqs={service.faqs} dark />

          <Link
            href={quoteHref}
            className="inline-block rounded-full border border-white/60 px-7 py-3.5 font-bold hover:bg-white/10"
          >
            {service.cta}
          </Link>
        </div>
      </section>
    );
  }

  const imageFirst = variant === "imageLeft";

  return (
    <section
      id={service.id}
      aria-labelledby={headingId}
      className="scroll-mt-48 lg:scroll-mt-40"
    >
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <div
          className={`aspect-[4/3] overflow-hidden rounded-2xl bg-navy/5 ${imageFirst ? "" : "lg:order-2"}`}
        >
          <Photo
            image={images[service.image]}
            sizes="(min-width: 1024px) 400px, 100vw"
            className="h-full w-full"
          />
        </div>

        <div className={imageFirst ? "" : "lg:order-1"}>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue">
            {number}
          </p>
          <h2
            id={headingId}
            className="mt-2 font-display text-3xl font-extrabold tracking-tight"
          >
            {service.title}
          </h2>
          <p className="mt-2 font-display text-lg font-semibold text-blue">
            {service.tagline}
          </p>
          <p className="mt-4 leading-relaxed text-muted">{service.problem}</p>

          <p className="mt-6 font-display font-bold">You might notice</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {service.signs.map((s) => (
              <li
                key={s}
                className="rounded-full bg-mist px-3.5 py-1.5 text-sm"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 space-y-10">
        <div className="rounded-2xl border border-navy/10 bg-mist p-6 sm:p-8">
          <p className="font-display text-lg font-bold">What is included</p>
          <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {service.includes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed"
              >
                <Check
                  aria-hidden
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue"
                  strokeWidth={3}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <Approach steps={service.approach} dark={false} />
        <Faqs faqs={service.faqs} dark={false} />

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={quoteHref}
            className="rounded-full bg-orange px-7 py-3.5 text-center font-bold text-navy hover:brightness-95"
          >
            {service.cta}
          </Link>
          <a
            href={site.phone.href}
            className="flex items-center justify-center gap-2 rounded-full border border-navy/20 px-7 py-3.5 font-bold hover:border-blue hover:text-blue"
          >
            <Phone aria-hidden className="h-4 w-4" />
            {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
