function normalizeSiteUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return "http://localhost:3000";
  // Tolerate NEXT_PUBLIC_SITE_URL set without a scheme (e.g. "example.com").
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return withScheme.replace(/\/$/, "");
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "lucasaksu@gmail.com";
