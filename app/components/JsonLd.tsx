/* Données structurées (schema.org) : rien ne s'affiche, Google les lit.
   « < » est échappé pour qu'aucun texte ne puisse fermer la balise
   (cf. node_modules/next/dist/docs/01-app/02-guides/json-ld.md). */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
