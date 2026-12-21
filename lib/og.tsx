import type { ReactElement } from "react";
import { AK_PATHS } from "@/app/components/Logo";

export const OG_SIZE = { width: 1200, height: 630 };

/* Couleurs de la marque AK Agency */
const INK = "#0d0f14";
const BLUE = "#006cff";
const MUTED = "#5b6271";

async function fetchFontWeight(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Montserrat:wght@${weight}`,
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
  const weights = [500, 600, 700] as const;
  const files = await Promise.all(weights.map(fetchFontWeight));
  return weights.flatMap((weight, i) => {
    const data = files[i];
    return data ? [{ name: "Montserrat", data, weight, style: "normal" as const }] : [];
  });
}

/* Image de partage (réseaux sociaux, messageries) : logo, sur-titre bleu, titre */
export function ogImage({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}): ReactElement {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fff", color: INK, fontFamily: "Montserrat" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "70px 80px 0" }}>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <svg width={96} height={51.6} viewBox={`0 0 ${AK_PATHS.width} ${AK_PATHS.height}`}>
            <path fill={BLUE} fillRule="evenodd" d={AK_PATHS.A} />
            <path fill={INK} d={AK_PATHS.K} />
          </svg>
          <div style={{ display: "flex", marginLeft: 16, marginBottom: -10, fontSize: 46, fontWeight: 600, lineHeight: 1 }}>agency</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 24, fontWeight: 700, letterSpacing: 4.8, color: BLUE }}>
            <div style={{ width: 46, height: 4, borderRadius: 4, background: BLUE, marginRight: 18 }} />
            {eyebrow.toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: title.length > 30 ? 64 : 78, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2.4 }}>
            {title}
          </div>
        </div>

        <div style={{ display: "flex", padding: "26px 0 32px", borderTop: "2px solid rgba(13, 15, 20, 0.1)", fontSize: 22, fontWeight: 500, color: MUTED }}>
          Site vitrine · Boutique en ligne · Référencement Google
        </div>
      </div>
      <div style={{ display: "flex", height: 16, background: BLUE }} />
    </div>
  );
}
