import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Motion from "@/app/components/Motion";
import { SITE_URL } from "@/lib/constants";
import { COMPANY } from "@/lib/company";
import { HOME_DESCRIPTION, HOME_TITLE, OPEN_GRAPH } from "@/lib/seo";
import "./globals.css";

/* La typo de la marque AK Agency (logo, affiches) : Montserrat, toutes graisses */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  /* Chaque page donne son titre (cf. lib/seo.ts), complété par « | AK Agency » */
  title: { default: HOME_TITLE, template: `%s | ${COMPANY.name}` },
  description: HOME_DESCRIPTION,
  openGraph: OPEN_GRAPH,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

/* Exécuté pendant l'analyse du HTML, avant le premier affichage
   (cf. node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md) :
   la classe "js" permet aux animations d'apparition de masquer le contenu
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
        <Motion />
        {children}
      </body>
    </html>
  );
}
