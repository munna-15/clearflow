import { brand, brandFullName } from "@/config/brand";
import { ogImage } from "@/lib/og";

export const alt = `${brandFullName}: plumbing problems fixed, with the price explained first`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: `Plumbing in ${brand.location.city}, ${brand.location.region}`,
    title: "Plumbing problems fixed, with the price explained first",
  });
}
