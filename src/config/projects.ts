import type { ImageKey } from "./images";

export type ProjectCategory = {
  id: string;
  label: string;
};

export const projectCategories: ProjectCategory[] = [
  { id: "kitchen-bath", label: "Kitchen & bath" },
  { id: "water-heaters", label: "Water heaters" },
  { id: "leaks-repiping", label: "Leaks & repiping" },
  { id: "drains-sewer", label: "Drains & sewer" },
];

export type Project = {
  id: string;
  category: string;
  title: string;
  summary: string;
  situation: string;
  covers: string[];
  image: ImageKey;
  serviceId: string;
};

/** Illustrative sample projects. None of these are real completed client jobs. */
export const projects: Project[] = [
  {
    id: "kitchen-faucet-sink",
    category: "kitchen-bath",
    title: "Kitchen faucet and sink installation",
    summary:
      "A dripping, outdated faucet replaced with a modern pull-down model and clean connections.",
    situation:
      "Sample scenario: a kitchen faucet that drips overnight and a sink base with old, corroded supply lines.",
    covers: [
      "Pull-down faucet installation",
      "New supply lines and shutoff valves",
      "Drain and disposal connection",
      "Leak test before we leave",
    ],
    image: "projectKitchen",
    serviceId: "bathroom-kitchen",
  },
  {
    id: "bathroom-fixture-upgrade",
    category: "kitchen-bath",
    title: "Bathroom fixture upgrade",
    summary:
      "Vanity, shower valve, and toilet replaced together so everything matches and works.",
    situation:
      "Sample scenario: a bathroom with a running toilet, a leaking shower valve, and a worn vanity faucet.",
    covers: [
      "Vanity faucet and drain",
      "Shower valve replacement",
      "Toilet installation and seal",
      "Full pressure and leak check",
    ],
    image: "projectBathroom",
    serviceId: "bathroom-kitchen",
  },
  {
    id: "water-heater-replacement",
    category: "water-heaters",
    title: "Tank water heater replacement",
    summary:
      "An aging tank removed and a new unit installed with proper venting and shutoffs.",
    situation:
      "Sample scenario: a ten-plus-year-old tank leaking at the base, with lukewarm showers beforehand.",
    covers: [
      "Removal and haul-away of the old unit",
      "New tank installation",
      "Venting, gas, and safety checks",
      "A walkthrough of the shutoffs",
    ],
    image: "waterHeater",
    serviceId: "water-heater",
  },
  {
    id: "whole-home-repipe",
    category: "leaks-repiping",
    title: "Whole-home repiping",
    summary:
      "Neatly routed supply lines with labeled shutoff valves throughout the house.",
    situation:
      "Sample scenario: aging supply lines with repeated pinhole leaks and inconsistent water pressure.",
    covers: [
      "New supply lines to every fixture",
      "Labeled shutoff valves",
      "Pressure testing",
      "Drywall access kept as small as possible",
    ],
    image: "projectInstall",
    serviceId: "leak-detection",
  },
  {
    id: "hidden-leak-repair",
    category: "leaks-repiping",
    title: "Hidden leak located and repaired",
    summary:
      "A rising water bill traced to a leaking joint before any wall was opened.",
    situation:
      "Sample scenario: a water bill that climbed month after month, with no visible leak anywhere in the home.",
    covers: [
      "Meter and pressure checks",
      "Non-invasive leak location",
      "Repair of the damaged section",
      "Notes you can share with your insurer",
    ],
    image: "leak",
    serviceId: "leak-detection",
  },
  {
    id: "sewer-camera-inspection",
    category: "drains-sewer",
    title: "Sewer camera inspection",
    summary:
      "A camera shows the real condition of the main line, so the repair matches the problem.",
    situation:
      "Sample scenario: several drains backing up at once, with a sewage smell near the cleanout.",
    covers: [
      "Camera inspection of the main line",
      "Review of the footage with you",
      "Root and blockage clearing",
      "Repair options based on what we saw",
    ],
    image: "sewer",
    serviceId: "sewer-line",
  },
  {
    id: "stubborn-drain-clearing",
    category: "drains-sewer",
    title: "Stubborn drain cleared with a cable machine",
    summary:
      "A repeat clog removed mechanically, with advice on keeping it from coming back.",
    situation:
      "Sample scenario: a floor drain that backed up every few weeks despite store-bought drain cleaners.",
    covers: [
      "Cable machine clearing",
      "Check of the connected line",
      "Flow test after clearing",
      "Tips to prevent a repeat",
    ],
    image: "drain",
    serviceId: "drain-cleaning",
  },
];

export type SampleFeedback = {
  quote: string;
  who: string;
  topic: string;
  featured?: boolean;
};

/** Written examples of the experience this demo brand aims for. Not real reviews. */
export const sampleFeedback: SampleFeedback[] = [
  {
    quote:
      "They told me what was wrong with the water heater, gave me two options, and let me choose. Nobody pushed me toward the expensive one.",
    who: "Sample homeowner, Hyde Park",
    topic: "Water heater",
    featured: true,
  },
  {
    quote:
      "The technician laid down floor covers and cleaned up after. I barely knew anyone had been here.",
    who: "Sample homeowner, Mueller",
    topic: "Bathroom plumbing",
  },
  {
    quote:
      "I called in the evening about a leak and someone walked me through the shutoff right away.",
    who: "Sample homeowner, Cedar Park",
    topic: "Emergency call",
  },
  {
    quote:
      "They showed me the camera footage of the sewer line before recommending anything.",
    who: "Sample homeowner, Round Rock",
    topic: "Sewer line",
  },
  {
    quote:
      "The written estimate matched the final bill, and they called to check in a few days later.",
    who: "Sample business owner, South Congress",
    topic: "Commercial plumbing",
  },
];

export const reputationSteps = [
  {
    title: "We ask after the visit",
    body: "A short follow-up asks how the visit went and whether anything needs attention.",
  },
  {
    title: "Real reviews, shown as written",
    body: "A real company would link its verified review profiles and show feedback unedited.",
  },
  {
    title: "Concerns get a response",
    body: "If something was not right, a person calls back and works to put it right.",
  },
];
