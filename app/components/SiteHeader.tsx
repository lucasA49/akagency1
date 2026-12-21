import SiteHeaderClient from "@/app/components/SiteHeaderClient";
import { PROJECTS } from "@/lib/projects";
import { COMPANY, phoneHref } from "@/lib/company";

/* Le lien « Réalisations » n'apparaît que s'il y a des projets à montrer :
   un menu qui mène à une section vide fait amateur. */
export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const nav = [
    { label: "Offres", href: "/notre-expertise" },
    ...(PROJECTS.length > 0 ? [{ label: "Réalisations", href: "/#realisations" }] : []),
    { label: "Méthode", href: "/#methode" },
    { label: "Questions", href: "/#faq" },
  ];
  const phone = COMPANY.phone ? { label: COMPANY.phone, href: phoneHref(COMPANY.phone) } : undefined;

  return <SiteHeaderClient overlay={overlay} nav={nav} phone={phone} />;
}
