import Link from "next/link";
import { verifySession } from "@/lib/dal";
import { logoutAction } from "@/app/admin/actions";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await verifySession();

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }} className="bg-dot-grid">
      <header className="sticky top-0 z-50 glass" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="font-bold text-base gradient-text">AK Agency</Link>
            <span className="text-slate-700">/</span>
            <span className="text-sm text-slate-400">Admin blog</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/posts/new"
              className="text-sm font-semibold bg-gradient-to-r from-blue-500 to-violet-500 text-white px-4 py-2 rounded-xl hover:opacity-85 transition-opacity duration-200 cursor-pointer"
            >
              + Nouvel article
            </Link>
            <Link
              href="/blog"
              target="_blank"
              className="hidden sm:inline-flex text-sm text-slate-400 hover:text-slate-200 px-3 py-2 transition-colors duration-200 cursor-pointer"
            >
              Voir le blog
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="glass text-sm text-slate-400 hover:text-slate-200 px-3 py-2 rounded-xl transition-colors duration-200 cursor-pointer"
              >
                Déconnexion
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">{children}</main>
    </div>
  );
}
