import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesSummary } from "@/lib/articles";
import { CLUSTER_META, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Compressor Cycling & Electricity Cost Guides | ${SITE_DOMAIN}`,
  description:
    "Learn how to measure true dehumidifier kWh consumption when the compressor cycles, size units for basements and beach houses, and lower monthly utility bills.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesHubPage() {
  const articles = getArticlesSummary(100, "informational");
  const clusters = Object.entries(CLUSTER_META).filter(([, m]) => m.type === "informational");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
        Compressor Cycling &amp; Electricity Cost Guides
      </h1>
      <p className="mt-3 max-w-3xl text-base text-slate-600">
        Lightweight, text-first technical guides on measuring real compressor duty cycles, calibrating hygrometers, sizing pints per room, and cutting kilowatt-hour waste.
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

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-teal-300 hover:shadow-md"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0c4a6e]">
              {CLUSTER_META[art.cluster]?.name || art.cluster} · {art.readTime}
            </span>
            <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">{art.title}</h2>
            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">{art.directAnswer}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
