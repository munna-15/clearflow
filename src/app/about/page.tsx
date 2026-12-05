import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { Mission } from "@/components/about/Mission";
import { Values } from "@/components/about/Values";
import { Expect } from "@/components/about/Expect";
import { Team } from "@/components/about/Team";
import { Workplace } from "@/components/about/Workplace";
import { AboutCta } from "@/components/about/AboutCta";

export const metadata: Metadata = {
  title: "About ClearFlow Plumbing",
  description:
    "Demo site: how ClearFlow Plumbing approaches plumbing service in Austin, Texas, including its working values, what customers can expect, and how a service call works.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About ClearFlow Plumbing",
    description:
      "A plumbing company built around clear communication. Demonstration brand.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Mission />
      <Values />
      <Expect />
      <Team />
      <Workplace />
      <AboutCta />
    </>
  );
}
