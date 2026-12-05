import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/config/images";
import { workplace } from "@/config/about";

export function Workplace() {
  return (
    <section
      className="bg-mist py-24 lg:py-32"
      aria-labelledby="workplace-heading"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-blue">
              <span aria-hidden className="h-px w-9 bg-blue" />
              How we work
            </p>
            <h2
              id="workplace-heading"
              className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Prepared, careful, and tidy
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-muted">
            Illustrative imagery showing the standards we aim for on every job.
          </p>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-12">
          {workplace.map((w, i) => (
            <figure key={w.title} className={w.figureClass}>
              <Reveal delay={(i % 2) * 100}>
                <div
                  className={`group relative overflow-hidden rounded-2xl bg-navy ${w.imageClass}`}
                >
                  <Photo
                    image={images[w.image]}
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy backdrop-blur">
                    0{i + 1} &middot; {w.label}
                  </span>
                </div>
                <figcaption className="mt-4 max-w-xl">
                  <p className="font-display text-xl font-bold">{w.title}</p>
                  <p className="mt-1 leading-relaxed text-muted">{w.body}</p>
                </figcaption>
              </Reveal>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
