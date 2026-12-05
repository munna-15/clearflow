import type { ImageKey } from "./images";

export type ServiceDetail = {
  problem: string;
  includes: string[];
  approach: string;
};

/** Keyed by service id from src/config/site.ts */
export const serviceDetails: Record<string, ServiceDetail> = {
  "emergency-plumbing": {
    problem:
      "A pipe has burst, a toilet is overflowing, or the water will not shut off. Every minute matters when water is spreading through a home.",
    includes: [
      "Phone guidance on shutting off the water",
      "Fast on-site diagnosis",
      "A temporary stop-gap repair when needed",
      "Clear options for the permanent fix",
    ],
    approach:
      "We stop the damage first, then walk you through repair options once the situation is under control.",
  },
  "drain-cleaning": {
    problem:
      "Sinks drain slowly, tubs back up, or the same clog keeps coming back.",
    includes: [
      "Cable and hydro-jetting equipment",
      "Kitchen, bathroom, and floor drains",
      "A quick check of the main line",
      "Tips to prevent repeat clogs",
    ],
    approach:
      "We clear the blockage mechanically and check the line so you know whether it was a one-off or a pattern.",
  },
  "water-heater": {
    problem:
      "Showers run cold, the tank is leaking, or the unit is noisy and getting old.",
    includes: [
      "Repair and replacement estimates",
      "Tank and tankless options",
      "Haul-away of the old unit",
      "Safety and venting checks",
    ],
    approach:
      "We tell you honestly whether a repair makes sense or replacement is the better value.",
  },
  "leak-detection": {
    problem:
      "Your water bill climbed, a wall feels damp, or you hear running water when everything is off.",
    includes: [
      "Non-invasive leak location",
      "Pipe repair and replacement of damaged sections",
      "Pressure and moisture checks",
      "Written notes you can share with your insurer",
    ],
    approach:
      "We locate the leak before cutting into walls, so repairs stay as small as possible.",
  },
  "sewer-line": {
    problem:
      "Several drains back up at once, or you smell sewage in the house or yard.",
    includes: [
      "Camera inspection of the main line",
      "Root and blockage clearing",
      "Spot repair options",
      "A walkthrough of the camera footage",
    ],
    approach:
      "We show you what the camera sees, so decisions about repair are based on evidence.",
  },
  "bathroom-kitchen": {
    problem:
      "You are replacing fixtures, planning a remodel, or tired of a faucet that will not stop dripping.",
    includes: [
      "Faucets, sinks, and toilets",
      "Vanities and shower valves",
      "Disposal and dishwasher hookups",
      "Remodel rough-in and finish plumbing",
    ],
    approach:
      "We work around your remodel schedule and test every connection before we leave.",
  },
};

export const emergencySteps = [
  {
    title: "Shut off the water",
    body: "Close the valve at the fixture, or the main valve for the whole house. Most main valves are near the water meter or where the line enters the home.",
  },
  {
    title: "Stay clear of electricity",
    body: "Keep away from outlets, cords, and appliances near standing water. If you smell gas, leave the house and call your gas utility or 911.",
  },
  {
    title: "Call and send a photo",
    body: "Tell us what you see. A photo of the leak or the damaged fixture helps the technician arrive with the right parts.",
  },
];

export type HomeProject = {
  image: ImageKey;
  title: string;
  description: string;
  category: string;
  className: string;
};

export const homeProjects: HomeProject[] = [
  {
    image: "projectKitchen",
    title: "Kitchen faucet and sink install",
    description: "New pull-down faucet, supply lines, and drain connection.",
    category: "Kitchen",
    className: "md:col-span-7 aspect-[4/3]",
  },
  {
    image: "projectBathroom",
    title: "Bathroom fixture upgrade",
    description: "Vanity, shower valve, and toilet replaced together.",
    category: "Bathroom",
    className: "md:col-span-5 aspect-[4/3] md:aspect-auto",
  },
  {
    image: "projectInstall",
    title: "Whole-home repiping",
    description: "Neatly routed supply lines with labeled shutoff valves.",
    category: "Repiping",
    className: "md:col-span-12 aspect-[16/8]",
  },
];

export const feedback = [
  {
    quote:
      "They told me what was wrong with the water heater, gave me two options, and let me choose.",
    who: "Sample homeowner, Hyde Park",
    topic: "Water heater",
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
];

export const faqs = [
  {
    q: "Do you charge for estimates?",
    a: "In this demo, quotes are free. A real company should replace this answer with its actual estimate policy, including any diagnostic fees.",
  },
  {
    q: "What counts as a plumbing emergency?",
    a: "Burst or actively leaking pipes, sewage backing up, no water to the home, or a suspected leak from a gas-fired water heater. If you are unsure, call and describe what you see.",
  },
  {
    q: "What should I do before the plumber arrives?",
    a: "Shut off the water at the fixture or the main valve, move belongings away from the water, and take a photo of the problem if it is safe to do so.",
  },
  {
    q: "How do I know the price before work starts?",
    a: "After the technician diagnoses the problem, you receive a written estimate. Work begins only after you approve it, and we stop and ask if we find something new.",
  },
  {
    q: "Can you work on commercial properties?",
    a: "Yes. Commercial plumbing is part of this demo brand's scope, including restaurants, offices, and small retail spaces.",
  },
  {
    q: "Which areas do you serve?",
    a: "The sample service area covers Austin and nearby communities listed on this page. Send your address with your request and we will confirm.",
  },
  {
    q: "Is this a real plumbing company?",
    a: "No. ClearFlow Plumbing is a fictional brand created to demonstrate website design. Do not rely on any details here for real service.",
  },
];
