import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** PNG apple-touch-icon — SEO checkers often reject SVG-only touch icons. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1B6B4A",
          color: "#FFFFFF",
          fontSize: 72,
          fontWeight: 700,
        }}
      >
        B
      </div>
    ),
    { ...size },
  );
}
