import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";

type OgOptions = {
  eyebrow: string;
  title: string;
};

/**
 * Builds a 1200x630 share image from the brand config.
 * Satori (the renderer) needs display:flex on any element with several children.
 */
export function ogImage({ eyebrow, title }: OgOptions) {
  const { navy, blue, orange } = brand.colors;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: navy,
        color: "#ffffff",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -170,
          right: -130,
          width: 580,
          height: 580,
          borderRadius: 9999,
          background: blue,
          opacity: 0.25,
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -70,
          right: -30,
          width: 380,
          height: 380,
          borderRadius: 9999,
          background: blue,
          opacity: 0.25,
          display: "flex",
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <svg width="64" height="64" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="11" fill={blue} />
              <path
                d="M20 7C20 7 11.5 16.5 11.5 23a8.5 8.5 0 0 0 17 0C28.5 16.5 20 7 20 7Z"
                fill="#ffffff"
              />
              <path
                d="M14 24.5q3-2.6 6 0t6 0"
                stroke={orange}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginLeft: 20,
              }}
            >
              <div style={{ display: "flex", fontSize: 34, fontWeight: 800 }}>
                {brand.name.first}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 15,
                  letterSpacing: 7,
                  textTransform: "uppercase",
                  opacity: 0.7,
                }}
              >
                {brand.name.second}
              </div>
            </div>
          </div>

          {brand.isDemo ? (
            <div
              style={{
                display: "flex",
                border: "2px solid rgba(255,255,255,0.35)",
                borderRadius: 9999,
                padding: "8px 22px",
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              Demo website
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: orange,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.08,
              maxWidth: 980,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(255,255,255,0.18)",
            paddingTop: 26,
            fontSize: 26,
          }}
        >
          <div
            style={{ display: "flex" }}
          >{`${brand.location.city}, ${brand.location.region}`}</div>
          <div style={{ display: "flex", color: orange, fontWeight: 700 }}>
            {brand.phone.display}
          </div>
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
