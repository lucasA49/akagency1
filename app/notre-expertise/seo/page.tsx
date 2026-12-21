import type { Metadata } from "next";
import OfferPage from "@/app/components/OfferPage";
import { OFFERS } from "@/lib/offers";

export const metadata: Metadata = {
  title: "Référencement Google — AK Agency",
  description: "Référencement naturel (SEO) pour apparaître sur Google quand vos clients vous cherchent : audit, mots-clés, corrections techniques, Google Business Profile et suivi mensuel.",
};

export default function Page() {
  return (
    <OfferPage
      offer={OFFERS[2]}
      intro="Vous avez déjà un site, mais personne ne le trouve ? On l'améliore pour qu'il apparaisse quand vos clients cherchent vos services sur Google, sans payer de publicité."
      ctaLabel="Demander un audit gratuit"
      details={[
    { title: "Un audit de départ", desc: "On analyse votre site et vos concurrents pour savoir ce qui vous empêche d'apparaître sur Google." },
    { title: "Les bons mots-clés", desc: "On identifie ce que vos clients tapent réellement sur Google, et on oriente vos pages vers ces recherches." },
    { title: "Corrections et contenus", desc: "On corrige les problèmes techniques et on améliore ou rédige les contenus de vos pages." },
    { title: "Recherches locales", desc: "On optimise votre fiche Google Business Profile pour apparaître sur Google Maps dans votre secteur." },
      ]}
      steps={[
    { title: "Audit", desc: "Analyse de votre site et de vos concurrents, et liste des priorités." },
    { title: "Plan d'action", desc: "Les mots-clés visés et les actions à mener, expliqués simplement." },
    { title: "Mise en œuvre", desc: "Corrections techniques, contenus et fiche Google Business Profile." },
    { title: "Suivi", desc: "Un point chaque mois sur vos positions et vos visites, et des ajustements." },
      ]}
    />
  );
}
