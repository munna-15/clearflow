import { FileText, MessagesSquare, PhoneCall, Sparkles } from "lucide-react";

const commitments = [
  {
    Icon: FileText,
    title: "The price comes before the wrench",
    body: "You get a written estimate to approve or decline before work starts. If we find something new, we stop and ask.",
  },
  {
    Icon: MessagesSquare,
    title: "We explain what we find",
    body: "Plain language, no jargon. Where possible, we show you the failed part or the camera footage.",
  },
  {
    Icon: Sparkles,
    title: "Clean work areas",
    body: "Drop cloths, shoe covers, and a final wipe-down. The job is not finished until the space is tidy.",
  },
  {
    Icon: PhoneCall,
    title: "A way to reach us afterward",
    body: "If something does not look right after we leave, call the same number and we will come back to look.",
  },
];

export function WhyChoose() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="why-heading">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue">
            Why ClearFlow
          </p>
          <h2
            id="why-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            What you can expect when you hire us
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            These are the working standards this demo brand is built around. A
            real company would replace them with its own verified policies.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {commitments.map(({ Icon, title, body }) => (
            <li
              key={title}
              className="rounded-2xl border border-navy/10 bg-mist p-8 transition-shadow hover:shadow-md"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue text-white">
                <Icon aria-hidden className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
