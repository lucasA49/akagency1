import type { Metadata } from "next";
import OfferPage from "@/app/components/OfferPage";
import { IN_CITY } from "@/lib/company";
import { getOffer } from "@/lib/offers";
import { pageMetadata } from "@/lib/seo";

const offer = getOffer("creation-site-vitrine");

export const metadata: Metadata = pageMetadata({
  title: `${offer.service}${IN_CITY}`,
  description: `Création de site vitrine${IN_CITY} pour artisans, commerces et PME : design sur-mesure adapté au mobile, textes, référencement et hébergement inclus.`,
  path: offer.href,
});

export default function Page() {
  return (
    <OfferPage
      offer={offer}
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
