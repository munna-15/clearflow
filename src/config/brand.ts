export type BrandHours = { days: string; time: string };

/**
 * SINGLE SOURCE OF TRUTH for everything that changes from client to client.
 * Edit this file first. The full checklist is in docs/CLIENT-CUSTOMIZATION.md.
 *
 * Colors: `navy` is the dark base, `blue` the primary accent, `orange` the
 * action color (buttons use navy text on it, so keep it light enough for
 * readable contrast).
 */
export const brand = {
  /** true = demo wording in titles and structured data. Set false at launch. */
  isDemo: true,

  name: { first: "ClearFlow", second: "Plumbing" },
  tagline: "Residential and commercial plumbing in Austin, Texas",
  description:
    "ClearFlow Plumbing is a demonstration brand showing a residential and commercial plumbing website for Austin, Texas.",

  /** schema.org type: Plumber, HVACBusiness, Electrician, ... */
  schemaType: "Plumber",

  /** Fallback only. Production uses NEXT_PUBLIC_SITE_URL from the environment. */
  siteUrl: "https://clearflow-demo.example",

  location: { city: "Austin", region: "TX", regionName: "Texas" },

  phone: { display: "(512) 555-0142", e164: "+15125550142" },
  email: "hello@clearflow-demo.example",

  address: {
    street: "100 Demo Street",
    city: "Austin",
    region: "TX",
    postalCode: "78701",
    country: "US",
  },

  hours: [
    { days: "Monday to Friday", time: "7:00 AM to 6:00 PM" },
    { days: "Saturday", time: "8:00 AM to 2:00 PM" },
    { days: "Emergency calls", time: "Sample: 24 hours a day" },
  ] as BrandHours[],

  /** Full URLs of real profiles (Google Business, Facebook, ...). Empty for the demo. */
  social: [] as string[],

  colors: {
    navy: "#10243a",
    blue: "#1677c8",
    orange: "#f28b35",
    mist: "#f5f7fa",
    muted: "#657386",
  },

  demoNotice:
    "ClearFlow Plumbing is a fictional demonstration brand. All business details, reviews, and projects on this site are sample content.",
};

export const brandFullName = `${brand.name.first} ${brand.name.second}`;
