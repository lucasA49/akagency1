import Link from "@/app/components/Link";
import JsonLd from "@/app/components/JsonLd";
import Steps from "@/app/components/Steps";
import { Arrow, ArrowUpRight, Check, Lines, Roll, d } from "@/app/components/ui";
import { COMPANY } from "@/lib/company";
import { OFFERS, OFFERS_PATH, type Offer } from "@/lib/offers";
import { serviceJsonLd } from "@/lib/seo";

export type OfferPageContent = {
  offer: Offer;
  intro: string;
  /* Ce que le client obtient, expliqué simplement */
  details: { title: string; desc: string }[];
  steps: { title: string; desc: string }[];
  ctaLabel: string;
};

export default function OfferPage({ offer, intro, details, steps, ctaLabel }: OfferPageContent) {
  const index = OFFERS.findIndex((o) => o.slug === offer.slug);
  const others = OFFERS.filter((o) => o.slug !== offer.slug);
  /* Le titre dit la prestation et la ville (« Site vitrine à Cholet »), ville en bleu.
     Sans ville renseignée : le premier mot, puis le reste en bleu. */
  const titleWords = offer.title.split(" ");
  const titleLines: React.ReactNode[] = COMPANY.city
    ? [offer.title, <span key="city" className="accent">à {COMPANY.city}</span>]
    : [titleWords[0], <span key="rest" className="accent">{titleWords.slice(1).join(" ")}</span>];

  return (
    <>
      {/* Prestation et fil d'Ariane, lisibles par Google */}
      <JsonLd data={serviceJsonLd(offer)} />

      {/* ── En-tête ── */}
      <section className="theme-light pt-12 md:pt-20 pb-14 md:pb-20">
        <div className="wrap">
          <Link href={OFFERS_PATH} className="label ulink-hover">← Toutes les offres</Link>
          <p className="eyebrow mt-12 md:mt-16 mb-5">Offre {String(index + 1).padStart(2, "0")}</p>
          <h1 className="display-l" data-reveal="lines">
            <Lines lines={titleLines} />
          </h1>
          <div className="mt-8 md:mt-12 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
            <p className="lead muted max-w-xl" data-reveal style={d(150)}>{intro}</p>
            <div className="md:justify-self-end" data-reveal style={d(250)}>
              <Link href="/#contact" className="btn btn-accent">
                <Roll>{ctaLabel}</Roll>
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Fiche pratique ── */}
      <section className="theme-light pb-20 md:pb-28">
        <div className="wrap">
          <div className="theme-dark rounded-[1.75rem] md:rounded-[2.25rem] p-6 sm:p-10 md:p-14 grid gap-12 md:grid-cols-[1fr_1.4fr]" data-reveal>
            <dl className="grid gap-8 sm:grid-cols-3 md:grid-cols-1 content-start">
              <div>
                <dt className="label mb-2">Pour qui</dt>
                <dd className="text-lg">{offer.forWho}</dd>
              </div>
              <div>
                <dt className="label mb-2">Délai</dt>
                <dd className="text-lg">{offer.delay}</dd>
              </div>
              <div>
                <dt className="label mb-2">Prix</dt>
                <dd className="text-lg">{offer.price || "Sur devis gratuit, sous 24h ouvrées"}</dd>
              </div>
            </dl>
            <div className="md:border-l hairline md:pl-12">
              <p className="label mb-6">Inclus</p>
              <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {offer.included.map((item) => (
                  <li key={item} className="flex gap-3 leading-snug">
                    <Check className="check accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Détails ── */}
      <section className="theme-white py-20 md:py-28">
        <div className="wrap">
          <p className="eyebrow mb-5">Ce que vous obtenez</p>
          <h2 className="display-m max-w-3xl" data-reveal="lines">
            <Lines lines={["Concrètement,", <span key="b" className="accent">voici ce qu&apos;on fait</span>]} />
          </h2>
          <div className="mt-12 md:mt-16 grid sm:grid-cols-2 border-t hairline">
            {details.map((item, i) => (
              <div
                key={item.title}
                className={`py-8 md:py-10 border-b hairline ${i % 2 === 1 ? "sm:border-l sm:pl-10" : "sm:pr-10"}`}
                data-reveal
                style={d((i % 2) * 120)}
              >
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display-s mt-4">{item.title}</h3>
                <p className="muted mt-3 max-w-md leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Étapes ── */}
      <section className="theme-light py-20 md:py-28">
        <div className="wrap">
          <p className="eyebrow mb-5">Méthode</p>
          <h2 className="display-m" data-reveal="lines">
            <Lines lines={["Les étapes"]} />
          </h2>
          <div className="mt-12 md:mt-14">
            <Steps steps={steps} />
          </div>
        </div>
      </section>

      {/* ── Autres offres ── */}
      <section className="theme-white py-16 md:py-24">
        <div className="wrap">
          <p className="eyebrow mb-6">Voir aussi</p>
          <div className="border-t hairline">
            {others.map((o) => (
              <Link key={o.slug} href={o.href} className="offer-row">
                <div className="flex items-center justify-between gap-6 py-7 md:py-9 px-1 md:px-6">
                  <div>
                    <p className="display-s">{o.title}</p>
                    <p className="muted text-sm mt-2">{o.forWho}</p>
                  </div>
                  <span className="row-arrow grid place-items-center w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-full border hairline">
                    <ArrowUpRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Appel à l'action (le pied de page suit, sans doublon) ── */}
      <section className="theme-dark">
        <div className="wrap py-16 md:py-24 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <h2 className="display-l" data-reveal="lines">
            <Lines lines={["Un projet", <span key="b" className="accent">en tête&nbsp;?</span>]} />
          </h2>
          <div className="flex flex-col gap-4 md:items-end" data-reveal style={d(150)}>
            <p className="muted max-w-xs md:text-right">Décrivez-le en quelques lignes, on vous répond sous 24h ouvrées.</p>
            <Link href="/#contact" className="btn btn-accent">
              <Roll>{ctaLabel}</Roll>
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
