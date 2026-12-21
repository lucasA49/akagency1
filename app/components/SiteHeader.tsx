import SiteHeaderClient from "@/app/components/SiteHeaderClient";
import { COMPANY, phoneHref } from "@/lib/company";

const NAV = [
  { label: "Offres", href: "/notre-expertise" },
  { label: "Méthode", href: "/#methode" },
  { label: "Questions", href: "/#faq" },
];

export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const phone = COMPANY.phone ? { label: COMPANY.phone, href: phoneHref(COMPANY.phone) } : undefined;

  return <SiteHeaderClient overlay={overlay} nav={NAV} phone={phone} />;
}
