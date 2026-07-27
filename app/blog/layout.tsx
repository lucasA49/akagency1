"use client";

import { useLayoutEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try { return (localStorage.getItem("ak-theme") as "dark" | "light") || "dark"; }
    catch { return "dark"; }
  });
  const pathname = usePathname();

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("ak-theme", theme);
  }, [theme]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>

      <header className="fixed top-0 left-0 right-0 z-50 glass" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link href="/" className="font-bold text-base gradient-text">AK Agency</Link>
            <span className="text-slate-700 hidden sm:inline">/</span>
            <Link
              href="/blog"
              className={`text-sm hidden sm:inline transition-colors duration-200 ${
                pathname === "/blog" ? "text-slate-100 font-semibold" : "text-slate-500 hover:text-slate-200"
              }`}
            >
              Blog
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              className="glass p-2 rounded-xl text-slate-400 hover:text-slate-200 transition-colors duration-200 cursor-pointer"
              aria-label="Changer de thème"
            >
              {theme === "dark" ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4.5" /><line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
            <Link
              href="/#contact"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-violet-500 text-white font-semibold px-4 py-2 rounded-xl text-sm hover:opacity-85 transition-opacity duration-200 cursor-pointer"
            >
              Contact
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-16">{children}</main>

      <footer className="px-4 sm:px-6 py-8" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <Link href="/" className="font-bold text-base gradient-text">AK Agency</Link>
          <span className="text-slate-600 text-xs">© {new Date().getFullYear()} AK Agency. Tous droits réservés.</span>
          <Link href="/notre-expertise" className="text-slate-500 hover:text-slate-300 transition-colors duration-200 text-xs">
            Notre Expertise
          </Link>
        </div>
      </footer>
    </div>
  );
}
