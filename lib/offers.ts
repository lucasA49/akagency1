export type Offer = {
  /* Adresse de la page : des mots que les clients tapent sur Google, sans accents */
  slug: string;
  href: string;
  title: string;
  /* La prestation, telle qu'on la cherche sur Google (titre de la page, données pour Google) */
  service: string;
  forWho: string;
  summary: string;
  included: string[];
  delay: string;
  /* Prix indicatif, ex. "À partir de 990 € HT". Vide = « Sur devis ».
     Afficher un prix de départ rassure beaucoup les petites entreprises. */
  price: string;
};

/* Page qui liste les offres */
export const OFFERS_PATH = "/offres";

/* Les trois offres du site. Tout le reste (design, développement, hébergement…)
   est inclus dedans plutôt que vendu à part.
   Changer un slug change l'adresse de la page : ajoutez alors une redirection
   de l'ancienne adresse dans next.config.ts, pour garder son référencement. */
export const OFFERS: Offer[] = [
  {
    slug: "creation-site-vitrine",
    href: "/creation-site-vitrine",
    title: "Site vitrine",
    service: "Création de site vitrine",
    forWho: "Artisans, indépendants, commerces, PME",
    summary:
      "Présentez votre activité, vos services et vos coordonnées. Vos clients vous trouvent et vous contactent.",
    included: [
      "Design sur-mesure, adapté au mobile",
      "Rédaction des textes avec vous",
      "Formulaire de contact",
      "Bases du référencement Google",
      "Hébergement et mise en ligne",
    ],
    delay: "3 à 4 semaines",
    price: "",
  },
  {
    slug: "creation-site-e-commerce",
    href: "/creation-site-e-commerce",
    title: "Boutique en ligne",
    service: "Création de site e-commerce",
    forWho: "Commerçants et marques qui veulent vendre en ligne",
    summary:
      "Vendez vos produits sur internet avec un paiement sécurisé et une gestion simple des commandes.",
    included: [
      "Catalogue produits et panier",
      "Paiement sécurisé (carte, PayPal…)",
      "Gestion des stocks et des commandes",
      "Formation pour tout gérer vous-même",
      "Hébergement et mise en ligne",
    ],
    delay: "Selon la taille du catalogue",
    price: "",
  },
  {
    slug: "referencement-naturel",
    href: "/referencement-naturel",
    title: "Référencement Google",
    service: "Référencement naturel (SEO)",
    forWho: "Entreprises qui ont déjà un site mais peu de visites",
    summary:
      "Apparaissez quand vos clients cherchent vos services sur Google, sans payer chaque clic.",
    included: [
      "Audit de votre site actuel",
      "Choix des mots-clés qui comptent",
      "Corrections techniques et contenus",
      "Fiche Google Business Profile",
      "Point mensuel sur les résultats",
    ],
    delay: "Premiers effets en quelques mois",
    price: "",
  },
];

/** L'offre d'une page, par son adresse (erreur au build si elle n'existe plus) */
export function getOffer(slug: string): Offer {
  const offer = OFFERS.find((o) => o.slug === slug);
  if (!offer) throw new Error(`Offre inconnue : ${slug}`);
  return offer;
}
