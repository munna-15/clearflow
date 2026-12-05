// import Image from "next/image";
// import Link from "next/link";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   Bath,
//   Check,
//   Droplets,
//   Flame,
//   Phone,
//   Siren,
//   Waves,
//   Wrench,
// } from "lucide-react";
// import type { LucideIcon } from "lucide-react";

// import { site } from "@/config/site";
// import { FinalCta } from "@/components/home/FinalCta";

// type Service = {
//   id: string;
//   number: string;
//   title: string;
//   shortTitle: string;
//   description: string;
//   image: string;
//   imageAlt: string;
//   Icon: LucideIcon;
//   benefits: string[];
//   details: string;
// };

// const services: Service[] = [
//   {
//     id: "emergency-plumbing",
//     number: "01",
//     title: "Emergency Plumbing",
//     shortTitle: "Emergency",
//     description:
//       "Unexpected plumbing problems can disrupt your entire day. From burst pipes and sudden leaks to overflowing fixtures, get a clear assessment and practical repair options when you need help.",
//     image: "/images/service-emergency.png",
//     imageAlt: "Professional plumber responding to a residential plumbing issue",
//     Icon: Siren,
//     benefits: [
//       "Burst pipe and urgent leak repairs",
//       "Overflowing toilets and fixtures",
//       "Plumbing problem assessment",
//     ],
//     details: "Urgent plumbing problems",
//   },
//   {
//     id: "drain-cleaning",
//     number: "02",
//     title: "Drain Cleaning",
//     shortTitle: "Drain Cleaning",
//     description:
//       "Slow drains and recurring clogs can make everyday routines frustrating. Identify the cause of the blockage and restore proper drainage with a solution suited to your plumbing system.",
//     image: "/images/service-drain.png",
//     imageAlt: "Plumber inspecting and cleaning a residential drain",
//     Icon: Waves,
//     benefits: [
//       "Kitchen and bathroom drain cleaning",
//       "Recurring clog investigation",
//       "Drain flow and blockage assessment",
//     ],
//     details: "Slow or blocked drains",
//   },
//   {
//     id: "water-heater",
//     number: "03",
//     title: "Water Heater Services",
//     shortTitle: "Water Heaters",
//     description:
//       "No hot water, inconsistent temperatures, or a leaking water heater can interrupt your daily routine. Get help identifying the issue and understanding your repair or replacement options.",
//     image: "/images/service-water-heater.png",
//     imageAlt: "Technician inspecting a residential water heater installation",
//     Icon: Flame,
//     benefits: [
//       "Water heater troubleshooting",
//       "Leak and connection inspection",
//       "Repair and replacement options",
//     ],
//     details: "Water heater problems",
//   },
//   {
//     id: "leak-detection",
//     number: "04",
//     title: "Leak Detection & Repair",
//     shortTitle: "Leak Repair",
//     description:
//       "Hidden leaks can damage walls, floors, cabinets, and other parts of your property. Find the source of the problem and understand the repair needed before work begins.",
//     image: "/images/service-leak.png",
//     imageAlt: "Plumber inspecting pipe connections for a water leak",
//     Icon: Droplets,
//     benefits: [
//       "Visible and hidden leak investigation",
//       "Pipe and fixture leak repairs",
//       "Water connection inspections",
//     ],
//     details: "Leaking pipes and fixtures",
//   },
//   {
//     id: "sewer-line",
//     number: "05",
//     title: "Sewer Line Services",
//     shortTitle: "Sewer Lines",
//     description:
//       "Repeated drain backups, unpleasant odors, and slow drainage throughout your property may point to a sewer line issue. Get the problem assessed and review the appropriate next steps.",
//     image: "/images/service-sewer.png",
//     imageAlt: "Professional technician inspecting an underground sewer line",
//     Icon: Wrench,
//     benefits: [
//       "Sewer line problem assessment",
//       "Recurring backup investigation",
//       "Repair options and recommendations",
//     ],
//     details: "Sewer line concerns",
//   },
//   {
//     id: "bathroom-kitchen",
//     number: "06",
//     title: "Bathroom & Kitchen Plumbing",
//     shortTitle: "Bath & Kitchen",
//     description:
//       "From a dripping faucet to a new sink or shower installation, reliable plumbing makes your kitchen and bathroom work better. Get help with everyday repairs, fixture updates, and installation projects.",
//     image: "/images/service-bath-kitchen.png",
//     imageAlt: "Modern bathroom and kitchen plumbing fixtures",
//     Icon: Bath,
//     benefits: [
//       "Faucet and sink installation",
//       "Toilet and shower plumbing",
//       "Kitchen and bathroom fixture repairs",
//     ],
//     details: "Fixtures and installations",
//   },
// ];

