import type { SiteImage } from "./images";

export type Comparison = {
  id: string;
  category: string;
  /** Short label for the selector, kept brief so all three fit on one line. */
  short: string;
  title: string;
  description: string;
  covers: string[];
  serviceId: string;
  before: SiteImage;
  after: SiteImage;
};

/** Optimized WebP comparison images from /public/images-webp. */
const photo = (file: string, alt: string): SiteImage => ({
  src: `/images-webp/${file}`,
  alt,
  width: 1200,
  height: 896,
});

/**
 * Illustrative concept comparisons, not real client jobs.
 * Use the same framing and camera angle in each before/after pair.
 */
export const comparisons: Comparison[] = [
  {
    id: "bathroom",
    category: "Bathroom upgrade",
    short: "Bathroom",
    title: "Worn fixtures replaced, leaks gone",
    description:
      "A concept showing how new fixtures and properly connected supply lines refresh a bathroom that has started to show its age.",
    covers: [
      "New vanity faucet and drain",
      "Shower valve replacement",
      "Leak-free, tested connections",
    ],
    serviceId: "bathroom-kitchen",
    before: photo(
      "before-bathroom.webp",
      "Concept image of an older bathroom with worn fixtures",
    ),
    after: photo(
      "after-bathroom.webp",
      "Concept image of the same bathroom with new fixtures",
    ),
  },
  {
    id: "kitchen",
    category: "Kitchen plumbing",
    short: "Kitchen",
    title: "A faucet and sink that work properly",
    description:
      "A concept showing a dripping, outdated kitchen setup replaced with a modern faucet, clean supply lines, and a tidy drain connection.",
    covers: [
      "Pull-down faucet installation",
      "New supply lines and shutoffs",
      "Drain and disposal hookup",
    ],
    serviceId: "bathroom-kitchen",
    before: photo(
      "before-kitchen.webp",
      "Concept image of an older kitchen sink with a worn faucet",
    ),
    after: photo(
      "after-kitchen.webp",
      "Concept image of the same kitchen sink with a new faucet",
    ),
  },
  {
    id: "water-heater",
    category: "Water heater",
    short: "Water heater",
    title: "An aging tank, replaced safely",
    description:
      "A concept showing an old, corroded water heater replaced with a new unit, with proper venting and shutoffs.",
    covers: [
      "Removal of the old unit",
      "New tank installation",
      "Venting and safety checks",
    ],
    serviceId: "water-heater",
    before: photo(
      "before-install.webp",
      "Concept image of an old, corroded tank water heater",
    ),
    after: photo(
      "after-install.webp",
      "Concept image of the same space with a new water heater",
    ),
  },
];
