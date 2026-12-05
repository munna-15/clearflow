import { Clock, MapPin, Phone } from "lucide-react";
import { serviceAreas, site } from "@/config/site";

const next = [
  {
    title: "We review your request",
    body: "A person reads what you sent and picks the right technician.",
  },
  {
    title: "We reach out",
    body: "By the method you chose, to confirm details and a time window.",
  },
  {
    title: "You get options and an estimate",
    body: "Written, and approved by you before any work starts.",
  },
];

export function ContactSidebar() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-navy p-8 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/55">
          Call anytime (sample)
        </p>
        <a
          href={site.phone.href}
          className="mt-3 flex items-center gap-3 font-display text-3xl font-extrabold tracking-tight hover:text-orange"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange text-navy">
            <Phone aria-hidden className="h-5 w-5" />
          </span>
          {site.phone.display}
        </a>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          For emergencies, calling is faster than the form. Demo number, not a
          real line.
        </p>
      </div>

      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="flex items-center gap-2 font-display text-lg font-extrabold">
          <MapPin aria-hidden className="h-5 w-5 text-blue" />
          Office (sample address)
        </h2>
        <address className="mt-3 text-sm not-italic leading-relaxed text-muted">
          {site.address.street}
          <br />
          {site.address.city}, {site.address.region} {site.address.postalCode}
        </address>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Placeholder address, so no map is shown. A real company would embed a
          verified map here.
        </p>

        <h2 className="mt-8 flex items-center gap-2 font-display text-lg font-extrabold">
          <Clock aria-hidden className="h-5 w-5 text-blue" />
          Business hours
        </h2>
        <p className="text-xs text-muted">Sample information for this demo</p>
        <dl className="mt-3 divide-y divide-navy/10 text-sm">
          {site.hours.map((h) => (
            <div key={h.days} className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted">{h.days}</dt>
              <dd className="text-right font-semibold">{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="font-display text-lg font-extrabold">Where we work</h2>
        <p className="mt-1 text-sm text-muted">
          Sample service area. Send your address and we will confirm.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {serviceAreas.map((a) => (
            <li key={a} className="rounded-full bg-mist px-3.5 py-1.5 text-sm">
              {a}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-navy/10 p-8">
        <h2 className="font-display text-lg font-extrabold">
          What happens next
        </h2>
        <ol className="mt-5 space-y-5">
          {next.map((n, i) => (
            <li key={n.title} className="flex gap-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue font-display text-sm font-bold text-white">
                {i + 1}
              </span>
              <div>
                <p className="font-display font-bold">{n.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted">
                  {n.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
