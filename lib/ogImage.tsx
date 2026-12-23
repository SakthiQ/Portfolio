import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Shared share-card layout: a headline with the site's highlighter under one line of context.
export function ogImage(title: string, line: string) {
  const font = fs.readFileSync(path.join(process.cwd(), "app/fonts/archivo-bold.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f1f5fa", color: "#14203b", fontFamily: "Archivo" }}>
        <div style={{ fontSize: title.length > 40 ? 76 : 92, lineHeight: 1.04, letterSpacing: -2, display: "flex", maxWidth: 1020 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 34, lineHeight: 1.35 }}>
          <span style={{ background: "#ffe45c", padding: "6px 14px" }}>{line}</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Archivo", data: font, weight: 700 }] },
  );
}
