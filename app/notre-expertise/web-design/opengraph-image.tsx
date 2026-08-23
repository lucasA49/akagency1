import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "Web Design UI/UX — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({
      eyebrow: "Notre Expertise",
      title: "Web Design",
      accent: "#f472b6",
      accent2: "#fb7185",
    }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
