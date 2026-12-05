import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { QuoteForm } from "@/components/contact/QuoteForm";
import { ContactSidebar } from "@/components/contact/ContactSidebar";
import { isServiceId } from "@/lib/quote";

export const metadata: Metadata = {
  title: "Contact & Free Quote",
  description:
    "Demo site: request a free plumbing quote from ClearFlow Plumbing in Austin, Texas, or call the sample emergency line. Form submissions are not sent to a real business.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Free Quote | ClearFlow Plumbing",
    description: "Request a free quote or call. Demonstration brand.",
    url: "/contact",
  },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ContactPage({ searchParams }: Props) {
  const params = await searchParams;
  const service = first(params.service);
  const address = first(params.address);

  return (
    <>
      <ContactHero />

      <section className="bg-mist py-16 lg:py-24" aria-label="Quote request">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div id="quote-form" className="scroll-mt-32 lg:col-span-7">
            <QuoteForm
              initialService={isServiceId(service) ? service : ""}
              initialAddress={address ? address.slice(0, 120) : ""}
            />
          </div>
          <div className="lg:col-span-5">
            <ContactSidebar />
          </div>
        </div>
      </section>
    </>
  );
}
