import type { Metadata } from "next";
import OfferPage from "@/app/components/OfferPage";
import { OFFERS } from "@/lib/offers";

export const metadata: Metadata = {
  title: "Site vitrine — AK Agency",
  description: "Création de site vitrine sur-mesure pour artisans, commerces et PME : design adapté au mobile, textes, référencement de base, hébergement inclus. En ligne en 3 à 4 semaines.",
};

export default function Page() {
  return (
    <OfferPage
      offer={OFFERS[0]}
      intro="Un site qui présente clairement votre activité, rassure vos futurs clients et leur donne envie de vous contacter. Vous n'avez rien de technique à gérer."
      ctaLabel="Demander un devis"
      details={[
    { title: "Un design à votre image", desc: "Pas de modèle générique : le site est conçu pour votre entreprise, et il s'affiche parfaitement sur téléphone, où se trouvent la majorité de vos visiteurs." },
    { title: "Des textes qui parlent à vos clients", desc: "On rédige ensemble des textes simples qui expliquent ce que vous faites, pour qui, et comment vous joindre." },
    { title: "Rapide et bien référencé", desc: "Un site qui se charge vite et qui respecte les bases du référencement Google, pour que vos clients vous trouvent." },
    { title: "Vous restez autonome", desc: "On vous montre comment modifier vos textes et vos photos. Le site vous appartient entièrement." },
      ]}
      steps={[
    { title: "Échange", desc: "On fait le point sur votre activité, vos clients et ce que le site doit apporter." },
    { title: "Maquette", desc: "Vous voyez à quoi ressemblera le site et vous validez chaque page avant la construction." },
    { title: "Construction", desc: "On développe le site, on intègre vos textes et photos, vous relisez." },
    { title: "Mise en ligne", desc: "Le site est publié, on vous forme pour le modifier, et on reste joignables." },
      ]}
    />
  );
}
