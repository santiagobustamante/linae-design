import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { marca } from "@/content/site";

export const alt = "Linae — Yuliana Salazar, Diseñadora Industrial";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Ni la tipografía ni el logo dependen de la petición: se leen una sola vez
// (así lo recomienda Next 16).
const tituloFont = await readFile(
  join(process.cwd(), "src/fonts/sully-jonquieres/Sully Jonquieres MN Regular.ttf")
);
const logo = await readFile(
  join(process.cwd(), "public/assets/brand/linae-logotype-transparent.png"),
  "base64"
);

export default async function Image() {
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
        {/* El logo oficial: la marca nunca va escrita con una tipografía. El
            margen negativo compensa el aire que trae el archivo. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- es la imagen que se dibuja, no HTML */}
        <img
          src={`data:image/png;base64,${logo}`}
          alt=""
          width={452}
          height={240}
          style={{ marginLeft: -12 }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 40,
            color: "#000000",
            fontFamily: "Sully Jonquieres",
          }}
        >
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
