import { brand } from "@/config/brand";

type BrandMarkArtProps = {
  size: number;
  /** Rounded corners for browser tabs. Apple icons must be a full square, since iOS rounds them itself. */
  rounded: boolean;
  /** Scales the drop inside the tile. Bigger reads better at 32px. */
  scale?: number;
};

/**
 * The logo mark drawn for icon files. Colors come from src/config/brand.ts.
 * To use a client's own logo, replace the shapes inside this <svg>
 * (keep the 40 x 40 viewBox).
 */
export function BrandMarkArt({
  size,
  rounded,
  scale = 1.12,
}: BrandMarkArtProps) {
  const { blue, orange } = brand.colors;

  return (
    <div style={{ display: "flex", width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx={rounded ? 9 : 0} fill={blue} />
        <g transform={`translate(20 20) scale(${scale}) translate(-20 -20)`}>
          <path
            d="M20 7C20 7 11.5 16.5 11.5 23a8.5 8.5 0 0 0 17 0C28.5 16.5 20 7 20 7Z"
            fill="#ffffff"
          />
          <path
            d="M14 24.5q3-2.6 6 0t6 0"
            stroke={orange}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
