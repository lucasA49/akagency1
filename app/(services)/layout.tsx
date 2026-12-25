import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";

/* Pages des offres : /offres et une page par prestation (le groupe « (services) »
   n'apparaît pas dans l'adresse). */
export default function OffresLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter cta={false} />
    </>
  );
}
