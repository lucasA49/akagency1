import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";
import { AGENCY_LABEL, COMPANY } from "@/lib/company";

export const alt = `Nos offres — ${COMPANY.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({ eyebrow: AGENCY_LABEL, title: "Nos offres" }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
