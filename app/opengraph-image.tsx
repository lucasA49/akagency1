import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";
import { AGENCY_LABEL, COMPANY, IN_CITY } from "@/lib/company";

export const alt = `${COMPANY.name}, agence web${IN_CITY} : création de sites internet`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({ eyebrow: AGENCY_LABEL, title: "Création de sites internet" }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
