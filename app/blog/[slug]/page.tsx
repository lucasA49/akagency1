import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";
import { renderMarkdown } from "@/lib/markdown";
import { SITE_URL } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || !post.published) return {};

  const title = post.seo_title || post.title;
  const description = post.seo_description || post.excerpt;
  const url = `${SITE_URL}/blog/${post.slug}`;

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
      images: post.cover_image ? [{ url: `${SITE_URL}${post.cover_image}` }] : undefined,
    },
    twitter: {
      card: post.cover_image ? "summary_large_image" : "summary",
      title,
      description,
      images: post.cover_image ? [`${SITE_URL}${post.cover_image}`] : undefined,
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
    <article className="bg-dot-grid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="px-4 sm:px-6 pt-16 pb-10">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs text-slate-600">
            {new Date(post.created_at).toLocaleDateString("fr-FR", {
              day: "numeric", month: "long", year: "numeric",
            })}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-100 leading-tight mt-3">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-slate-400 text-lg leading-relaxed mt-5">{post.excerpt}</p>
          )}
        </div>
      </header>

      {post.cover_image && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-full rounded-2xl object-cover max-h-[480px]"
            style={{ border: "1px solid var(--border)" }}
          />
        </div>
      )}

      <div className="px-4 sm:px-6 pb-24">
        <div
          className="article-content max-w-2xl mx-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </article>
  );
}
