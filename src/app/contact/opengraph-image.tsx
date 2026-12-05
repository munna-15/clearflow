import { brandFullName } from "@/config/brand";
import { ogImage } from "@/lib/og";

export const alt = `Contact ${brandFullName} for a free quote`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Contact and free quote",
    title: "Tell us what is going on, and we will take it from there",
  });
}
