import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "Développement Web — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({
      eyebrow: "Notre Expertise",
      title: "Développement Web",
      accent: "#fb923c",
      accent2: "#fbbf24",
    }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
