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

  /* Ville où vous êtes installé, ex. "Angers". Affichée dans le hero,
     le titre Google et le pied de page. */
  city: "",
  /* Zone d'intervention, ex. "Angers et tout le Maine-et-Loire". */
  area: "",
  /* Téléphone au format affiché, ex. "06 12 34 56 78". */
  phone: "",

  /* La personne derrière l'agence : une photo et un prénom rassurent
     bien plus qu'un logo. La section « Qui sommes-nous » apparaît
     sur l'accueil dès que le nom est rempli. */
  founder: {
    name: "",   // ex. "Prénom Nom"
    role: "",   // ex. "Fondateur, développeur web"
    photo: "",  // ex. "/equipe/portrait.jpg" (fichier placé dans public/equipe/)
    bio: "",    // 2 ou 3 phrases : parcours, pourquoi l'agence, votre façon de travailler
  },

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

/** "Agence web à Angers" si la ville est renseignée, sinon "Agence web locale". */
export const AGENCY_LABEL = COMPANY.city ? `Agence web à ${COMPANY.city}` : "Agence web locale";

/** Lien tel: utilisable dans un href, ex. "tel:+33612345678". */
export function phoneHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("0") ? `+33${digits.slice(1)}` : digits}`;
}
