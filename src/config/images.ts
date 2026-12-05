export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Optimized WebP images served from /public/images-webp.
 * Original files are kept separately as backups.
 */
export const images = {
  hero: {
    src: "/images-webp/hero-plumber-home.webp",
    alt: "A plumber in navy work overalls adjusting a kitchen faucet in a modern home",
    width: 1672,
    height: 941,
  },
  emergency: {
    src: "/images-webp/service-emergency.webp",
    alt: "A technician shutting off water under a kitchen sink during an emergency call",
    width: 1448,
    height: 1086,
  },
  drain: {
    src: "/images-webp/service-drain.webp",
    alt: "A plumber feeding a drain-cleaning cable into a floor drain",
    width: 1448,
    height: 1086,
  },
  waterHeater: {
    src: "/images-webp/service-water-heater.webp",
    alt: "A technician inspecting a tank water heater in a garage",
    width: 1448,
    height: 1086,
  },
  leak: {
    src: "/images-webp/service-leak.webp",
    alt: "A plumber checking a copper pipe joint for a leak",
    width: 1448,
    height: 1086,
  },
  sewer: {
    src: "/images-webp/service-sewer.webp",
    alt: "A technician lowering an inspection camera into a sewer cleanout",
    width: 1448,
    height: 1086,
  },
  bathKitchen: {
    src: "/images-webp/service-bath-kitchen.webp",
    alt: "A newly installed kitchen faucet and sink in a bright modern kitchen",
    width: 1448,
    height: 1086,
  },
  about: {
    src: "/images-webp/about-team.webp",
    alt: "Illustrative portrait of a plumbing crew beside a service van",
    width: 1586,
    height: 992,
  },
  projectKitchen: {
    src: "/images-webp/project-kitchen.webp",
    alt: "Sample kitchen plumbing installation with a pull-down faucet",
    width: 1448,
    height: 1086,
  },
  projectBathroom: {
    src: "/images-webp/project-bathroom.webp",
    alt: "Sample bathroom with a new vanity, shower valve, and fixtures",
    width: 1448,
    height: 1086,
  },
  projectInstall: {
    src: "/images-webp/project-install.webp",
    alt: "Sample whole-home repiping with neatly routed pipes",
    width: 1448,
    height: 1086,
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
