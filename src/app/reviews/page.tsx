import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesSummary } from "@/lib/articles";
import { CLUSTER_META, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Dehumidifier, Watt Meter & Hygrometer Reviews | ${SITE_DOMAIN}`,
  description:
    "Compare dehumidifiers, plug-in watt meters, digital hygrometers, and condensate drain pumps by real compressor power draw and monthly operating cost.",
  alternates: { canonical: `${SITE_URL}/reviews/` },
};

export default function ReviewsHubPage() {
  const articles = getArticlesSummary(60, "transactional");
  const clusters = Object.entries(CLUSTER_META).filter(([, m]) => m.type === "transactional");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
        Gear Reviews &amp; Side-by-Side Comparisons
      </h1>
      <p className="mt-3 max-w-3xl text-base text-slate-600">
        Every review and matchup breaks down nameplate wattage, compressor duty cycling, and estimated monthly electricity costs across basements, laundry rooms, and beach houses.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {clusters.map(([slug, meta]) => (
          <span
            key={slug}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
          >
            {meta.name}
          </span>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
          >
            {art.featuredImage && (
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={art.featuredImage}
                  alt={art.imageAlt || art.title}
                  width={art.imageWidth || 768}
                  height={art.imageHeight || 512}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
            )}
            <div className="p-5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d9488]">
                {CLUSTER_META[art.cluster]?.name || art.cluster}
              </span>
              <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900 group-hover:text-[#0c4a6e]">
                {art.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-xs text-slate-600">{art.metaDescription}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
