import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/config/images";
import { homeProjects } from "@/config/home";

export function Projects() {
  return (
    <section
      className="bg-white py-20 lg:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue">
              Featured work
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Clean, careful installations
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Illustrative sample projects. These are not real completed client
              jobs.
            </p>
          </div>
          <Link
            href="/reviews-projects"
            className="inline-flex items-center gap-2 font-bold text-blue hover:underline"
          >
            See all projects <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-12">
          {homeProjects.map((p) => (
            <figure
              key={p.title}
              className={`group relative overflow-hidden rounded-2xl bg-navy ${p.className}`}
            >
              <Photo
                image={images[p.image]}
                sizes="(min-width: 768px) 60vw, 100vw"
                className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent p-6 pt-16 text-white">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-orange px-3 py-0.5 text-xs font-bold text-navy">
                    {p.category}
                  </span>
                  <span className="rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold backdrop-blur">
                    Sample project
                  </span>
                </div>
                <p className="mt-3 font-display text-xl font-bold">{p.title}</p>
                <p className="text-sm text-white/80">{p.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
