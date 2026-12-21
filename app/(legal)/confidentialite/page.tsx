import Link from "@/app/components/Link";
import type { Metadata } from "next";
import { COMPANY } from "@/lib/company";
import LegalPage, { Field } from "../LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité — AK Agency",
  robots: { index: false, follow: true },
};

export default function Confidentialite() {
  const email = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;

  return (
    <LegalPage label="Vos données" title={["Politique de", "confidentialité"]} updated="21 décembre 2026">
      <p>
        Ce site collecte le moins de données possible : uniquement ce qu&apos;il faut pour vous répondre. Rien
        n&apos;est revendu ni utilisé pour de la publicité, et aucun outil de suivi (mesure d&apos;audience, réseaux
        sociaux…) n&apos;est installé.
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        <Field value={COMPANY.legal.owner} /> ({COMPANY.name}), <Field value={COMPANY.legal.address} />.
        Pour toute question sur vos données : {email}.
      </p>

      <h2>Formulaire de contact</h2>
      <ul>
        <li><strong>Données :</strong> nom, email, téléphone (facultatif), type de projet (facultatif) et votre message.</li>
        <li><strong>Pourquoi :</strong> répondre à votre demande et, si vous le souhaitez, vous envoyer un devis.</li>
        <li><strong>Base légale :</strong> mesures précontractuelles prises à votre demande (article 6.1.b du RGPD).</li>
        <li>
          <strong>Qui y a accès :</strong> uniquement {COMPANY.name}. Votre message est acheminé par email via notre
          prestataire d&apos;envoi (Resend) ; il n&apos;est pas conservé sur le site.
        </li>
        <li>
          <strong>Combien de temps :</strong> le temps de traiter votre demande, puis au maximum 3 ans après notre
          dernier échange si aucun projet n&apos;est engagé.
        </li>
      </ul>
      <p>
        Pour éviter les envois abusifs, votre adresse IP est utilisée temporairement, en mémoire uniquement
        (30 minutes au plus) ; elle n&apos;est pas enregistrée.
      </p>

      <h2>Cookies</h2>
      <p>
        Ce site ne dépose aucun cookie et n&apos;enregistre rien dans votre navigateur : pas de mesure
        d&apos;audience, pas de publicité, pas de bouton de réseau social. C&apos;est pour cela qu&apos;aucun
        bandeau de consentement ne s&apos;affiche.
      </p>

      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par <Field value={COMPANY.host.name} />. Comme tout hébergeur, il peut conserver des journaux
        techniques (adresse IP, date de connexion) pour assurer la sécurité du service.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez accéder à vos données, les faire corriger ou supprimer, vous opposer à leur utilisation ou en
        demander la limitation ou la portabilité : écrivez à {email}. Nous répondons dans un délai d&apos;un mois.
        Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL
        (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>).
      </p>

      <p>
        Voir aussi les <Link href="/mentions-legales">mentions légales</Link>.
      </p>
    </LegalPage>
  );
}
