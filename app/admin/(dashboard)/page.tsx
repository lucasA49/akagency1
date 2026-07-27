import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { getVisitStats, countryName, type Period } from "@/lib/visits";
import DeletePostButton from "@/app/admin/components/DeletePostButton";

const PERIOD_LABELS: Record<Period, string> = {
  day: "Jour",
  week: "Semaine",
  month: "Mois",
};

function formatBucketLabel(period: Period, label: string): string {
  if (period === "day") return label.slice(8, 10); // DD
  if (period === "month") {
    const [, m] = label.split("-");
    return ["", "Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"][
      Number(m)
    ];
  }
  const week = label.split("-W")[1];
  return `S${week}`;
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string }>;
}) {
  const { period: periodParam } = await searchParams;
  const period: Period = periodParam === "week" || periodParam === "month" ? periodParam : "day";

  const posts = getAllPosts();
  const published = posts.filter((p) => p.published).length;
  const drafts = posts.length - published;
  const stats = getVisitStats(period);

  const maxPageviews = Math.max(1, ...stats.buckets.map((b) => b.pageviews));
  const maxCountry = Math.max(1, ...stats.byCountry.map((c) => c.count));

  return (
    <div>
      <h1 className="text-2xl font-black text-slate-100 mb-6">Tableau de bord</h1>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
        <div className="card-service p-5">
          <div className="text-3xl font-black gradient-text">{published}</div>
          <div className="text-xs text-slate-500 mt-1">Article{published > 1 ? "s" : ""} en ligne</div>
        </div>
        <div className="card-service p-5">
          <div className="text-3xl font-black" style={{ color: "#fbbf24" }}>{drafts}</div>
          <div className="text-xs text-slate-500 mt-1">Brouillon{drafts > 1 ? "s" : ""}</div>
        </div>
        <div className="card-service p-5">
          <div className="text-3xl font-black text-slate-100">{stats.totalLast7Days}</div>
          <div className="text-xs text-slate-500 mt-1">Vues (7 jours)</div>
        </div>
        <div className="card-service p-5">
          <div className="text-3xl font-black text-slate-100">{stats.totalLast30Days}</div>
          <div className="text-xs text-slate-500 mt-1">Vues (30 jours)</div>
        </div>
        <div className="card-service p-5">
          <div className="text-3xl font-black" style={{ color: "#60a5fa" }}>{stats.uniqueLast30Days}</div>
          <div className="text-xs text-slate-500 mt-1">Visiteurs uniques (30j)</div>
        </div>
      </div>

      {/* ── Visites & localisation ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <div className="card-service p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-200">Visites</h2>
            <div className="flex gap-1 glass rounded-lg p-0.5">
              {(Object.keys(PERIOD_LABELS) as Period[]).map((p) => (
                <Link
                  key={p}
                  href={`/admin?period=${p}`}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-md transition-colors duration-200 cursor-pointer ${
                    p === period ? "bg-gradient-to-r from-blue-500 to-violet-500 text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {PERIOD_LABELS[p]}
                </Link>
              ))}
            </div>
          </div>
          {stats.buckets.length === 0 ? (
            <p className="text-sm text-slate-600">Pas encore de visite enregistrée.</p>
          ) : (
            <div className="flex items-end gap-1.5 h-28">
              {stats.buckets.map((b) => (
                <div key={b.label} className="flex-1 flex flex-col items-center justify-end gap-1.5 group">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-blue-500 to-violet-500 opacity-80 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ height: `${Math.max(4, (b.pageviews / maxPageviews) * 100)}%` }}
                    title={`${b.label} : ${b.pageviews} vue${b.pageviews > 1 ? "s" : ""}, ${b.visitors} visiteur${b.visitors > 1 ? "s" : ""} unique${b.visitors > 1 ? "s" : ""}`}
                  />
                  <span className="text-[9px] text-slate-600">{formatBucketLabel(period, b.label)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card-service p-6">
          <h2 className="text-sm font-bold text-slate-200 mb-4">Localisation des visiteurs (30 jours)</h2>
          {stats.byCountry.length === 0 ? (
            <p className="text-sm text-slate-600">Pas encore de donnée de localisation.</p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {stats.byCountry.map((c) => (
                <div key={c.country} className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 w-24 shrink-0 truncate">{countryName(c.country)}</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "var(--glass-bg)" }}>
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                      style={{ width: `${(c.count / maxCountry) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 w-8 text-right shrink-0">{c.count}</span>
                </div>
              ))}
            </div>
          )}
          <p className="text-[11px] text-slate-600 mt-4 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
            Vues de page : aucune IP ni cookie. Visiteurs uniques : uniquement les visiteurs ayant accepté le bandeau de cookies (identifiant anonyme, sans lien avec leur identité).
          </p>
        </div>
      </div>

      {/* ── Liste des articles ── */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-100">Articles</h2>
        <Link
          href="/admin/posts/new"
          className="text-sm font-semibold bg-gradient-to-r from-blue-500 to-violet-500 text-white px-4 py-2 rounded-xl hover:opacity-85 transition-opacity duration-200 cursor-pointer"
        >
          + Nouvel article
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="card-service p-10 text-center">
          <p className="text-slate-400 mb-4">Aucun article pour le moment.</p>
          <Link
            href="/admin/posts/new"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-violet-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:opacity-85 transition-opacity duration-200 cursor-pointer"
          >
            Écrire mon premier article
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="card-service p-5 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={
                      post.published
                        ? { color: "#34d399", background: "rgba(52,211,153,0.12)" }
                        : { color: "#fbbf24", background: "rgba(251,191,36,0.12)" }
                    }
                  >
                    {post.published ? "Publié" : "Brouillon"}
                  </span>
                  <span className="text-xs text-slate-600">
                    {new Date(post.created_at).toLocaleDateString("fr-FR")}
                  </span>
                </div>
                <h2 className="font-bold text-slate-100 truncate">{post.title}</h2>
                <p className="text-slate-500 text-sm truncate">{post.excerpt || "Pas d'extrait"}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/admin/posts/${post.id}`}
                  className="glass text-sm text-slate-300 hover:text-slate-100 px-3 py-2 rounded-xl transition-colors duration-200 cursor-pointer"
                >
                  Modifier
                </Link>
                <DeletePostButton id={post.id} title={post.title} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
