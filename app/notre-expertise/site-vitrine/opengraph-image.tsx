import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "Site Vitrine — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({
      eyebrow: "Nos offres",
      title: "Site Vitrine",
    }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
