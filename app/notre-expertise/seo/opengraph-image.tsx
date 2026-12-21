import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "Référencement Google — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({
      eyebrow: "Nos offres",
      title: "Référencement Google",
    }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
