import { ImageResponse } from "next/og";

/* Symbol für den Home-Bildschirm (iPhone/iPad): dieselben Formen wie
   icon.svg — „b“ aus Stamm und Ring, Punkt in Lime. iOS rundet selbst ab. */

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const E = 180 / 64;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ background: "#2B2D2E", display: "flex", height: "100%", position: "relative", width: "100%" }}>
        <div style={{ background: "#fff", borderRadius: 2 * E, height: 40 * E, left: 13 * E, position: "absolute", top: 10 * E, width: 8 * E }} />
        <div
          style={{
            border: `${8 * E}px solid #fff`,
            borderRadius: "50%",
            height: 28 * E,
            left: 15.5 * E,
            position: "absolute",
            top: 22 * E,
            width: 28 * E,
          }}
        />
        <div style={{ background: "#B8E632", borderRadius: "50%", height: 10 * E, left: 45 * E, position: "absolute", top: 41 * E, width: 10 * E }} />
      </div>
    ),
    size,
  );
}
