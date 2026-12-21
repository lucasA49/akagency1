/* ════════════════════════════════════════════════════════════════════
   Réalisations — À COMPLÉTER avec de vrais projets.
   C'est l'élément qui rassure le plus un futur client : dès qu'un projet
   est ajouté ici, la section « Réalisations » apparaît sur l'accueil
   et dans le menu. Ne mettez que des projets réels, avec l'accord du client.

   Exemple :
   {
     name: "Boulangerie Durand",
     sector: "Boulangerie artisanale",
     city: "Angers",
     offer: "Site vitrine",
     summary: "Site vitrine avec la carte des produits, les horaires et la commande de gâteaux.",
     image: "/realisations/boulangerie-durand.jpg", // capture d'écran 16:10 dans public/realisations/
     url: "https://boulangerie-durand.fr",          // optionnel
   },
   ════════════════════════════════════════════════════════════════════ */

export type Project = {
  name: string;
  sector: string;
  city?: string;
  offer: string;
  summary: string;
  image: string;
  url?: string;
};

export const PROJECTS: Project[] = [];
