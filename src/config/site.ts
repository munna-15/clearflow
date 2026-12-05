import { brand, brandFullName } from "./brand";
import { areas } from "./area-map";
import type { ImageKey } from "./images";

/** Demo sites stay out of search engines until NEXT_PUBLIC_ALLOW_INDEXING=true. */
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const site = {
  name: brandFullName,
  tagline: brand.tagline,
  description: brand.description,
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? brand.siteUrl).replace(/\/$/, ""),
  phone: { display: brand.phone.display, href: `tel:${brand.phone.e164}` },
  email: brand.email,
  address: brand.address,
  hours: brand.hours,
  demoNotice: brand.demoNotice,
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Reviews & Projects", href: "/reviews-projects" },
    { label: "Contact", href: "/contact" },
  ],
  quoteHref: "/contact",
};

export type Service = {
  id: string;
  title: string;
  summary: string;
  image: ImageKey;
};

export const services: Service[] = [
  {
    id: "emergency-plumbing",
    title: "Emergency Plumbing",
    summary:
      "Burst pipe, overflowing toilet, no water at all. We help you stop the damage first, then explain the permanent fix.",
    image: "emergency",
  },
  {
    id: "drain-cleaning",
    title: "Drain Cleaning",
    summary:
      "Slow sinks and repeat clogs, cleared with professional equipment instead of another bottle of chemicals.",
    image: "drain",
  },
  {
    id: "water-heater",
    title: "Water Heater Repair & Installation",
    summary:
      "Cold showers or a tank that is showing its age. We repair what is worth repairing and replace what is not.",
    image: "waterHeater",
  },
  {
    id: "leak-detection",
    title: "Leak Detection & Pipe Repair",
    summary:
      "A rising water bill or a damp wall usually means a hidden leak. We find the source before opening anything up.",
    image: "leak",
  },
  {
    id: "sewer-line",
    title: "Sewer Line Services",
    summary:
      "Camera inspection and repair for backups, slow main lines, and roots, with the findings shown to you.",
    image: "sewer",
  },
  {
    id: "bathroom-kitchen",
    title: "Bathroom & Kitchen Plumbing",
    summary:
      "Faucets, toilets, vanities, and remodel rough-ins, installed cleanly and tested before we leave.",
    image: "bathKitchen",
  },
];

/** Derived from the map data, so the area names live in one place (src/config/area-map.ts). */
export const serviceAreas = areas.map((a) => a.name);
