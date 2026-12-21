import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "Site E-commerce — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({
      eyebrow: "Nos offres",
      title: "Boutiques E-commerce",
    }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
