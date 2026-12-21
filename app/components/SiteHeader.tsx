import SiteHeaderClient from "@/app/components/SiteHeaderClient";
import { hasPublishedPosts } from "@/lib/posts";
import { PROJECTS } from "@/lib/projects";
import { COMPANY, phoneHref } from "@/lib/company";

/* Les liens « Réalisations » et « Blog » n'apparaissent que s'il y a
   quelque chose à montrer : un menu qui mène à une page vide fait amateur. */
export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const nav = [
    { label: "Offres", href: "/notre-expertise" },
    ...(PROJECTS.length > 0 ? [{ label: "Réalisations", href: "/#realisations" }] : []),
    { label: "Méthode", href: "/#methode" },
    { label: "Questions", href: "/#faq" },
    ...(hasPublishedPosts() ? [{ label: "Blog", href: "/blog" }] : []),
  ];
  const phone = COMPANY.phone ? { label: COMPANY.phone, href: phoneHref(COMPANY.phone) } : undefined;

  return <SiteHeaderClient overlay={overlay} nav={nav} phone={phone} />;
}
