import { BadgeCheck, ClipboardList, Search, Wrench } from "lucide-react";

const steps = [
  {
    Icon: ClipboardList,
    title: "You call or send a request",
    body: "Describe the problem and share photos if you have them. Emergencies get a call back first.",
  },
  {
    Icon: Search,
    title: "We diagnose and quote",
    body: "A technician finds the cause and gives you a clear estimate with the options available.",
  },
  {
    Icon: Wrench,
    title: "We do the work",
    body: "Once you approve, we repair or install, protect your floors, and test everything.",
  },
  {
    Icon: BadgeCheck,
    title: "We walk you through it",
    body: "You see the finished work, hear what was done, and get tips to prevent a repeat.",
  },
];

export function Process() {
  return (
    <section
      className="bg-mist py-20 lg:py-28"
      aria-labelledby="process-heading"
    >
      <div className="shell">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue">
            How it works
          </p>
          <h2
            id="process-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            From first call to finished work
          </h2>
        </div>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span
            aria-hidden
            className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-blue/30 lg:block"
          />
          {steps.map(({ Icon, title, body }, i) => (
            <li key={title} className="relative text-center lg:px-2">
              <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border-4 border-mist bg-blue text-white shadow-md">
                <Icon aria-hidden className="h-7 w-7" />
              </span>
              <p className="mt-5 font-display text-sm font-bold text-blue">
                Step {i + 1}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold">{title}</h3>
              <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
