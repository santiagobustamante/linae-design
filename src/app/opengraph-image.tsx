import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { marca, hero } from "@/content/site";

export const alt = "Linae — Yuliana Salazar, Diseñadora Industrial";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const tituloFont = await readFile(
    join(process.cwd(), "src/fonts/sully-jonquieres/Sully Jonquieres MN Regular.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
          padding: "80px 96px",
          background: "#f5f2eb",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#8a9a86",
          }}
        >
          {hero.kicker}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 160,
            lineHeight: 1,
            color: "#6b2d38",
            fontFamily: "Sully Jonquieres",
          }}
        >
          Linæ
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#000000" }}>
          {marca.tagline}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Sully Jonquieres", data: tituloFont, style: "normal" }],
    }
  );
}
