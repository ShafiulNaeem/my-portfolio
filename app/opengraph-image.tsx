import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { data } from "@/lib/data";

// Social share preview image (LinkedIn, Facebook, X, WhatsApp…), generated at build time
export const dynamic = "force-static";
export const alt = `${data.profile.name} — ${data.profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const { profile, skills } = data;
  const photo = await readFile(path.join(process.cwd(), "public", profile.photo));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const tags = skills.flatMap((s) => s.items).slice(0, 6);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "70px 80px",
          backgroundColor: "#07090f",
          backgroundImage: "radial-gradient(circle at 0% 0%, #3b1f7a 0%, #07090f 55%)",
          color: "#e8ecf5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 50 }}>
          <div style={{ fontSize: 28, color: "#22d3ee", marginBottom: 16 }}>Hi, my name is</div>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{profile.name}</div>
          <div
            style={{
              fontSize: 40,
              fontWeight: 700,
              marginTop: 18,
              backgroundImage: "linear-gradient(90deg,#8b5cf6,#22d3ee)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {`${profile.title} · ${profile.yearsOfExperience} years`}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
            {tags.map((t) => (
              <div
                key={t}
                style={{
                  fontSize: 22,
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.06)",
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 330,
            height: 330,
            borderRadius: 40,
            padding: 5,
            backgroundImage: "linear-gradient(135deg,#8b5cf6,#22d3ee)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} width={320} height={320} style={{ borderRadius: 36, objectFit: "cover" }} alt="" />
        </div>
      </div>
    ),
    size
  );
}
