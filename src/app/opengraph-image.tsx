import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "BeLit Entertainment, celebrity and sports management in Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [font, photo] = await Promise.all([
    readFile(join(process.cwd(), "assets/BodoniModa-Display.woff")),
    readFile(join(process.cwd(), "public/images/hero-stage.jpg")),
  ]);
  const bg = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#080808" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} alt="" width={1200} height={800} style={{ position: "absolute", top: -60, left: 0, width: 1200, height: 800, objectFit: "cover", opacity: 0.55 }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "linear-gradient(to top, #080808 10%, rgba(8,8,8,0.75) 45%, rgba(8,8,8,0.3) 75%, rgba(8,8,8,0.6) 100%)",
          }}
        />
        <div style={{ position: "absolute", left: 72, right: 72, bottom: 64, display: "flex", flexDirection: "column", color: "#f4f1eb" }}>
          <div style={{ fontFamily: "Bodoni", fontSize: 132, lineHeight: 1, letterSpacing: -4 }}>BeLit</div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 30, color: "#c9b48a", fontFamily: "Bodoni" }}>
            Where Talent Meets Opportunity.
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 22, color: "rgba(244,241,235,0.7)" }}>
            Celebrity &amp; Sports Management, Mumbai
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Bodoni", data: font, style: "normal", weight: 400 }] },
  );
}