// function ServiceSection({
//   service,
//   reverse,
// }: {
//   service: Service;
//   reverse: boolean;
// }) {
//   const { Icon } = service;

//   return (
//     <article
//       id={service.id}
//       className="scroll-mt-32 rounded-3xl border border-navy/[0.07] bg-white p-4 shadow-[0_12px_40px_rgba(15,35,60,0.035)] sm:p-6 lg:p-8"
//     >
//       <div
//         className={`grid items-center gap-7 lg:grid-cols-2 lg:gap-12 ${
//           reverse ? "lg:[&>*:first-child]:order-2" : ""
//         }`}
//       >
//         {/* Service Image */}
//         <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-slate-100">
//           <Image
//             src={service.image}
//             alt={service.imageAlt}
//             fill
//             sizes="(max-width: 1024px) 100vw, 50vw"
//             className="object-cover transition-transform duration-700 hover:scale-105"
//           />

//           <div className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl border border-white/25 bg-navy/75 text-white shadow-lg backdrop-blur-md sm:left-5 sm:top-5 sm:h-12 sm:w-12">
//             <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
//           </div>

//           <span className="absolute bottom-4 right-4 rounded-full border border-white/25 bg-navy/75 px-3.5 py-2 text-[10px] font-bold tracking-[0.14em] text-white shadow-lg backdrop-blur-md sm:bottom-5 sm:right-5 sm:text-xs">
//             SERVICE {service.number}
//           </span>
//         </div>

//         {/* Service Content */}
//         <div className="px-1 py-2 sm:px-2 lg:px-1">
//           <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange sm:text-sm">
//             {service.details}
//           </p>

//           <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-navy sm:mt-4 sm:text-3xl lg:text-4xl">
//             {service.title}
//           </h2>

//           <p className="mt-4 text-sm leading-7 text-muted sm:mt-5 sm:text-base sm:leading-8">
//             {service.description}
//           </p>

//           <ul className="mt-6 space-y-3 sm:mt-7">
//             {service.benefits.map((benefit) => (
//               <li
//                 key={benefit}
//                 className="flex items-start gap-3 text-sm font-medium leading-6 text-navy sm:text-base"
//               >
//                 <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange/15 text-orange">
//                   <Check className="h-3.5 w-3.5" strokeWidth={3} />
//                 </span>
//                 {benefit}
//               </li>
//             ))}
//           </ul>

//           <Link
//             href={`/contact?service=${service.id}`}
//             className="group mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-orange px-6 py-3 text-sm font-bold text-navy shadow-lg shadow-orange/15 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95"
//           >
//             Schedule This Service
//             <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//           </Link>
//         </div>
//       </div>
//     </article>
//   );
// }

// export default function ServicesPage() {
//   return (
//     <main className="min-h-screen overflow-x-clip bg-[#F5F7FA] text-navy">
//       {/* Page Hero */}
//       <section className="relative isolate min-h-svh overflow-hidden bg-navy text-white">
//         {/* Hero Background Image */}
//         <Image
//           src="/images/services-hero.png"
//           alt=""
//           fill
//           priority
//           sizes="100vw"
//           className="absolute inset-0 -z-20 object-cover object-[center_35%]"
//         />

