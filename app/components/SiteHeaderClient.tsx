"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "@/app/components/Link";
import { usePathname } from "next/navigation";
import { Roll, cssVars } from "@/app/components/ui";
import Logo from "@/app/components/Logo";

type NavLink = { label: string; href: string };

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

type Tone = "top" | "dark" | "light";
const THEMED = ".theme-dark, .theme-light, .theme-white";

/* L'en-tête prend la couleur de la section qui passe juste en dessous de lui. */
function readTone(overlay: boolean): Tone {
  if (overlay && window.scrollY < 8) return "top";
  const bottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 72;
  const below = document.elementFromPoint(window.innerWidth / 2, bottom + 2)?.closest(THEMED);
  return below?.classList.contains("theme-dark") ? "dark" : "light";
}

/* overlay : en-tête transparent posé sur le hero de l'accueil.
   Ensuite, il prend la couleur de la section qui passe dessous. */
export default function SiteHeaderClient({
  overlay = false,
  nav,
  phone,
}: {
  overlay?: boolean;
  nav: NavLink[];
  phone?: { label: string; href: string };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const tone = useSyncExternalStore(
    subscribe,
    () => readTone(overlay),
    () => (overlay ? "top" : "light"),
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));
  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`site-header is-${tone}${overlay ? " is-overlay" : ""}${open ? " menu-open" : ""}`}
      >
        <div className="wrap flex h-full items-center justify-between gap-6">
          <Link href="/" className="shrink-0" onClick={close}>
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-9 text-[0.95rem]" aria-label="Navigation principale">
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="ulink-hover"
                aria-current={isActive(l.href) ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            {phone && (
              <a href={phone.href} className="ulink-hover hidden xl:inline text-[0.95rem] whitespace-nowrap">
                {phone.label}
              </a>
            )}
            <Link href="/#contact" className="btn btn-accent btn-sm hidden sm:inline-flex" onClick={close}>
              <Roll>Demander un devis</Roll>
            </Link>
            <button
              type="button"
              className="menu-btn md:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((o) => !o)}
            >
              <span>{open ? "Fermer" : "Menu"}</span>
              <span className="menu-icon" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="menu-mobile" className="menu theme-dark md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <nav aria-label="Navigation mobile">
            {[{ label: "Accueil", href: "/" }, ...nav].map((l, i) => (
              <Link key={l.href} href={l.href} className="menu-link" onClick={close}>
                <span style={cssVars({ "--i": i })}>{l.label}</span>
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-4">
            <Link href="/#contact" className="btn btn-accent w-full" onClick={close}>
              <Roll>Demander un devis gratuit</Roll>
            </Link>
            {phone && (
              <a href={phone.href} className="btn btn-line w-full">
                Appeler le {phone.label}
              </a>
            )}
            <p className="label">Réponse sous 24h ouvrées</p>
          </div>
        </div>
      )}
    </>
  );
}
