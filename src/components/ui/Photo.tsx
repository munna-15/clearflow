"use client";

import Image from "next/image";
import { useState } from "react";
import type { SiteImage } from "@/config/images";

type PhotoProps = {
  image: SiteImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Renders a configured photo. If the file has not been added to
 * /public/images yet, it shows a clearly labelled frame with the exact
 * filename needed instead of a broken image or unrelated imagery.
 */
export function Photo({
  image,
  className = "",
  sizes,
  priority = false,
}: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={`flex items-center justify-center bg-navy/10 p-4 text-center text-sm text-muted ${className}`}
      >
        <span>
          Add <code className="font-semibold text-navy">{image.src}</code>
          <br />
          {image.width} x {image.height}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
