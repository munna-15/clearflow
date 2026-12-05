import { brandFullName } from "@/config/brand";
import { ogImage } from "@/lib/og";

export const alt = `Plumbing services from ${brandFullName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Services",
    title: "Plumbing services for the problem in front of you",
  });
}
