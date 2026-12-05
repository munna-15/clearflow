import type { LucideIcon } from "lucide-react";
import {
  ClipboardCheck,
  Eye,
  Handshake,
  Headset,
  Home,
  PhoneCall,
  RotateCcw,
  Wrench,
} from "lucide-react";
import type { ImageKey } from "./images";

export const mission = {
  label: "Our mission",
  statement:
    "Make plumbing less stressful by explaining the problem, the options, and the price in plain language before any work begins.",
  supporting:
    "This is the working philosophy this demo brand is built around. A real company would replace it with its own verified mission.",
  inPractice: [
    {
      title: "We explain",
      body: "What failed, why it failed, and what it means for your home.",
    },
    {
      title: "We quote",
      body: "A written estimate with options, before any work starts.",
    },
    {
      title: "You decide",
      body: "No pressure. If we find something new, we stop and ask first.",
    },
  ],
};

export type Value = {
  id: string;
  title: string;
  headline: string;
  body: string;
  onTheJob: string;
  wontDo: string;
  Icon: LucideIcon;
};

export const values: Value[] = [
  {
    id: "clarity",
    title: "Clarity first",
    headline: "You should never have to guess what you are paying for.",
    body: "Before any work starts, you hear what failed, what your options are, and what each one costs.",
    onTheJob:
      "We show you the failed part or walk through the camera footage, and put the estimate in writing.",
    wontDo: "Hand you a single total with no explanation behind it.",
    Icon: Eye,
  },
  {
    id: "respect",
    title: "Respect for your home",
    headline: "Your home is not a job site.",
    body: "Floor covers, shoe covers, and a tidy work area are part of the job, not an upgrade.",
    onTheJob:
      "We protect floors, keep tools off your furniture, and wipe down the area before we leave.",
    wontDo: "Leave debris, dirty footprints, or packaging behind.",
    Icon: Home,
  },
  {
    id: "honesty",
    title: "Honest recommendations",
    headline: "The right fix, not the biggest one.",
    body: "If a repair makes sense, we say so. If replacement is the better value, we explain why.",
    onTheJob:
      "We lay out repair and replacement side by side, with the trade-offs of each.",
    wontDo: "Push a replacement when a repair would hold up.",
    Icon: Handshake,
  },
  {
    id: "follow-through",
    title: "Follow-through",
    headline: "The visit does not end when the truck leaves.",
    body: "If something does not look right afterward, you can call us back and we will take a look.",
    onTheJob:
      "We test everything with you and leave a direct number for questions.",
    wontDo: "Disappear once the job is done.",
    Icon: RotateCcw,
  },
];

export type Expectation = {
  short: string;
  stage: string;
  summary: string;
  items: { title: string; detail: string }[];
  receive: string;
};

export const expectations: Expectation[] = [
  {
    short: "Before",
    stage: "Before the visit",
    summary: "We make sure the right person arrives with the right tools.",
    items: [
      {
        title: "A response with a time window",
        detail:
          "You hear back quickly, with a clear window instead of an all-day wait.",
      },
      {
        title: "A few questions about the problem",
        detail:
          "What you see, hear, and smell helps us bring the right parts and equipment.",
      },
      {
        title: "A heads-up when we are on the way",
        detail: "A call or text before the technician arrives.",
      },
    ],
    receive: "A confirmed time window and a name to look for.",
  },
  {
    short: "During",
    stage: "During the visit",
    summary: "You see what we see, and approve the plan before work begins.",
    items: [
      {
        title: "A look at the problem together",
        detail:
          "The technician shows you what they found and explains it in plain language.",
      },
      {
        title: "A written estimate with options",
        detail:
          "You approve the price before any work starts. If something new turns up, we stop and ask.",
      },
      {
        title: "A protected work area",
        detail:
          "Floor covers and shoe covers, and tools kept off your furniture.",
      },
    ],
    receive: "A written estimate you can approve or decline.",
  },
  {
    short: "After",
    stage: "After the visit",
    summary: "We do not leave until the work is tested and explained.",
    items: [
      {
        title: "Everything tested with you",
        detail:
          "We run the fixtures and check connections together before we leave.",
      },
      {
        title: "A walkthrough of what was done",
        detail: "What we changed, why, and how to avoid a repeat.",
      },
      {
        title: "A direct number for questions",
        detail: "If something does not look right later, call the same number.",
      },
    ],
    receive: "A summary of the work and a number to call back.",
  },
];

export type TeamRole = {
  title: string;
  when: string;
  body: string;
  Icon: LucideIcon;
};

export const roles: TeamRole[] = [
  {
    title: "Service technicians",
    when: "In your home",
    body: "Diagnose the problem, explain the options, and do the work you approve.",
    Icon: Wrench,
  },
  {
    title: "Dispatch",
    when: "When you first call",
    body: "Understands how urgent the problem is and gets the right person scheduled.",
    Icon: PhoneCall,
  },
  {
    title: "Estimators",
    when: "For larger projects",
    body: "Prepare clear written estimates for repipes, sewer repair, and remodel plumbing.",
    Icon: ClipboardCheck,
  },
  {
    title: "Customer care",
    when: "Before and after a visit",
    body: "Answers questions and makes sure follow-up concerns are handled.",
    Icon: Headset,
  },
];

export const workplace: {
  image: ImageKey;
  label: string;
  title: string;
  body: string;
  figureClass: string;
  imageClass: string;
}[] = [
  {
    image: "drain",
    label: "Preparation",
    title: "Equipment ready for the job",
    body: "We aim to arrive with the right tools for the problem you described.",
    figureClass: "md:col-span-7",
    imageClass: "h-64 sm:h-80 md:h-[26rem]",
  },
  {
    image: "waterHeater",
    label: "Installation",
    title: "Careful, tidy installs",
    body: "Clean connections, labeled shutoffs, and a final check before we leave.",
    figureClass: "md:col-span-5",
    imageClass: "h-64 sm:h-80 md:h-[26rem]",
  },
  {
    image: "leak",
    label: "Diagnosis",
    title: "Find the cause before the repair",
    body: "We locate the real source first, so the repair solves the problem instead of hiding it.",
    figureClass: "md:col-span-12",
    imageClass: "h-64 sm:h-80 md:h-[22rem]",
  },
];
