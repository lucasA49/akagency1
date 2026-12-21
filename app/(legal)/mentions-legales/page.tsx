import Link from "next/link";
import type { Metadata } from "next";
import { COMPANY } from "@/lib/company";
import LegalPage, { Field } from "../LegalPage";

export const metadata: Metadata = {
  title: "Mentions légales — AK Agency",
  robots: { index: false, follow: true },
};

export default function MentionsLegales() {
  const { legal, host } = COMPANY;

  return (
    <LegalPage label="Informations légales" title={["Mentions", "légales"]}>
      <h2>Éditeur du site</h2>
      <ul>
        <li><strong>Nom ou raison sociale :</strong> <Field value={legal.owner} /></li>
        <li><strong>Statut :</strong> <Field value={legal.status} /></li>
        <li><strong>Adresse :</strong> <Field value={legal.address} /></li>
        <li><strong>SIRET :</strong> <Field value={legal.siret} /></li>
        <li><strong>TVA :</strong> <Field value={legal.vat} /></li>
        <li><strong>Téléphone :</strong> <Field value={COMPANY.phone} /></li>
        <li><strong>Email :</strong> <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
        <li><strong>Directeur de la publication :</strong> <Field value={legal.publisher} /></li>
      </ul>

      <h2>Hébergement</h2>
      <ul>
        <li><strong>Hébergeur :</strong> <Field value={host.name} /></li>
        <li><strong>Adresse :</strong> <Field value={host.address} /></li>
        <li><strong>Téléphone :</strong> <Field value={host.phone} /></li>
      </ul>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, visuels et le logo de ce site appartiennent à {COMPANY.name}, sauf mention contraire.
        Toute reproduction sans autorisation écrite est interdite. Les sites présentés dans les réalisations
        sont la propriété de leurs clients respectifs et sont montrés avec leur accord.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Les informations envoyées via le formulaire de contact et les statistiques de visite sont traitées
        comme expliqué dans la <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>
    </LegalPage>
  );
}
