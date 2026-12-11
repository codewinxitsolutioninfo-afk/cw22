import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Vighnaharta Ortho & Neurocare, Latur – Orthopedic & Joint Care and Paediatric Neurology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public", "logos", "vighnaharta-orthopedic-joint-care.jpeg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#ffffff", fontFamily: "sans-serif", padding: "0 70px", gap: 50 }}>
        {/* Official logo, placed unmodified at its native square aspect ratio */}
        <img src={`data:image/jpeg;base64,${logo}`} width={420} height={420} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 60, fontWeight: 800, color: "#102c4a", lineHeight: 1.1 }}>Vighnaharta Ortho & Neurocare, Latur</div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#299447", fontWeight: 700 }}>Orthopedic &amp; Joint Care</div>
          <div style={{ marginTop: 8, fontSize: 32, color: "#7653a8", fontWeight: 700 }}>Paediatric Neurology &amp; Child Neuro Rehabilitation</div>
          <div style={{ marginTop: 20, fontSize: 26, color: "#5b6878" }}>Complete orthopedic &amp; child neuro care, all under one roof</div>
        </div>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 14, display: "flex", background: "linear-gradient(90deg,#299447,#13a6a0,#7653a8)" }} />
      </div>
    ),
    size,
  );
}
