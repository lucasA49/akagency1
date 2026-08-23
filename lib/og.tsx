import type { ReactElement } from "react";

export const OG_SIZE = { width: 1200, height: 630 };

async function fetchFontWeight(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Geist:wght@${weight}`,
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((res) => res.text());
    const match = css.match(/src: url\(([^)]+)\) format\('(?:opentype|truetype)'\)/);
    if (!match) return null;
    const res = await fetch(match[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function ogFonts() {
  const [regular, bold] = await Promise.all([fetchFontWeight(500), fetchFontWeight(700)]);
  const fonts: { name: string; data: ArrayBuffer; weight: 400 | 700; style: "normal" }[] = [];
  if (regular) fonts.push({ name: "Geist", data: regular, weight: 400, style: "normal" });
  if (bold) fonts.push({ name: "Geist", data: bold, weight: 700, style: "normal" });
  return fonts;
}

export function ogImage({
  eyebrow,
  title,
  accent = "#60a5fa",
  accent2 = "#a78bfa",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  accent2?: string;
}): ReactElement {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px",
        background: "#080808",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -220,
          right: -180,
          width: 640,
          height: 640,
          borderRadius: 320,
          background: `radial-gradient(circle, ${accent}30 0%, rgba(0,0,0,0) 70%)`,
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -260,
          left: -180,
          width: 600,
          height: 600,
          borderRadius: 300,
          background: `radial-gradient(circle, ${accent2}22 0%, rgba(0,0,0,0) 70%)`,
          display: "flex",
        }}
      />

      <div style={{ display: "flex", alignItems: "center" }}>
        <span
          style={{
            fontSize: 30,
            fontWeight: 700,
            backgroundImage: `linear-gradient(135deg, ${accent} 0%, ${accent2} 100%)`,
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          AK Agency
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 980 }}>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "8px 22px",
            borderRadius: 999,
            border: `1px solid ${accent}55`,
            background: `${accent}14`,
            color: accent,
            fontSize: 22,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 2,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 34 ? 54 : 68,
            fontWeight: 700,
            color: "#f8fafc",
            lineHeight: 1.15,
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 3,
            overflow: "hidden",
          }}
        >
          {title}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", fontSize: 22, color: "#64748b" }}>akagency.fr</div>
        <div
          style={{
            display: "flex",
            width: 180,
            height: 6,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${accent} 0%, ${accent2} 100%)`,
          }}
        />
      </div>
    </div>
  );
}
