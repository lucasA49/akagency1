import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import VisitTracker from "@/app/components/VisitTracker";
import CookieConsent from "@/app/components/CookieConsent";
import Motion from "@/app/components/Motion";
import { SITE_URL } from "@/lib/constants";
import { AGENCY_LABEL, COMPANY } from "@/lib/company";
import "./globals.css";

/* La typo de la marque AK Agency (logo, affiches) : Montserrat, toutes graisses */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `AK Agency — Création de sites internet${COMPANY.city ? ` à ${COMPANY.city}` : ""}`,
  description: `${AGENCY_LABEL} : site vitrine, boutique en ligne et référencement Google. Devis gratuit sous 24h.`,
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

/* Exécuté pendant l'analyse du HTML, avant le premier affichage
   (cf. node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md) :
  elief  la classe "js" permet aux animations d'apparition de masquer le contenu
   seulement si le script qui le révèle va tourner. */
const BEFORE_PAINT = `document.documentElement.classList.add("js")`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT }} />
      </head>
      <body className="min-h-screen">
        <VisitTracker />
        <Motion />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
