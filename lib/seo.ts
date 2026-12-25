import type { Metadata } from "next";
import { COMPANY, IN_CITY } from "@/lib/company";
import { SITE_URL } from "@/lib/constants";
import { OFFERS, OFFERS_PATH, type Offer } from "@/lib/offers";

/* ════════════════════════════════════════════════════════════════════
   Référencement : ce que Google lit en plus du texte des pages.
   - le titre et la description affichés dans les résultats ;
   - l'adresse canonique de chaque page (la seule version à indexer) ;
   - les données structurées (schema.org) : qui est l'entreprise, où elle
     travaille et ce qu'elle propose.
   Toutes les adresses partent de NEXT_PUBLIC_SITE_URL : elle doit être
   le vrai domaine du site en production.
   ════════════════════════════════════════════════════════════════════ */

/* L'accueil est la page qui doit sortir sur « agence web Cholet » */
export const HOME_TITLE = `Agence web${IN_CITY} : création de site internet | ${COMPANY.name}`;
export const HOME_DESCRIPTION = `${COMPANY.name}, agence web${IN_CITY} : création de sites vitrines, boutiques en ligne et référencement naturel sur Google. Devis gratuit sous 24h.`;

/* Aperçu sur les réseaux et messageries (l'image vient des fichiers opengraph-image) */
export const OPEN_GRAPH = { type: "website", locale: "fr_FR", siteName: COMPANY.name } as const;

/** Titre, description, adresse canonique et aperçu de partage d'une page.
    Le titre est complété par « | AK Agency » (cf. app/layout.tsx), sauf sur
    l'accueil, qui a déjà son titre complet. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...OPEN_GRAPH,
      title: path === "/" ? title : `${title} | ${COMPANY.name}`,
      description,
      url: path,
    },
  };
}

const HOME_URL = `${SITE_URL}/`;
const BUSINESS_ID = `${SITE_URL}/#entreprise`;

/* Communes desservies (lib/company.ts), au format schema.org */
const AREA_SERVED = COMPANY.towns.map((name) => ({ "@type": "City", name }));

/** L'entreprise et le site : sur l'accueil */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": BUSINESS_ID,
        name: COMPANY.name,
        description: `Agence web${IN_CITY} : création de sites vitrines, boutiques en ligne et référencement naturel.`,
        url: HOME_URL,
        logo: `${SITE_URL}/apple-icon`,
        image: `${SITE_URL}/opengraph-image`,
        email: COMPANY.email,
        ...(COMPANY.phone && { telephone: COMPANY.phone }),
        ...(COMPANY.city && {
          address: { "@type": "PostalAddress", addressLocality: COMPANY.city, addressCountry: "FR" },
        }),
        ...(AREA_SERVED.length > 0 && { areaServed: AREA_SERVED }),
        ...(COMPANY.profiles.length > 0 && { sameAs: COMPANY.profiles }),
        makesOffer: OFFERS.map((o) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: o.service, url: `${SITE_URL}${o.href}` },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        url: HOME_URL,
        name: COMPANY.name,
        inLanguage: "fr-FR",
        publisher: { "@id": BUSINESS_ID },
      },
    ],
  };
}

/** Une prestation et son fil d'Ariane : sur la page de chaque offre */
export function serviceJsonLd(offer: Offer) {
  const url = `${SITE_URL}${offer.href}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#prestation`,
        name: `${offer.service}${IN_CITY}`,
        serviceType: offer.service,
        description: offer.summary,
        url,
        provider: { "@type": "ProfessionalService", "@id": BUSINESS_ID, name: COMPANY.name, url: HOME_URL },
        ...(AREA_SERVED.length > 0 && { areaServed: AREA_SERVED }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: HOME_URL },
          { "@type": "ListItem", position: 2, name: "Nos offres", item: `${SITE_URL}${OFFERS_PATH}` },
          { "@type": "ListItem", position: 3, name: offer.title, item: url },
        ],
      },
    ],
  };
}
