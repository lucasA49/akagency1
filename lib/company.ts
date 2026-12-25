import { CONTACT_EMAIL } from "@/lib/constants";

/* ════════════════════════════════════════════════════════════════════
   Informations sur l'entreprise — À COMPLÉTER.
   Un champ laissé vide n'est pas affiché sur le site (sauf dans les
   mentions légales, où il apparaît comme « à compléter » : ces
   informations sont obligatoires pour un site professionnel en France).
   ════════════════════════════════════════════════════════════════════ */
export const COMPANY = {
  name: "AK Agency",
  email: CONTACT_EMAIL,

  /* Ville où vous êtes installé. Affichée dans le hero, les titres Google,
     le titre de chaque offre et le pied de page. */
  city: "Cholet",
  /* Zone d'intervention, en quelques mots (« les entreprises de … », « à … »). */
  area: "Cholet et alentours",
  /* Communes citées dans la section « Votre agence web à Cholet » de l'accueil
     et déclarées à Google comme zone desservie. N'y laissez que celles où vous
     travaillez vraiment : une longue liste n'aide pas le référencement. */
  towns: [
    "Cholet",
    "Saint-Léger-sous-Cholet",
    "La Séguinière",
    "Le May-sur-Èvre",
    "Trémentines",
    "La Tessoualle",
    "Maulévrier",
    "Mortagne-sur-Sèvre",
    "Sèvremoine",
    "Beaupréau-en-Mauges",
    "Chemillé-en-Anjou",
    "Mauléon",
    "Les Herbiers",
  ],
  /* Adresses de vos profils publics : fiche Google (Google Business Profile),
     LinkedIn, Facebook… Elles aident Google à relier ces profils au site. */
  profiles: [] as string[],
  /* Téléphone au format affiché, ex. "06 12 34 56 78". */
  phone: "",

  /* Mentions légales (loi pour la confiance dans l'économie numérique, art. 6). */
  legal: {
    owner: "",      // Nom et prénom (entrepreneur individuel) ou raison sociale
    status: "",     // ex. "Entrepreneur individuel (micro-entreprise)" ou "SASU au capital de 1 000 €"
    siret: "",
    address: "",    // Adresse du siège
    vat: "",        // N° de TVA intracommunautaire, ou "TVA non applicable, art. 293 B du CGI"
    publisher: "",  // Directeur de la publication (en général vous-même)
  },

  /* Hébergeur du site (obligatoire dans les mentions légales). */
  host: {
    name: "",     // ex. "OVH SAS"
    address: "",  // ex. "2 rue Kellermann, 59100 Roubaix, France"
    phone: "",
  },
};

/** " à Cholet" si la ville est renseignée, sinon rien : pour les titres et descriptions. */
export const IN_CITY = COMPANY.city ? ` à ${COMPANY.city}` : "";

/** "Agence web à Cholet" si la ville est renseignée, sinon "Agence web locale". */
export const AGENCY_LABEL = COMPANY.city ? `Agence web${IN_CITY}` : "Agence web locale";

/** Lien tel: utilisable dans un href, ex. "tel:+33612345678". */
export function phoneHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("0") ? `+33${digits.slice(1)}` : digits}`;
}
