import { Phone } from "lucide-react";
import { emergencySteps } from "@/config/home";
import { site } from "@/config/site";

export function Emergency() {
  return (
    <section
      className="bg-navy py-20 text-white lg:py-24"
      aria-labelledby="emergency-heading"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-orange">
            Plumbing emergency
          </p>
          <h2
            id="emergency-heading"
            className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl"
          >
            Water everywhere? Do these three things first
          </h2>

          <ol className="mt-10 space-y-7">
            {emergencySteps.map((step, i) => (
              <li key={step.title} className="flex gap-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange font-display font-extrabold text-navy">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-white/75">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-white p-8 text-navy lg:sticky lg:top-40">
            <p className="font-display text-xl font-extrabold">Then call us</p>
            <p className="mt-2 leading-relaxed text-muted">
              We will talk you through what to do while the technician is on the
              way.
            </p>
            <a
              href={site.phone.href}
              className="mt-6 flex items-center justify-center gap-3 rounded-full bg-orange px-6 py-4 font-display text-lg font-extrabold hover:brightness-95"
            >
              <Phone aria-hidden className="h-5 w-5" />
              {site.phone.display}
            </a>
            <p className="mt-4 text-center text-xs text-muted">
              Sample emergency line. Demo content only.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
