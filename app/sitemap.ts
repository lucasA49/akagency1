import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/notre-expertise`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/notre-expertise/seo`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/notre-expertise/site-ecommerce`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/notre-expertise/site-vitrine`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/notre-expertise/web-design`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/notre-expertise/developpement-web`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const postRoutes: MetadataRoute.Sitemap = getPublishedPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updated_at),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...postRoutes];
}