//         {/* Dark Overlay */}
//         <div
//           aria-hidden
//           className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071427]/95 via-[#071427]/80 to-[#071427]/45"
//         />

//         {/* Subtle blue lighting */}
//         <div
//           aria-hidden
//           className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(22,119,200,0.22),transparent_55%)]"
//         />

//         {/* Hero Content */}
//         <div className="shell flex min-h-svh items-center pb-20 pt-36 sm:pb-24 sm:pt-40 lg:pb-24 lg:pt-40">
//           <div className="max-w-3xl">
//             <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange sm:text-sm">
//               <span className="h-1.5 w-1.5 rounded-full bg-orange" />
//               What We Do
//             </p>

//             <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
//               Plumbing Services Built Around Your Needs
//             </h1>

//             <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-lg sm:leading-8">
//               From everyday plumbing repairs to unexpected problems, explore our
//               services and find the right solution for your home or business.
//             </p>

//             <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row">
//               <Link
//                 href="/contact"
//                 className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-orange px-8 py-4 text-sm font-bold text-navy transition-all hover:-translate-y-0.5 hover:brightness-95"
//               >
//                 Request a Free Quote
//                 <ArrowRight className="h-4 w-4" />
//               </Link>

//               <a
//                 href={site.phone.href}
//                 className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
//               >
//                 <Phone className="h-4 w-4" />
//                 {site.phone.display}
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Services Introduction */}
//       <section className="relative bg-[#F5F7FA]">
//         <div className="shell grid gap-5 py-10 sm:gap-6 sm:py-14 lg:grid-cols-[1fr_auto] lg:items-end lg:py-16">
//           <div>
//             <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange sm:text-sm">
//               Our Services
//             </p>

//             <h2 className="mt-3 max-w-2xl font-display text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
//               Clear solutions for the plumbing problems that matter.
//             </h2>
//           </div>

//           <p className="max-w-md text-sm leading-7 text-muted sm:text-base">
//             Explore each service to learn what it covers and how to get started
//             with a quote.
//           </p>
//         </div>
//       </section>

//       {/* Main Services */}
//       <section className="bg-[#F5F7FA] pb-16 pt-2 sm:pb-20 lg:pb-24">
//         <div className="shell">
//           {/* Mobile Explore Services */}
//           <div className="mb-8 lg:hidden">
//             <div className="mb-4 flex items-end justify-between gap-4">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange">
//                   Explore Services
//                 </p>
//                 <h3 className="mt-1 font-display text-xl font-extrabold text-navy">
//                   What do you need help with?
//                 </h3>
//               </div>

//               <span className="shrink-0 pb-1 text-xs font-semibold text-muted">
//                 06 Services
//               </span>
//             </div>

//             <nav
//               aria-label="Explore plumbing services"
//               className="grid grid-cols-2 gap-3"
//             >
//               {services.map((service) => {
//                 const Icon = service.Icon;

//                 return (
//                   <a
//                     key={service.id}
//                     href={`#${service.id}`}
//                     className="group flex min-h-[112px] flex-col justify-between rounded-2xl border border-navy/[0.08] bg-white p-4 shadow-[0_6px_22px_rgba(15,35,60,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-orange/40 hover:shadow-md active:scale-[0.98] sm:min-h-[124px] sm:p-5"
//                   >
//                     <div className="flex items-center justify-between">
//                       <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#F5F7FA] text-navy transition-colors group-hover:bg-orange/15 group-hover:text-orange">
//                         <Icon className="h-[18px] w-[18px]" />
//                       </span>

//                       <span className="text-xs font-bold tracking-wider text-orange">
//                         {service.number}
//                       </span>
//                     </div>

