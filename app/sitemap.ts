import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { OFFERS, OFFERS_PATH } from "@/lib/offers";

/* Les pages à indexer. Les pages légales n'y sont pas : elles sont en noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}${OFFERS_PATH}` },
    ...OFFERS.map((o) => ({ url: `${SITE_URL}${o.href}` })),
  ];
}
