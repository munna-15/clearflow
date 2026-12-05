import { brandFullName } from "@/config/brand";
import { ogImage } from "@/lib/og";

export const alt = `About ${brandFullName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "About us",
    title: "Plumbing you can understand, from the first call to the final test",
  });
}
