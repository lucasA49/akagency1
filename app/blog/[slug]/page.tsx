import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";
import { renderMarkdown } from "@/lib/markdown";
import { SITE_URL } from "@/lib/constants";
import ScrollProgress from "@/app/components/ScrollProgress";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || !post.published) return {};

  const title = post.seo_title || post.title;
  const description = post.seo_description || post.excerpt;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const ogImageUrl = post.cover_image
    ? `${SITE_URL}${post.cover_image}`
    : `${SITE_URL}/blog/${post.slug}/opengraph-image`;

  return {
    title: `${title} — AK Agency`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: post.created_at,
      modifiedTime: post.updated_at,
      images: [{ url: ogImageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || !post.published) {
    notFound();
  }

  const html = renderMarkdown(post.content);
  const url = `${SITE_URL}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seo_description || post.excerpt,
    image: post.cover_image ? `${SITE_URL}${post.cover_image}` : undefined,
    datePublished: post.created_at,
    dateModified: post.updated_at,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Organization", name: "AK Agency" },
    publisher: { "@type": "Organization", name: "AK Agency" },
  };

  return (
    <ScrollProgress start={0} end={1}>
      <div className="read-progress" aria-hidden="true" />
      <article className="theme-light">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <header className="wrap pt-12 md:pt-20 pb-10 md:pb-14">
          <div className="max-w-3xl mx-auto">
            <span className="label">
              {new Date(post.created_at).toLocaleDateString("fr-FR", {
                day: "numeric", month: "long", year: "numeric",
              })}
            </span>
            <h1 className="display-m mt-5">{post.title}</h1>
            {post.excerpt && <p className="lead muted mt-6">{post.excerpt}</p>}
          </div>
        </header>

        {post.cover_image && (
          <div className="wrap mb-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full max-w-5xl mx-auto rounded-[1.5rem] object-cover max-h-[520px]"
            />
          </div>
        )}

        <div className="wrap pb-24 md:pb-32">
          <div className="article-content max-w-2xl mx-auto" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </article>
    </ScrollProgress>
  );
}
