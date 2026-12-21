import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { Lines, d } from "@/app/components/ui";
import Logo from "@/app/components/Logo";

export const metadata: Metadata = {
  title: "Blog — AK Agency",
  description: "Conseils pratiques pour votre site internet et votre visibilité sur Google.",
};

export default function BlogPage() {
  const posts = getPublishedPosts();

  return (
    <>
      <section className="theme-light pt-12 md:pt-20 pb-14 md:pb-20">
        <div className="wrap">
          <p className="eyebrow mb-5">Blog</p>
          <h1 className="display-l" data-reveal="lines">
            <Lines lines={["Conseils", <span key="b" className="accent">&amp; actualités</span>]} />
          </h1>
          <p className="lead muted max-w-2xl mt-10" data-reveal style={d(150)}>
            Conseils pratiques pour votre site internet et votre visibilité sur Google.
          </p>
        </div>
      </section>

      <section className="theme-light pb-24 md:pb-32">
        <div className="wrap">
          {posts.length === 0 ? (
            <p className="border-t hairline pt-10 muted">Aucun article publié pour le moment.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14 border-t hairline pt-10">
              {posts.map((post, i) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="blog-card group flex flex-col" data-reveal style={d((i % 2) * 120)}>
                  <div className="overflow-hidden rounded-[1.25rem] bg-[var(--ink)] aspect-[16/10]">
                    {post.cover_image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={post.cover_image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full grid place-items-center text-[var(--paper)]">
                        <Logo className="text-3xl" />
                      </div>
                    )}
                  </div>
                  <span className="label mt-6">
                    {new Date(post.created_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                  </span>
                  <h2 className="display-s mt-3">
                    <span className="ulink-hover">{post.title}</span>
                  </h2>
                  {post.excerpt && <p className="muted mt-3 leading-relaxed">{post.excerpt}</p>}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
