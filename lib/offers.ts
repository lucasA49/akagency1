export type Offer = {
  slug: string;
  href: string;
  title: string;
  forWho: string;
  summary: string;
  included: string[];
  delay: string;
  /* Prix indicatif, ex. "À partir de 990 € HT". Vide = « Sur devis ».
     Afficher un prix de départ rassure beaucoup les petites entreprises. */
  price: string;
};

/* Les trois offres du site. Tout le reste (design, développement, hébergement…)
   est inclus dedans plutôt que vendu à part. */
export const OFFERS: Offer[] = [
  {
    slug: "site-vitrine",
    href: "/notre-expertise/site-vitrine",
    title: "Site vitrine",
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
    slug: "site-ecommerce",
    href: "/notre-expertise/site-ecommerce",
    title: "Boutique en ligne",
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
    slug: "seo",
    href: "/notre-expertise/seo",
    title: "Référencement Google",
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