//                     <span className="mt-4 pr-2 text-sm font-bold leading-snug text-navy">
//                       {service.shortTitle}
//                     </span>
//                   </a>
//                 );
//               })}
//             </nav>

//             <div className="mt-4 flex items-center gap-3 rounded-2xl bg-navy px-4 py-4 text-white">
//               <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10">
//                 <Phone className="h-4 w-4 text-orange" />
//               </span>

//               <div className="min-w-0 flex-1">
//                 <p className="text-sm font-bold">Not sure what you need?</p>
//                 <p className="mt-0.5 text-xs leading-5 text-white/65">
//                   Tell us what is happening and request a quote.
//                 </p>
//               </div>

//               <Link
//                 href="/contact"
//                 aria-label="Contact us"
//                 className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange text-navy transition-transform hover:scale-105"
//               >
//                 <ArrowUpRight className="h-4 w-4" />
//               </Link>
//             </div>
//           </div>

//           <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
//             {/* Desktop Service Navigation */}
//             <aside className="hidden lg:sticky lg:top-28 lg:block lg:h-fit">
//               <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
//                 Explore Services
//               </p>

//               <nav
//                 aria-label="Services navigation"
//                 className="mt-5 flex flex-col gap-1"
//               >
//                 {services.map((service) => (
//                   <a
//                     key={service.id}
//                     href={`#${service.id}`}
//                     className="flex items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-sm font-semibold text-navy transition-colors hover:border-orange/20 hover:bg-white hover:text-orange"
//                   >
//                     <span className="text-xs font-bold text-orange">
//                       {service.number}
//                     </span>
//                     {service.shortTitle}
//                   </a>
//                 ))}
//               </nav>

//               <div className="mt-8 rounded-2xl bg-navy p-5 text-white">
//                 <p className="font-display text-lg font-bold">
//                   Need help choosing?
//                 </p>

//                 <p className="mt-2 text-sm leading-6 text-white/70">
//                   Tell us what is happening and request a quote.
//                 </p>

//                 <Link
//                   href="/contact"
//                   className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange transition-all hover:gap-3"
//                 >
//                   Contact Us
//                   <ArrowRight className="h-4 w-4" />
//                 </Link>
//               </div>
//             </aside>

//             {/* Service Details */}
//             <div className="min-w-0 space-y-6 sm:space-y-8">
//               {services.map((service, index) => (
//                 <ServiceSection
//                   key={service.id}
//                   service={service}
//                   reverse={index % 2 === 1}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       <FinalCta />
//     </main>
//   );
// }

import type { Metadata } from "next";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServiceIndex } from "@/components/services/ServiceIndex";
import { ServiceSection } from "@/components/services/ServiceSection";
import { ServicesCta } from "@/components/services/ServicesCta";
import { servicePages } from "@/config/services";

export const metadata: Metadata = {
  title: "Plumbing Services",
  description:
    "Demo site: emergency plumbing, drain cleaning, water heaters, leak detection, sewer lines, and bathroom and kitchen plumbing from ClearFlow Plumbing in Austin, Texas.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Plumbing Services | ClearFlow Plumbing",
    description:
      "Six plumbing services for Austin homes and businesses, each explained in plain language.",
    url: "/services",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: servicePages.flatMap((s) =>
    s.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  ),
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />

      <div className="shell relative py-10 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-16">
        <ServiceIndex
          items={servicePages.map((s) => ({ id: s.id, label: s.short }))}
        />

        <div className="mt-8 space-y-20 lg:col-span-9 lg:mt-0 lg:space-y-28">
          {servicePages.map((service, i) => (
            <ServiceSection
              key={service.id}
              service={service}
              index={i}
              variant={
                service.id === "emergency-plumbing"
                  ? "emergency"
                  : i % 2 === 0
                    ? "imageLeft"
                    : "imageRight"
              }
            />
          ))}
        </div>
      </div>

      <ServicesCta />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}