import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "Site E-commerce — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({
      eyebrow: "Notre Expertise",
      title: "Boutiques E-commerce",
      accent: "#a78bfa",
      accent2: "#c084fc",
    }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
