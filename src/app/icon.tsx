import { ImageResponse } from "next/og";
import { BrandMarkArt } from "@/lib/brand-mark";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<BrandMarkArt size={32} rounded />, size);
}
