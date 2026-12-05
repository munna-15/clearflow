import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Intro } from "@/components/home/Intro";
import { Services } from "@/components/home/Services";
import { Emergency } from "@/components/home/Emergency";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Process } from "@/components/home/Process";
import { Projects } from "@/components/home/Projects";
import { Feedback } from "@/components/home/Feedback";
import { ServiceArea } from "@/components/home/ServiceArea";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { BeforeAfter } from "@/components/home/Before-after";
import { Marquee } from "@/components/home/Marquee";


export const metadata: Metadata = {
  title: "Austin Plumber for Repairs, Drains and Water Heaters",
  description:
    "Demo site: ClearFlow Plumbing handles emergency repairs, drain cleaning, water heaters, leaks, sewer lines, and remodel plumbing in Austin, Texas.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Intro />
      <Marquee/>
      <Services />
      <Emergency />
      <WhyChoose />
      <Process />
      {/* <Projects /> */}
      <BeforeAfter/>
      <Feedback />
      <ServiceArea />
      <Faq />
      <FinalCta />
    </>
  );
}
