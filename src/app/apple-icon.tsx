import { ImageResponse } from "next/og";
import { BrandMarkArt } from "@/lib/brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <BrandMarkArt size={180} rounded={false} scale={1} />,
    size,
  );
}
