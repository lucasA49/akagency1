import { Lines, d } from "@/app/components/ui";

/* Gabarit commun des pages légales */
export default function LegalPage({
  label,
  title,
  updated,
  children,
}: {
  label: string;
  title: string[];
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="pt-12 md:pt-20 pb-10 md:pb-14">
        <div className="wrap">
          <p className="eyebrow mb-5">{label}</p>
          <h1 className="display-l" data-reveal="lines">
            <Lines lines={title} />
          </h1>
          {updated && (
            <p className="muted mt-8" data-reveal style={d(150)}>Dernière mise à jour : {updated}</p>
          )}
        </div>
      </section>
      <section className="pb-24 md:pb-32">
        <div className="wrap">
          <div className="article-content max-w-3xl border-t hairline pt-4">{children}</div>
        </div>
      </section>
    </>
  );
}

/** Champ obligatoire pas encore renseigné dans lib/company.ts */
export function Field({ value }: { value: string }) {
  return value ? <>{value}</> : <em className="not-italic font-medium text-[#c2410c]">à compléter</em>;
}
