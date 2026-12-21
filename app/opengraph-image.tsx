import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "AK Agency — Création de sites internet";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({ eyebrow: "Agence web", title: "Création de sites internet" }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
