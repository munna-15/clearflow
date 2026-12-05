import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { services, site } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white/80">
      <div className="shell grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-5 max-w-sm leading-relaxed">{site.tagline}.</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            {site.demoNotice}
          </p>
        </div>

        <nav aria-label="Footer services" className="md:col-span-3">
          <h2 className="font-display font-bold text-white">Services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="hover:text-orange">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-display font-bold text-white">
            Contact (sample details)
          </h2>
          <address className="mt-4 space-y-2 text-sm not-italic">
            <p>
              <a
                href={site.phone.href}
                className="font-semibold text-white hover:text-orange"
              >
                {site.phone.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-orange">
                {site.email}
              </a>
            </p>
            <p>
              {site.address.street}, {site.address.city}, {site.address.region}{" "}
              {site.address.postalCode}
            </p>
          </address>
          <ul className="mt-4 space-y-1 text-sm">
            {site.hours.map((h) => (
              <li key={h.days}>
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-5 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>
            &copy; {year} {site.name}. Demonstration website.
          </p>
          <nav
            aria-label="Footer pages"
            className="flex flex-wrap gap-x-5 gap-y-1"
          >
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-orange"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
