import { ImageResponse } from "next/og";
import { BRAND_FULL } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${BRAND_FULL}: Marketing, powered by intelligence.`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#020617", color: "white" }}>
        <div style={{ fontSize: 36, color: "#22d3ee" }}>{BRAND_FULL}</div>
        <div style={{ fontSize: 72, marginTop: 32 }}>Marketing, powered by intelligence.</div>
      </div>
    ),
    size,
  );
}
