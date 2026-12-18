import { ImageResponse } from "next/og";
import { site } from "@/content/profile";

export const alt = `${site.name} – ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview image, generated at build time. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0f172a 0%, #10605b 100%)",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: 20,
            background: "#16968c",
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          RM
        </div>
        <div style={{ marginTop: 40, fontSize: 80, fontWeight: 700 }}>{site.name}</div>
        <div style={{ marginTop: 12, fontSize: 40, color: "#c8f2ec" }}>
          {`${site.title} · ${site.tagline}`}
        </div>
        <div style={{ marginTop: 24, fontSize: 30, color: "#cbd5e1" }}>{site.location}</div>
      </div>
    ),
    size,
  );
}
