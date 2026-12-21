import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/notre-expertise`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/notre-expertise/seo`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/notre-expertise/site-ecommerce`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/notre-expertise/site-vitrine`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
