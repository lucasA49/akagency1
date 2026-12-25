import Link from "@/app/components/Link";
import type { Metadata } from "next";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import { Arrow, Roll } from "@/app/components/ui";
import { OFFERS_PATH } from "@/lib/offers";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="theme-light">
        <section className="wrap pt-16 md:pt-24 pb-24 md:pb-32">
          <p className="eyebrow mb-5">Erreur 404</p>
          <h1 className="display-l">
            Cette page
            <br />
            n&apos;existe pas<span className="accent">.</span>
          </h1>
          <p className="lead muted mt-8 max-w-xl">
            Le lien est peut-être ancien ou mal recopié. Pas d&apos;inquiétude : tout le reste du site est là.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-accent">
              <Roll>Retour à l&apos;accueil</Roll>
              <Arrow />
            </Link>
            <Link href={OFFERS_PATH} className="btn btn-line">
              <Roll>Voir les offres</Roll>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
