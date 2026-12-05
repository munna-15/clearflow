import { brandFullName } from "@/config/brand";
import { ogImage } from "@/lib/og";

export const alt = `Reviews and projects from ${brandFullName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Reviews and projects",
    title: "The kind of work and service we aim to be known for",
  });
}
