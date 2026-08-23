import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "SEO & Référencement Naturel — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({
      eyebrow: "Notre Expertise",
      title: "SEO & Référencement",
      accent: "#60a5fa",
      accent2: "#818cf8",
    }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
