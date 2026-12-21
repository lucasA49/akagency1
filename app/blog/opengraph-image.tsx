import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "Blog — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({ eyebrow: "Blog", title: "Conseils pour votre site internet" }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
