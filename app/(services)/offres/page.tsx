import Link from "@/app/components/Link";
import type { Metadata } from "next";
import { COMPANY } from "@/lib/company";
import { OFFERS, OFFERS_PATH } from "@/lib/offers";
import { pageMetadata } from "@/lib/seo";
import { Arrow, ArrowUpRight, Lines, Roll, d } from "@/app/components/ui";

const where = COMPANY.area || COMPANY.city;

export const metadata: Metadata = pageMetadata({
  title: "Nos offres : site vitrine, e-commerce et SEO",
  description: `Site vitrine, boutique en ligne ou référencement Google : trois offres claires pour les entreprises ${where ? `de ${where}` : "de la région"}. Design et hébergement inclus.`,
  path: OFFERS_PATH,
});

export default function OffresPage() {
  return (
    <>
      <section className="theme-light pt-12 md:pt-20 pb-14 md:pb-20">
        <div className="wrap">
          <p className="eyebrow mb-5">Nos offres</p>
          <h1 className="display-l" data-reveal="lines">
            <Lines lines={["Trois offres,", <span key="b" className="accent">pas plus.</span>]} />
          </h1>
          <p className="lead muted max-w-2xl mt-10" data-reveal style={d(150)}>
            Pour la création d&apos;un site, le design, la rédaction, l&apos;hébergement et la mise en ligne sont inclus :
            vous n&apos;avez pas à assembler plusieurs prestations.
          </p>
        </div>
      </section>

      <section className="theme-light pb-20 md:pb-28">
        <div className="wrap">
          <div className="border-t hairline">
            {OFFERS.map((o, i) => (
              <Link key={o.slug} href={o.href} className="offer-row" data-reveal style={d(i * 100)}>
                <div className="grid gap-4 md:grid-cols-[4rem_1.1fr_1.4fr_auto] md:items-center md:gap-8 py-8 md:py-12 px-1 md:px-6">
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="display-s">{o.title}</h2>
                    <p className="muted text-sm mt-2">{o.forWho}</p>
                  </div>
                  <p className="muted max-w-xl leading-relaxed">{o.summary}</p>
                  <span className="row-arrow grid place-items-center w-12 h-12 md:w-14 md:h-14 rounded-full border hairline">
                    <ArrowUpRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="theme-dark">
        <div className="wrap py-16 md:py-24 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <h2 className="display-m max-w-2xl" data-reveal="lines">
            <Lines lines={["Vous hésitez", <span key="b" className="accent">entre deux offres&nbsp;?</span>]} />
          </h2>
          <div className="flex flex-col gap-4 md:items-end" data-reveal style={d(150)}>
            <p className="muted max-w-xs md:text-right">Expliquez-nous votre activité en deux lignes, on vous dit ce qui vous convient.</p>
            <Link href="/#contact" className="btn btn-accent">
              <Roll>Nous écrire</Roll>
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
