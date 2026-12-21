import Link from "next/link";
import { OFFERS } from "@/lib/offers";
import { COMPANY, phoneHref } from "@/lib/company";
import { hasPublishedPosts } from "@/lib/posts";
import { CookieSettingsButton } from "@/app/components/CookieConsent";
import { Arrow, Roll } from "@/app/components/ui";
import { LogoStacked } from "@/app/components/Logo";

/* cta={false} sur l'accueil, qui se termine déjà par le formulaire de contact */
export default function SiteFooter({ cta = true }: { cta?: boolean }) {
  const where = COMPANY.area || COMPANY.city;

  return (
    <footer className="theme-dark">
      <div className={`wrap pb-8 ${cta ? "pt-20 md:pt-24" : "pt-0"}`}>
        <div className={`grid gap-12 md:grid-cols-[1.5fr_1fr_1fr] ${cta ? "" : "pt-14 md:pt-16 border-t hairline"}`}>
          <div>
            <Link href="/" className="inline-block">
              <LogoStacked />
            </Link>
            {cta ? (
              <>
                <p className="text-xl font-semibold leading-snug tracking-[-0.02em] mt-8 max-w-sm">
                  Un projet&nbsp;? Parlons-en autour d&apos;un café.
                </p>
                <Link href="/#contact" className="btn btn-accent mt-7">
                  <Roll>Demander un devis</Roll>
                  <Arrow />
                </Link>
              </>
            ) : (
              <p className="muted mt-7 max-w-xs leading-relaxed">
                Création de sites internet {where ? `à ${where}` : "pour les entreprises de la région"} : sites vitrines,
                boutiques en ligne et référencement Google.
              </p>
            )}
          </div>

          <div>
            <p className="label mb-5">Offres</p>
            <ul className="flex flex-col gap-3">
              {OFFERS.map((o) => (
                <li key={o.slug}>
                  <Link href={o.href} className="ulink-hover">{o.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-5">Contact</p>
            <ul className="flex flex-col gap-3">
              <li><a href={`mailto:${COMPANY.email}`} className="ulink-hover [overflow-wrap:anywhere]">{COMPANY.email}</a></li>
              {COMPANY.phone && (
                <li><a href={phoneHref(COMPANY.phone)} className="ulink-hover">{COMPANY.phone}</a></li>
              )}
              <li><Link href="/#contact" className="ulink-hover">Formulaire de contact</Link></li>
              {hasPublishedPosts() && <li><Link href="/blog" className="ulink-hover">Blog</Link></li>}
            </ul>
          </div>
        </div>

        <div className="mt-16 md:mt-20 pt-6 border-t hairline flex flex-col gap-4 md:flex-row md:items-center md:justify-between label">
          <span>
            © {new Date().getFullYear()} {COMPANY.name}
            {COMPANY.legal.siret && <> · SIRET {COMPANY.legal.siret}</>}
          </span>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Informations légales">
            <Link href="/mentions-legales" className="ulink-hover">Mentions légales</Link>
            <Link href="/confidentialite" className="ulink-hover">Confidentialité</Link>
            <CookieSettingsButton className="ulink-hover uppercase cursor-pointer" />
            <a href="#" className="ulink-hover">Haut de page ↑</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
