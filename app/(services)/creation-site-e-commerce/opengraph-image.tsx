import { ImageResponse } from "next/og";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";
import { AGENCY_LABEL, COMPANY, IN_CITY } from "@/lib/company";
import { getOffer } from "@/lib/offers";

const offer = getOffer("creation-site-e-commerce");

export const alt = `${offer.service}${IN_CITY} — ${COMPANY.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    ogImage({ eyebrow: AGENCY_LABEL, title: offer.title }),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
