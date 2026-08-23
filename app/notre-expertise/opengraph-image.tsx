import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "Notre Expertise — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({ eyebrow: "AK Agency", title: "Notre Expertise" }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
