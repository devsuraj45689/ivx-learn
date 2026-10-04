import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0c0e",
          color: "#f4f1ea",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#d7ff4a" }}>IVX LEARN</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 60, fontWeight: 600, lineHeight: 1.05, maxWidth: 980 }}>
            Stop Learning in Isolation. Start Building Real Products.
          </div>
          <div style={{ fontSize: 28, color: "#9a958c", maxWidth: 860 }}>
            Live product-engineering programs where developers learn to build and ship real software.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
