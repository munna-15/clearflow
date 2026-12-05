import type { ImageKey } from "./images";

export type ServicePage = {
  id: string;
  title: string;
  short: string;
  tagline: string;
  image: ImageKey;
  problem: string;
  signs: string[];
  includes: string[];
  approach: { title: string; body: string }[];
  note?: string;
  cta: string;
  faqs: { q: string; a: string }[];
};

/** Ids must match the ids in src/config/site.ts so footer and homepage links resolve. */
export const servicePages: ServicePage[] = [
  {
    id: "emergency-plumbing",
    title: "Emergency Plumbing",
    short: "Emergency",
    tagline: "Help when the water will not wait.",
    image: "emergency",
    problem:
      "A burst pipe or an overflowing toilet can soak floors, drywall, and belongings within minutes. What you need first is calm direction, then a technician who can stop the damage and explain what comes next.",
    signs: [
      "Water spraying or pooling from a pipe",
      "A toilet overflowing and not stopping",
      "No water anywhere in the house",
      "Sewage backing up into drains",
      "Water coming through a ceiling",
    ],
    includes: [
      "Phone guidance on shutting off the water",
      "Fast on-site diagnosis",
      "Temporary stop-gap repair when needed",
      "Clear options and a written estimate for the permanent fix",
      "Photos and notes you can share with your insurer",
    ],
    approach: [
      {
        title: "Stop the damage",
        body: "We help you shut off the water, then contain the problem so it cannot spread.",
      },
      {
        title: "Find the cause",
        body: "We diagnose what failed and why, so the repair addresses the real problem.",
      },
      {
        title: "Explain your options",
        body: "You get a clear estimate for the permanent fix and decide how to proceed.",
      },
    ],
    note: "If you smell gas, leave the house and call your gas utility or 911 before calling a plumber.",
    cta: "Request emergency help",
    faqs: [
      {
        q: "What should I do while I wait for a technician?",
        a: "Shut off the water at the fixture or the main valve, move belongings away from the water, and stay clear of outlets and cords near standing water.",
      },
      {
        q: "Will I get a price before work begins?",
        a: "Yes. Even in an emergency, we explain the options and the estimate before starting the permanent repair.",
      },
    ],
  },
  {
    id: "drain-cleaning",
    title: "Drain Cleaning",
    short: "Drains",
    tagline: "Clear the clog, and find out why it keeps coming back.",
    image: "drain",
    problem:
      "A slow drain is usually a blockage that is still growing. Store-bought chemicals can open a small channel for a while, but they rarely remove the buildup that caused it.",
    signs: [
      "Sinks or tubs that drain slowly",
      "Gurgling sounds from drains",
      "The same clog returning every few weeks",
      "Bad odors coming from a drain",
    ],
    includes: [
      "Cable machines and hydro-jetting equipment",
      "Kitchen, bathroom, laundry, and floor drains",
      "A quick check of the main line",
      "Tips to prevent repeat clogs",
    ],
    approach: [
      {
        title: "Locate the blockage",
        body: "We work out whether it is a single fixture or a shared line.",
      },
      {
        title: "Clear it mechanically",
        body: "Professional equipment removes the buildup instead of punching a hole through it.",
      },
      {
        title: "Check the flow",
        body: "We test the drain and tell you whether this looks like a one-off or a pattern.",
      },
    ],
    cta: "Get a drain cleaning quote",
    faqs: [
      {
        q: "Are chemical drain cleaners a good idea?",
        a: "They can damage some pipes and are hard on older plumbing. We recommend mechanical clearing for stubborn clogs.",
      },
      {
        q: "How can I prevent clogs?",
        a: "Keep grease out of kitchen drains, use hair catchers in showers, and flush only toilet paper. We share more specific tips after each visit.",
      },
    ],
  },
  {
    id: "water-heater",
    title: "Water Heater Repair & Installation",
    short: "Water heaters",
    tagline: "Hot water you do not have to think about.",
    image: "waterHeater",
    problem:
      "When a water heater fails, the question is usually whether to repair it or replace it. The answer depends on the unit's age, condition, and what the repair would cost.",
    signs: [
      "Showers that run lukewarm or cold",
      "Rumbling or popping sounds from the tank",
      "Water pooling around the base",
      "Rust-colored hot water",
    ],
    includes: [
      "Repair and replacement estimates",
      "Tank and tankless options",
      "Removal of the old unit",
      "Venting, gas, and safety checks",
    ],
    approach: [
      {
        title: "Inspect the unit",
        body: "We check age, leaks, venting, and the heating components.",
      },
      {
        title: "Compare repair and replacement",
        body: "You get an honest recommendation with the cost of each path.",
      },
      {
        title: "Install and test",
        body: "We install, check for leaks and safe operation, and show you the shutoffs.",
      },
    ],
    cta: "Get a water heater quote",
    faqs: [
      {
        q: "How do I know if I should repair or replace?",
        a: "A newer unit with a single failed part is often worth repairing. An older tank that is leaking usually is not. We explain both options.",
      },
      {
        q: "Tank or tankless?",
        a: "It depends on your household, space, and budget. We outline the trade-offs so you can choose.",
      },
    ],
  },
  {
    id: "leak-detection",
    title: "Leak Detection & Pipe Repair",
    short: "Leaks",
    tagline: "Find the leak before opening the wall.",
    image: "leak",
    problem:
      "Hidden leaks waste water and slowly damage walls, floors, and foundations. The hard part is finding the exact source without tearing out more than necessary.",
    signs: [
      "A water bill that climbed for no clear reason",
      "Damp spots or stains on walls and ceilings",
      "The sound of running water when everything is off",
      "Musty smells or visible mold",
    ],
    includes: [
      "Non-invasive leak location",
      "Pressure and moisture checks",
      "Repair or replacement of damaged pipe sections",
      "Written notes you can share with your insurer",
    ],
    approach: [
      {
        title: "Confirm there is a leak",
        body: "We check your meter and system pressure to confirm water is escaping.",
      },
      {
        title: "Pinpoint the source",
        body: "We narrow it down before any cutting, so repairs stay small.",
      },
      {
        title: "Repair and verify",
        body: "We fix the damaged section and retest the system.",
      },
    ],
    cta: "Get a leak detection quote",
    faqs: [
      {
        q: "Do you have to cut into walls to find a leak?",
        a: "Not always. We locate the leak first, and open the wall only where the repair requires it.",
      },
      {
        q: "How can I check for a leak myself?",
        a: "Turn off all water use and watch your water meter. If it keeps moving, water is escaping somewhere.",
      },
    ],
  },
  {
    id: "sewer-line",
    title: "Sewer Line Services",
    short: "Sewer lines",
    tagline: "See what is happening underground before deciding on a fix.",
    image: "sewer",
    problem:
      "When several drains back up at once, the problem is usually in the main line. Roots, buildup, or a damaged section can all be the cause, and guessing wastes time and money.",
    signs: [
      "Multiple drains backing up at the same time",
      "Sewage smell in the house or yard",
      "Wet or unusually green patches in the lawn",
      "Frequent main-line clogs",
    ],
    includes: [
      "Camera inspection of the main line",
      "Root and blockage clearing",
      "Spot repair options",
      "A walkthrough of the camera footage with you",
    ],
    approach: [
      {
        title: "Inspect with a camera",
        body: "A camera shows the actual condition of the line.",
      },
      {
        title: "Show you the findings",
        body: "We review what we see together, so you understand the situation.",
      },
      {
        title: "Recommend the right repair",
        body: "From clearing to spot repair, options are based on what the camera found.",
      },
    ],
    cta: "Get a sewer line quote",
    faqs: [
      {
        q: "What causes sewer backups?",
        a: "Common causes include tree roots, grease and debris buildup, and damaged or shifted pipe sections.",
      },
      {
        q: "Will I see the camera footage?",
        a: "Yes. We walk through it with you so decisions are based on evidence.",
      },
    ],
  },
  {
    id: "bathroom-kitchen",
    title: "Bathroom & Kitchen Plumbing",
    short: "Bath & kitchen",
    tagline: "Fixtures installed cleanly and tested before we leave.",
    image: "bathKitchen",
    problem:
      "Whether you are replacing one faucet or planning a full remodel, the plumbing behind the finish matters. Good installation keeps the new fixtures leak-free and working well.",
    signs: [
      "A faucet that will not stop dripping",
      "A toilet that runs or rocks",
      "Low water pressure at one fixture",
      "A remodel that needs plumbing moved or added",
    ],
    includes: [
      "Faucets, sinks, and toilets",
      "Vanities and shower valves",
      "Garbage disposal and dishwasher hookups",
      "Remodel rough-in and finish plumbing",
    ],
    approach: [
      {
        title: "Plan around your project",
        body: "We coordinate with your remodel schedule and fixture choices.",
      },
      {
        title: "Install carefully",
        body: "We protect your finishes and make clean, accessible connections.",
      },
      {
        title: "Test every connection",
        body: "We check for leaks and proper drainage before we leave.",
      },
    ],
    cta: "Get a bath or kitchen quote",
    faqs: [
      {
        q: "Can you install fixtures I bought myself?",
        a: "In many cases, yes. Tell us what you purchased and we will confirm before the visit.",
      },
      {
        q: "Do you work with remodel contractors?",
        a: "Yes. We can coordinate the plumbing timing with your contractor.",
      },
    ],
  },
];

export const symptoms: { label: string; serviceId: string }[] = [
  { label: "Water is spraying or pooling", serviceId: "emergency-plumbing" },
  { label: "Sink or tub drains slowly", serviceId: "drain-cleaning" },
  { label: "No hot water", serviceId: "water-heater" },
  { label: "Water bill went up", serviceId: "leak-detection" },
  { label: "Damp wall or ceiling stain", serviceId: "leak-detection" },
  { label: "Several drains backing up", serviceId: "sewer-line" },
  { label: "Dripping faucet or running toilet", serviceId: "bathroom-kitchen" },
  { label: "Planning a remodel", serviceId: "bathroom-kitchen" },
];
