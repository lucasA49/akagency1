import type { Metadata } from "next";
import Link from "@/app/components/Link";
import JsonLd from "@/app/components/JsonLd";
import ContactForm from "@/app/components/ContactForm";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import HeroScene from "@/app/components/HeroScene";
import Steps from "@/app/components/Steps";
import {
  Arrow, Check, Lines, Roll, d,
  IconBag, IconCalendar, IconChart, IconFile, IconKey, IconMonitor, IconUser,
} from "@/app/components/ui";
import { OFFERS } from "@/lib/offers";
import { AGENCY_LABEL, COMPANY, phoneHref } from "@/lib/company";
import { HOME_DESCRIPTION, HOME_TITLE, businessJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" });

const CONTACT_EMAIL = COMPANY.email;

/* Ce qu'on garantit à chaque client : des engagements, pas des statistiques */
const ENGAGEMENTS = [
  { Icon: IconFile, title: "Devis gratuit sous 24 h", text: "Clair et détaillé, sans engagement." },
  { Icon: IconCalendar, title: "En ligne en 3 à 4 semaines", text: "Pour un site vitrine, date fixée dans le devis." },
  { Icon: IconUser, title: "Un seul interlocuteur", text: "Du premier appel à la mise en ligne, et après." },
  { Icon: IconKey, title: "Le site vous appartient", text: "Une fois livré, le site et son contenu sont à vous." },
];

/* Une icône par offre, comme sur les visuels de la marque */
const OFFER_ICONS: Record<string, typeof IconMonitor> = {
  "creation-site-vitrine": IconMonitor,
  "creation-site-e-commerce": IconBag,
  "referencement-naturel": IconChart,
};

const STEPS = [
  {
    title: "On en parle",
    desc: "Un appel ou un café pour comprendre votre activité, vos clients et ce que vous attendez du site.",
  },
  {
    title: "Devis et maquette",
    desc: "Vous recevez un devis clair sous 24h. Une fois validé, on vous montre la maquette avant de construire quoi que ce soit.",
  },
  {
    title: "Création du site",
    desc: "On construit le site et on vous tient au courant. Vous relisez et demandez des modifications.",
  },
  {
    title: "Mise en ligne",
    desc: "Le site est mis en ligne, on vous forme pour le modifier vous-même, et on reste disponibles après.",
  },
];

const FAQ = [
  {
    q: "Combien coûte un site ?",
    a: "Le prix dépend surtout du nombre de pages et des fonctionnalités (boutique, réservation…). Décrivez votre besoin dans le formulaire : vous recevez un devis détaillé et gratuit sous 24h ouvrées, sans engagement.",
  },
  {
    q: "Combien de temps faut-il ?",
    a: "Comptez 3 à 4 semaines pour un site vitrine. Pour une boutique en ligne, le délai dépend du nombre de produits ; on vous donne une date précise dans le devis.",
  },
  {
    q: "Est-ce que je pourrai modifier mon site moi-même ?",
    a: "Oui. On vous forme à la mise en ligne pour que vous puissiez changer vos textes, photos ou produits sans nous appeler.",
  },
  {
    q: "Le site m'appartient-il ?",
    a: "Oui, entièrement. Une fois livré, le site et son contenu sont à vous.",
  },
  {
    q: "Mon site sera-t-il visible sur Google ?",
    a: "Les bases du référencement sont incluses dans chaque site (structure, vitesse, balises). Si vous voulez aller plus loin, on propose un accompagnement référencement dédié.",
  },
  {
    q: "Je ne sais pas de quoi j'ai besoin.",
    a: "C'est normal. Écrivez-nous en deux lignes ce que fait votre entreprise et ce que vous voulez obtenir : on vous oriente vers la solution la plus adaptée.",
  },
];

export default function Home() {
  const where = COMPANY.area || COMPANY.city;

  return (
    <>
      <SiteHeader overlay />

      <main>
        {/* Fiche d'entreprise lisible par Google (n'affiche rien) */}
        <JsonLd data={businessJsonLd()} />
        {/* ══ Hero ══ */}
        <section className="hero theme-white">
          <HeroScene />
          <div className="wrap relative z-[1] pt-5 pb-10 md:pb-14 lg:pt-[calc(var(--header-h)+1.5rem)] lg:pb-10">
            <div className="hero-text">
            {/* Le titre principal commence par « Agence web à Cholet » : c'est ce que Google
                lit en premier pour comprendre de quoi parle la page */}
            <h1>
              <span className="hero-fade eyebrow mb-6 md:mb-8" style={d(0)}>
                <span>{AGENCY_LABEL}{" "}</span>
              </span>
              <span className="display-xl block">
                <span className="hero-line"><span style={d(60)}>Des sites</span></span>
                <span className="hero-line"><span style={d(150)}>qui font venir</span></span>
                <span className="hero-line"><span className="accent" style={d(240)}>des clients.</span></span>
              </span>
            </h1>

            <div className="mt-8 md:mt-10 flex flex-col gap-7">
              <p className="hero-fade lead muted max-w-md" style={d(420)}>
                Sites vitrines, boutiques en ligne et référencement Google pour les entreprises
                {where ? ` de ${where}` : " de la région"}. Un seul interlocuteur, un devis gratuit sous 24h.
              </p>
              <div className="hero-fade grid gap-3 sm:flex sm:flex-wrap" style={d(520)}>
                <a href="#contact" className="btn btn-accent">
                  <Roll>Demander un devis</Roll>
                  <Arrow />
                </a>
                <a href="#offres" className="btn btn-line">
                  <Roll>Voir les offres</Roll>
                </a>
              </div>
            </div>
            </div>
          </div>

          {/* Sur grand écran, le hero remplit l'écran : rien ne dit que la page continue.
              Invitation à descendre (doublon de « Voir les offres », donc cachée aux lecteurs d'écran). */}
          <div className="hero-cue wrap" aria-hidden="true">
            <a href="#engagements" tabIndex={-1} className="hero-cue-link hero-fade" style={d(1000)}>
              <span className="hero-cue-btn"><Arrow className="hero-cue-arrow" /></span>
              Découvrir
            </a>
          </div>
        </section>

        {/* ══ Engagements ══ */}
        <section id="engagements" className="theme-light border-b hairline" aria-label="Nos engagements">
          <ul className="wrap engagements">
            {ENGAGEMENTS.map((e, i) => (
              <li key={e.title} className="engagement" data-reveal style={d(i * 80)}>
                <span className="icon-badge"><e.Icon /></span>
                <div>
                  <p className="font-semibold tracking-[-0.01em] mt-0.5">{e.title}</p>
                  <p className="muted text-[0.94rem] leading-relaxed mt-1">{e.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ══ Bandeau des offres : il glisse à mesure qu'on descend (décoratif, doublon des cartes) ══ */}
        <div className="ticker theme-light" aria-hidden="true">
          <div className="ticker-track">
            {Array.from({ length: 6 }, (_, k) =>
              OFFERS.map((o) => <span key={`${k}-${o.slug}`} className="ticker-item">{o.title}</span>),
            )}
          </div>
        </div>

        {/* ══ Offres ══ */}
        <section id="offres" className="theme-light py-20 md:py-32">
          <div className="wrap">
            <SectionHead
              label="Nos offres"
              title={["Trois offres,", "pas plus."]}
              intro="Pour la création d'un site, design, rédaction, hébergement et mise en ligne sont inclus. Vous choisissez, on s'occupe du reste."
            />

            <div className="offer-grid">
              {OFFERS.map((o, i) => {
                const OfferIcon = OFFER_ICONS[o.slug] ?? IconMonitor;
                return (
                <article key={o.slug} className="offer-card" data-reveal style={d(i * 100)}>
                  <div>
                    <span className="icon-badge icon-badge-lg mb-6"><OfferIcon /></span>
                    <h3 className="display-s">{o.title}</h3>
                  </div>
                  <p className="muted text-sm mt-2">{o.forWho}</p>
                  <p className="mt-6 leading-relaxed">{o.summary}</p>
                  <ul className="mt-7 pt-7 border-t hairline grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    {o.included.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[0.95rem] leading-snug">
                        <Check className="check accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-9">
                    <p className="text-sm flex flex-col gap-1">
                      {o.price && <span><span className="muted">Prix : </span>{o.price}</span>}
                      <span><span className="muted">Délai : </span>{o.delay}</span>
                    </p>
                    <Link href={o.href} className="btn btn-line btn-sm mt-5" aria-label={`Voir le détail : ${o.title}`}>
                      <Roll>Voir le détail</Roll>
                      <Arrow />
                    </Link>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══ Méthode ══ */}
        <section id="methode" className="theme-white py-20 md:py-32">
          <div className="wrap">
            <SectionHead
              label="Méthode"
              title={["Comment", "ça se passe"]}
              intro="Pas de jargon ni de mauvaise surprise : quatre étapes, et vous savez toujours où en est votre projet."
            />
            <Steps steps={STEPS} />
          </div>
        </section>

        {/* ══ FAQ ══ */}
        <section id="faq" className="theme-light py-20 md:py-32">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
            <div>
              <p className="eyebrow mb-5">Questions fréquentes</p>
              <h2 className="display-l" data-reveal="lines">
                <Lines lines={["Avant de", <span key="b" className="accent">vous lancer</span>]} />
              </h2>
              <p className="muted mt-7 max-w-sm leading-relaxed" data-reveal style={d(150)}>
                Une autre question&nbsp;? Écrivez-nous à{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="ulink text-[var(--fg)] [overflow-wrap:anywhere]">{CONTACT_EMAIL}</a>.
              </p>
            </div>
            <div className="border-t hairline" data-reveal style={d(120)}>
              {FAQ.map((f) => (
                <details key={f.q} className="faq-item" name="faq">
                  <summary>
                    {f.q}
                    <span className="faq-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </summary>
                  <p className="muted pb-8 pr-12 max-w-2xl leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ══ Zone d'intervention : Cholet et les communes voisines (lib/company.ts) ══ */}
        {COMPANY.city && (
          <section id="zone" className="theme-white py-20 md:py-32">
            <div className="wrap">
              <SectionHead
                label={where}
                title={["Votre agence web", `à ${COMPANY.city}.`]}
                intro={`Créateur de sites internet et développeur web, ${COMPANY.name} accompagne les artisans, commerçants, indépendants et PME du Choletais et des communes voisines. On se rencontre en personne, et vous gardez le même interlocuteur jusqu'à la mise en ligne.`}
              />
              {COMPANY.towns.length > 0 && (
                <div className="border-t hairline pt-8 md:pt-10" data-reveal>
                  <h3 className="label mb-5">Zone d&apos;intervention</h3>
                  <ul className="towns">
                    {COMPANY.towns.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ══ Contact ══ */}
        <section id="contact" className="theme-dark py-20 md:py-32">
          <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
            <div>
              <p className="eyebrow mb-5">Contact</p>
              <h2 className="display-l" data-reveal="lines">
                <Lines lines={["Parlons de", <span key="b" className="accent">votre projet.</span>]} />
              </h2>
              <p className="lead muted mt-7 max-w-md" data-reveal style={d(150)}>
                Quelques lignes suffisent : ce que fait votre entreprise et ce que vous attendez du site.
                On vous répond sous 24h ouvrées, avec des questions ou un devis.
              </p>
              <ul className="mt-10 flex flex-col gap-4" data-reveal style={d(250)}>
                <li className="flex gap-3"><Check className="check accent" />Devis gratuit et sans engagement</li>
                <li className="flex gap-3">
                  <Check className="check accent" />
                  Rencontre en personne {where ? `à ${where}` : "si vous êtes dans la région"}
                </li>
                {COMPANY.phone && (
                  <li className="flex gap-3">
                    <Check className="check accent" />
                    <span>
                      Par téléphone : <a href={phoneHref(COMPANY.phone)} className="ulink">{COMPANY.phone}</a>
                    </span>
                  </li>
                )}
                <li className="flex gap-3">
                  <Check className="check accent" />
                  <span>
                    Ou par email : <a href={`mailto:${CONTACT_EMAIL}`} className="ulink [overflow-wrap:anywhere]">{CONTACT_EMAIL}</a>
                  </span>
                </li>
              </ul>
            </div>

            <div className="theme-white rounded-[1.75rem] p-6 sm:p-10" data-reveal style={d(150)}>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter cta={false} />
    </>
  );
}

/* En-tête de section : petit libellé, titre, et une phrase d'explication à droite */
function SectionHead({ label, title, intro }: { label: string; title: string[]; intro: string }) {
  return (
    <div className="mb-12 md:mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
      <div>
        <p className="eyebrow mb-5">{label}</p>
        <h2 className="display-l" data-reveal="lines">
          {/* Dernière ligne en bleu, comme sur les visuels de la marque */}
          <Lines lines={title.map((t, i) => (i === title.length - 1 ? <span key={t} className="accent">{t}</span> : t))} />
        </h2>
      </div>
      <p className="lead muted max-w-md" data-reveal style={d(150)}>{intro}</p>
    </div>
  );
}
