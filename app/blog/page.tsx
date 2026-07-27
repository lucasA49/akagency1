import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog — AK Agency",
  description: "Conseils, stratégies et actualités sur le web design, le développement et le SEO.",
};

export default function BlogPage() {
  const posts = getPublishedPosts();

  return (
    <div className="bg-dot-grid">
      <section className="relative px-4 sm:px-6 pt-20 pb-14 text-center overflow-hidden">
        <div className="orb absolute -top-24 left-1/3 w-[500px] h-[500px] rounded-full bg-blue-600 blur-[130px] opacity-[0.07] pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto">
          <h1 className="animate-fade-in-up text-4xl sm:text-5xl md:text-[64px] font-black tracking-tight text-slate-100 leading-[1.05] mb-5">
            Le <span className="gradient-text">Blog</span>
          </h1>
          <p className="animate-fade-in-up delay-100 text-slate-400 text-lg leading-relaxed max-w-xl mx-auto">
            Conseils, stratégies et retours d&apos;expérience sur le web design, le développement et le SEO.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-5xl mx-auto">
          {posts.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center text-slate-500">
              Aucun article publié pour le moment. Revenez bientôt !
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="card-service overflow-hidden flex flex-col cursor-pointer group"
                >
                  {post.cover_image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.cover_image}
                      alt={post.title}
                      className="w-full h-44 object-cover"
                    />
                  ) : (
                    <div className="w-full h-44 bg-gradient-to-br from-blue-600/20 to-violet-600/20 flex items-center justify-center">
                      <span className="gradient-text text-4xl font-black">AK</span>
                    </div>
                  )}
                  <div className="p-6 flex flex-col gap-2 flex-1">
                    <span className="text-xs text-slate-600">
                      {new Date(post.created_at).toLocaleDateString("fr-FR", {
                        day: "numeric", month: "long", year: "numeric",
                      })}
                    </span>
                    <h2 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors duration-200">
                      {post.title}
                    </h2>
                    <p className="text-slate-500 text-sm leading-relaxed flex-1">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
