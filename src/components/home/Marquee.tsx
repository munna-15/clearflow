import { Droplets } from "lucide-react";
import { services } from "@/config/site";

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {services.map((s) => (
        <li
          key={s.id}
          className="flex items-center gap-10 whitespace-nowrap font-display text-xl font-bold"
        >
          {s.title}
          <Droplets aria-hidden className="h-4 w-4 text-orange" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="Services we offer"
      className="marquee overflow-hidden bg-navy py-5 text-white"
    >
      <div className="[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
