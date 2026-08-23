import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "AK Agency — Digital Experiences That Convert";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({ eyebrow: "AK Agency", title: "Digital Experiences That Convert" }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
