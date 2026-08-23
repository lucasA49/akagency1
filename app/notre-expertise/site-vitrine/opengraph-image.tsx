import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "Site Vitrine — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({
      eyebrow: "Notre Expertise",
      title: "Site Vitrine",
      accent: "#34d399",
      accent2: "#6ee7b7",
    }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
