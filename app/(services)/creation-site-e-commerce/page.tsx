import type { Metadata } from "next";
import OfferPage from "@/app/components/OfferPage";
import { IN_CITY } from "@/lib/company";
import { getOffer } from "@/lib/offers";
import { pageMetadata } from "@/lib/seo";

const offer = getOffer("creation-site-e-commerce");

export const metadata: Metadata = pageMetadata({
  title: `${offer.service}${IN_CITY}`,
  description: `Création de boutique en ligne${IN_CITY} : catalogue, paiement sécurisé, gestion des commandes et des stocks, et formation pour tout gérer vous-même.`,
  path: offer.href,
});

export default function Page() {
  return (
    <OfferPage
      offer={offer}
      intro="Vendez vos produits sur internet avec une boutique simple à utiliser pour vos clients, et simple à gérer pour vous."
      ctaLabel="Demander un devis"
      details={[
    { title: "Un achat simple pour vos clients", desc: "Des fiches produits claires, un panier et une commande en quelques clics, sur ordinateur comme sur téléphone." },
    { title: "Paiement sécurisé", desc: "Carte bancaire, PayPal et autres moyens de paiement courants, intégrés et sécurisés." },
    { title: "Commandes et stocks au même endroit", desc: "Un espace d'administration pour ajouter vos produits, suivre les commandes et gérer les stocks." },
    { title: "Visible sur Google", desc: "Pages produits optimisées pour le référencement et boutique rapide à charger." },
      ]}
      steps={[
    { title: "Échange", desc: "On fait le point sur vos produits, votre façon de livrer et vos moyens de paiement." },
    { title: "Maquette", desc: "Vous validez le design de la boutique et le parcours d'achat avant la construction." },
    { title: "Construction", desc: "On met en place la boutique, le paiement, la livraison et vos premiers produits." },
    { title: "Lancement", desc: "Tests de commande, mise en ligne, et formation pour gérer la boutique au quotidien." },
      ]}
    />
  );
}
