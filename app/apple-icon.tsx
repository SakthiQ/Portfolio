import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 22, padding: 30, background: "#14203b" }}>
        <div style={{ width: 120, height: 16, background: "#f1f5fa" }} />
        <div style={{ width: 120, height: 46, background: "#ffe45c", display: "flex", alignItems: "center", paddingLeft: 12 }}>
          <div style={{ width: 70, height: 16, background: "#14203b" }} />
        </div>
      </div>
    ),
    size,
  );
}
