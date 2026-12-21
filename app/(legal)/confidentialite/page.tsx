import Link from "next/link";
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
    <LegalPage label="Vos données" title={["Politique de", "confidentialité"]} updated="20 décembre 2026">
      <p>
        Ce site collecte le moins de données possible : ce qu&apos;il faut pour vous répondre, et des statistiques
        de visite internes. Rien n&apos;est revendu ni utilisé pour de la publicité, et aucun outil de suivi tiers
        (Google Analytics, réseaux sociaux…) n&apos;est installé.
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
          prestataire d&apos;envoi (Resend) ; il n&apos;est pas enregistré dans une base de données du site.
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

      <h2>Statistiques de visite</h2>
      <p>
        Pour savoir quelles pages sont consultées, le site enregistre chaque visite : la page vue, la date et le pays.
        Le pays est déduit de votre adresse IP par une base de données locale ; l&apos;adresse IP elle-même n&apos;est
        ni enregistrée ni transmise.
      </p>
      <p>
        Si vous acceptez le bandeau, un identifiant aléatoire est en plus conservé dans votre navigateur pour compter
        les visiteurs uniques. Il ne permet pas de vous identifier et n&apos;est partagé avec personne. Si vous refusez,
        rien n&apos;est conservé dans votre navigateur à part votre choix. Les données de visite sont supprimées
        au-delà de 13 mois.
      </p>
      <p>
        Vous pouvez changer d&apos;avis à tout moment avec le lien « Gérer les cookies » en bas de chaque page.
      </p>

      <h2>Ce qui est stocké dans votre navigateur</h2>
      <ul>
        <li><strong>ak_consent :</strong> votre choix (accepté ou refusé) pour ne pas vous le redemander.</li>
        <li><strong>ak_visitor_token :</strong> l&apos;identifiant aléatoire décrit plus haut, uniquement si vous avez accepté.</li>
      </ul>
      <p>Aucun cookie publicitaire ni cookie tiers n&apos;est utilisé.</p>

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
