import Link from "next/link";
import Image from "next/image";
import ContactForm from "@/app/components/ContactForm";
import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import HeroScene from "@/app/components/HeroScene";
import Steps from "@/app/components/Steps";
import {
  Arrow, ArrowUpRight, Check, Lines, Roll, d,
  IconBag, IconCalendar, IconChart, IconFile, IconKey, IconMonitor, IconUser,
} from "@/app/components/ui";
import { OFFERS } from "@/lib/offers";
import { PROJECTS } from "@/lib/projects";
import { AGENCY_LABEL, COMPANY, phoneHref } from "@/lib/company";
import { SITE_URL } from "@/lib/constants";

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
  "site-vitrine": IconMonitor,
  "site-ecommerce": IconBag,
  seo: IconChart,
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

/* Fiche d'entreprise lisible par Google (n'affiche rien sur la page) */
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: COMPANY.name,
  url: SITE_URL,
  email: COMPANY.email,
  image: `${SITE_URL}/opengraph-image`,
  description: "Création de sites vitrines, boutiques en ligne et référencement Google.",
  ...(COMPANY.phone && { telephone: COMPANY.phone }),
  ...(COMPANY.city && {
    address: { "@type": "PostalAddress", addressLocality: COMPANY.city, addressCountry: "FR" },
    areaServed: COMPANY.area || COMPANY.city,
  }),
  makesOffer: OFFERS.map((o) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: o.title, description: o.summary },
  })),
};

export default function Home() {
  const where = COMPANY.area || COMPANY.city;

  return (
    <>
      <SiteHeader overlay />

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
        />
        {/* ══ Hero ══ */}
        <section className="hero theme-white">
          <HeroScene />
          <div className="wrap relative z-[1] pt-5 pb-10 md:pb-14 lg:pt-[calc(var(--header-h)+1.5rem)] lg:pb-10">
            <div className="hero-text">
            <p className="hero-fade eyebrow mb-6 md:mb-8" style={d(0)}>
              <span>
                {AGENCY_LABEL}
                <span className="hidden sm:inline lg:hidden xl:inline">&nbsp;· Devis gratuit sous 24h</span>
              </span>
            </p>
            <h1 className="display-xl">
              <span className="hero-line"><span style={d(60)}>Des sites</span></span>
              <span className="hero-line"><span style={d(150)}>qui font venir</span></span>
              <span className="hero-line"><span className="accent" style={d(240)}>des clients.</span></span>
            </h1>

            <div className="mt-8 md:mt-10 flex flex-col gap-7">
              <p className="hero-fade lead muted max-w-md" style={d(420)}>
                Sites vitrines, boutiques en ligne et référencement Google pour les entreprises
                {where ? ` de ${where}` : " de la région"}. Un seul interlocuteur, un devis clair.
              </p>
              <div className="hero-fade grid gap-3 sm:flex sm:flex-wrap" style={d(520)}>
                <Link href="#contact" className="btn btn-accent">
                  <Roll>Demander un devis</Roll>
                  <Arrow />
                </Link>
                <Link href="#offres" className="btn btn-line">
                  <Roll>Voir les offres</Roll>
                </Link>
              </div>
            </div>
            </div>
          </div>
        </section>

        {/* ══ Engagements ══ */}
        <section className="theme-light border-b hairline" aria-label="Nos engagements">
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

        {PROJECTS.length > 0 && <Projects />}
        {COMPANY.founder.name && <About />}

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

/* ══ Réalisations : visible dès qu'un projet est ajouté dans lib/projects.ts ══ */
function Projects() {
  const where = COMPANY.area || COMPANY.city;
  return (
    <section id="realisations" className="theme-light pb-20 md:pb-32">
      <div className="wrap">
        <div className="pt-16 md:pt-20 border-t hairline">
          <SectionHead
            label="Réalisations"
            title={["Ils nous ont", "fait confiance"]}
            intro={`Quelques sites créés pour des entreprises ${where ? `de ${where}` : "de la région"}.`}
          />
        </div>
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <article key={p.name} className="project" data-reveal style={d((i % 2) * 120)}>
              <div className="project-shot">
                <div className="project-bar" aria-hidden="true">
                  <span className="m-dots"><i /><i /><i /></span>
                </div>
                <div className="project-img">
                  <Image src={p.image} alt={`Site internet de ${p.name}`} fill sizes="(min-width: 768px) 45vw, 100vw" />
                </div>
              </div>
              <div className="mt-6 flex items-start justify-between gap-6">
                <div>
                  <h3 className="display-s">{p.name}</h3>
                  <p className="muted text-sm mt-2">
                    {p.sector}{p.city ? ` · ${p.city}` : ""} · {p.offer}
                  </p>
                </div>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="row-arrow grid place-items-center w-12 h-12 shrink-0 rounded-full border hairline"
                    aria-label={`Voir le site de ${p.name} (nouvel onglet)`}
                  >
                    <ArrowUpRight />
                  </a>
                )}
              </div>
              <p className="muted mt-4 max-w-lg leading-relaxed">{p.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══ Qui sommes-nous : visible dès que COMPANY.founder.name est rempli ══ */
function About() {
  const { founder } = COMPANY;
  const where = COMPANY.area || COMPANY.city;
  return (
    <section id="agence" className="theme-white py-20 md:py-32">
      <div className={`wrap grid gap-12 lg:gap-24 lg:items-center ${founder.photo ? "lg:grid-cols-[0.8fr_1.2fr]" : ""}`}>
        {founder.photo && (
          <div className="about-photo" data-reveal>
            <Image src={founder.photo} alt={founder.name} fill sizes="(min-width: 1024px) 35vw, 100vw" />
          </div>
        )}
        <div>
          <p className="eyebrow mb-5">Qui sommes-nous</p>
          <h2 className="display-l" data-reveal="lines">
            <Lines lines={["Un interlocuteur,", "du devis à la", <span key="c" className="accent">mise en ligne.</span>]} />
          </h2>
          <p className="lead mt-8 max-w-2xl" data-reveal style={d(150)}>{founder.bio}</p>
          <div className="mt-10 pt-6 border-t hairline max-w-2xl flex flex-wrap items-end justify-between gap-6" data-reveal style={d(250)}>
            <div>
              <p className="display-s">{founder.name}</p>
              {founder.role && <p className="muted mt-2">{founder.role}</p>}
            </div>
            {where && <p className="label">{where}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
