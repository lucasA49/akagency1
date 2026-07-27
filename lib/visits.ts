import "server-only";
import db from "@/lib/db";

// Data retention: anonymous visit rows older than this are purged automatically.
const RETENTION_DAYS = 395;

const COUNTRY_NAMES: Record<string, string> = {
  FR: "France", BE: "Belgique", CH: "Suisse", CA: "Canada", US: "États-Unis",
  GB: "Royaume-Uni", DE: "Allemagne", ES: "Espagne", IT: "Italie", NL: "Pays-Bas",
  PT: "Portugal", MA: "Maroc", DZ: "Algérie", TN: "Tunisie", LU: "Luxembourg",
  XX: "Inconnu",
};

export function countryName(code: string): string {
  return COUNTRY_NAMES[code] || code;
}

export function recordVisit(pathname: string, country: string | null, visitorToken: string | null): void {
  db.prepare("INSERT INTO visits (path, country, visitor_token) VALUES (?, ?, ?)").run(
    pathname,
    country || "XX",
    visitorToken || null
  );
  // Cheap opportunistic cleanup — no need for a separate cron for a low-traffic site.
  if (Math.random() < 0.02) {
    db.prepare(`DELETE FROM visits WHERE created_at < datetime('now', ?)`).run(
      `-${RETENTION_DAYS} days`
    );
  }
}

export type Period = "day" | "week" | "month";

export type VisitStats = {
  totalLast30Days: number;
  totalLast7Days: number;
  uniqueLast30Days: number;
  byCountry: { country: string; count: number }[];
  buckets: { label: string; pageviews: number; visitors: number }[];
};

// SQLite strftime bucket format per period.
const BUCKET_FORMAT: Record<Period, string> = {
  day: "%Y-%m-%d",
  week: "%Y-W%W",
  month: "%Y-%m",
};

const PERIOD_LOOKBACK: Record<Period, string> = {
  day: "-14 days",
  week: "-12 weeks",
  month: "-12 months",
};

export function getVisitStats(period: Period = "day"): VisitStats {
  const totalLast30Days = (
    db
      .prepare(`SELECT COUNT(*) as c FROM visits WHERE created_at >= datetime('now', '-30 days')`)
      .get() as { c: number }
  ).c;

  const totalLast7Days = (
    db
      .prepare(`SELECT COUNT(*) as c FROM visits WHERE created_at >= datetime('now', '-7 days')`)
      .get() as { c: number }
  ).c;

  const uniqueLast30Days = (
    db
      .prepare(
        `SELECT COUNT(DISTINCT visitor_token) as c FROM visits
         WHERE created_at >= datetime('now', '-30 days') AND visitor_token IS NOT NULL`
      )
      .get() as { c: number }
  ).c;

  const byCountry = db
    .prepare(
      `SELECT country, COUNT(*) as count FROM visits
       WHERE created_at >= datetime('now', '-30 days')
       GROUP BY country ORDER BY count DESC LIMIT 8`
    )
    .all() as { country: string; count: number }[];

  const format = BUCKET_FORMAT[period];
  const lookback = PERIOD_LOOKBACK[period];

  const buckets = db
    .prepare(
      `SELECT strftime('${format}', created_at) as label,
              COUNT(*) as pageviews,
              COUNT(DISTINCT visitor_token) as visitors
       FROM visits
       WHERE created_at >= datetime('now', ?)
       GROUP BY label ORDER BY label ASC`
    )
    .all(lookback) as { label: string; pageviews: number; visitors: number }[];

  return { totalLast30Days, totalLast7Days, uniqueLast30Days, byCountry, buckets };
}
