import type { Metadata } from "next";
import { ReviewsHero } from "@/components/reviews/ReviewsHero";
import { ProjectGallery } from "@/components/reviews/ProjectGallery";

import { FeedbackWall } from "@/components/reviews/FeedbackWall";
import { Reputation } from "@/components/reviews/Reputation";
import { ReviewsCta } from "@/components/reviews/ReviewsCta";
import { BeforeAfter } from "@/components/home/Before-after";

export const metadata: Metadata = {
  title: "Reviews & Projects",
  description:
    "Demo site: sample plumbing projects and illustrative customer feedback from ClearFlow Plumbing in Austin, Texas. All projects and feedback shown are sample content.",
  alternates: { canonical: "/reviews-projects" },
  openGraph: {
    title: "Reviews & Projects | ClearFlow Plumbing",
    description:
      "Sample projects and illustrative feedback. Demonstration brand.",
    url: "/reviews-projects",
  },
};

export default function ReviewsProjectsPage() {
  return (
    <>
      <ReviewsHero />
      <ProjectGallery />
      <div id="before-after" className="scroll-mt-28">
        <BeforeAfter />
      </div>
      <FeedbackWall />
      <Reputation />
      <ReviewsCta />
    </>
  );
}
