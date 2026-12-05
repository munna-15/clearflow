import { ChevronDown, Phone } from "lucide-react";
import { faqs } from "@/config/home";
import { site } from "@/config/site";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export function Faq() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="faq-heading">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Common questions
          </h2>

          <div className="mt-8 rounded-2xl bg-mist p-6">
            <p className="font-display font-bold">Still have a question?</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Call and describe what is happening. No pressure.
            </p>
            <a
              href={site.phone.href}
              className="mt-4 inline-flex items-center gap-2 font-bold text-blue hover:underline"
            >
              <Phone aria-hidden className="h-4 w-4" />
              {site.phone.display}
            </a>
          </div>
        </div>

        <div className="divide-y divide-navy/10 border-y border-navy/10 lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-lg font-bold hover:text-blue">
                {f.q}
                <ChevronDown
                  aria-hidden
                  className="h-5 w-5 shrink-0 text-blue transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  );
}
