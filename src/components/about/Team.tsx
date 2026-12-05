import { Info } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { roles } from "@/config/about";

export function Team() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-labelledby="team-heading">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-40">
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-blue">
              <span aria-hidden className="h-px w-9 bg-blue" />
              The team
            </p>
            <h2
              id="team-heading"
              className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              The roles behind every service call
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              A plumbing visit is more than the person at your door. Here is who
              does what, and when you will hear from them.
            </p>
            <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-mist p-4 text-xs leading-relaxed text-muted">
              <Info
                aria-hidden
                className="mt-0.5 h-4 w-4 shrink-0 text-orange"
              />
              Illustrative roles only. ClearFlow is a demonstration brand, so no
              real employees are presented. A real company would introduce its
              actual team here.
            </p>
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {roles.map(({ title, when, body, Icon }, i) => (
            <li key={title}>
              <Reveal delay={(i % 2) * 100} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-2xl border border-navy/10 bg-white p-7 transition-all hover:-translate-y-1 hover:border-blue/40 hover:shadow-xl hover:shadow-navy/5">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-blue transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue/10 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                    <Icon aria-hidden className="h-6 w-6" />
                  </span>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-orange">
                    {when}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {body}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
