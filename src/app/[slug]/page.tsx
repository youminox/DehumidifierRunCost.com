import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import ProductAmazonButton from "@/components/ProductAmazonButton";
import { pickCatalogItem } from "@/lib/amazon";
import { getAllArticleSlugs, getArticleBySlug } from "@/lib/articles";
import { CLUSTER_META, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const url = `${SITE_URL}/${article.slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.metaDescription,
      ...(article.type === "transactional" && article.featuredImage
        ? {
            images: [
              {
                url: `${SITE_URL}${article.featuredImage}`,
                width: article.imageWidth || 768,
                height: article.imageHeight || 512,
                alt: article.imageAlt || article.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const clusterInfo = CLUSTER_META[article.cluster];
  const amazonFallback = pickCatalogItem(article.amazonProductFocus, article.cluster);
  const targetPillar =
    article.targetTransactionalSlug && article.targetTransactionalSlug !== article.slug
      ? getArticleBySlug(article.targetTransactionalSlug)
      : null;

  const relatedArticles = (article.relatedSlugs || [])
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const pageUrl = `${SITE_URL}/${article.slug}/`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: article.type === "transactional" ? "Reviews" : "Guides",
        item: `${SITE_URL}/${article.type === "transactional" ? "reviews" : "guides"}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: pageUrl },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: pageUrl,
    dateModified: article.updatedAt,
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: SITE_URL,
    },
    ...(article.type === "transactional" && article.featuredImage
      ? { image: `${SITE_URL}${article.featuredImage}` }
      : {}),
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  const itemListSchema =
    article.type === "transactional" && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            [breadcrumbSchema, articleSchema, faqSchema, itemListSchema].filter(Boolean)
          ),
        }}
      />

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0c4a6e]">Home</Link>
          <span>/</span>
          <Link
            href={article.type === "transactional" ? "/reviews/" : "/guides/"}
            className="hover:text-[#0c4a6e]"
          >
            {article.type === "transactional" ? "Gear Reviews" : "Cycling Guides"}
          </Link>
          <span>/</span>
          <span className="text-slate-700 font-medium">{clusterInfo?.name || article.cluster}</span>
        </nav>

        <header className="border-b border-slate-200 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0d9488]">
            <span>{article.type === "transactional" ? "Buyer's Guide & Comparison" : "Technical Run-Cost Guide"}</span>
            <span>·</span>
            <span>{article.readTime}</span>
            <span>·</span>
            <span>Updated {article.updatedAt}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{article.metaDescription}</p>
        </header>

        {/* Direct Answer Box (Featured Snippet / AI Overview) */}
        <section className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0c4a6e]">Quick Answer</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-800">{article.directAnswer}</p>
        </section>

        {/* Transactional ONLY: Realistic WebP Image (< 100 KB) + Above-the-Fold Comparison Table */}
        {article.type === "transactional" && article.featuredImage && (
          <figure className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <img
              src={article.featuredImage}
              alt={article.imageAlt || article.title}
              width={article.imageWidth || 768}
              height={article.imageHeight || 512}
              className="h-auto w-full object-cover"
            />
          </figure>
        )}

        {article.type === "transactional" && article.comparisonTable && (
          <section className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="border-b border-slate-200 bg-slate-50 px-5 py-3">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Quick Comparison: Power Draw, Capacity &amp; Monthly Run Cost
              </h2>
            </div>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60 text-xs uppercase text-slate-600">
                  {article.comparisonTable.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {article.comparisonTable.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-slate-900" : "text-slate-700"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Contextual Amazon Box on ALL pages */}
        <AmazonAffiliateBox
          product={amazonFallback}
          articleSlug={article.slug}
          articleTitle={article.title}
          category={article.cluster}
        />

        {/* Transactional Product Breakdown Cards */}
        {article.type === "transactional" && article.products && article.products.length > 0 && (
          <section className="mt-8 space-y-6">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              In-Depth Product Analysis &amp; Real Operating Costs
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={prod.name + idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-900">
                    #{idx + 1} · {prod.badge}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {prod.wattage} · {prod.capacity} · Est. {prod.estMonthlyCost}/mo
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-slate-900">{prod.name}</h3>
                <p className="mt-1 text-xs font-semibold text-[#0c4a6e]">Best for: {prod.bestFor}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{prod.summary}</p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-emerald-50/60 p-4">
                    <p className="text-xs font-bold uppercase text-emerald-900">Pros</p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-700">
                      {prod.pros.map((pro) => (
                        <li key={pro}>+ {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-amber-50/60 p-4">
                    <p className="text-xs font-bold uppercase text-amber-900">Cons</p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-700">
                      {prod.cons.map((con) => (
                        <li key={con}>− {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5">
                  <ProductAmazonButton
                    queryUS={prod.amazonQueryUS}
                    queryES={prod.amazonQueryES}
                    productName={prod.name}
                    articleSlug={article.slug}
                  />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Editorial Body Sections */}
        <div className="prose prose-slate mt-8 max-w-none">
          {article.sections.map((sec, idx) => (
            <section key={sec.heading + idx} className="mt-8">
              {sec.level === 3 ? (
                <h3 className="font-display text-xl font-bold text-slate-900">{sec.heading}</h3>
              ) : (
                <h2 className="font-display text-2xl font-bold text-slate-900">{sec.heading}</h2>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="mt-3 leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-slate-700">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.table && (
                <div className="my-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                  <table>
                    <thead>
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((r, rIdx) => (
                        <tr key={rIdx}>
                          {r.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {article.buyingGuide && (
            <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                {article.buyingGuide.heading}
              </h2>
              {article.buyingGuide.paragraphs.map((p, idx) => (
                <p key={idx} className="mt-3 leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </section>
          )}
        </div>

        {/* Internal Linking Silo Block */}
        {(targetPillar || relatedArticles.length > 0) && (
          <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Related Cost Guides &amp; Top Picks
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {targetPillar && (
                <Link
                  href={`/${targetPillar.slug}/`}
                  className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 transition hover:bg-teal-50"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
                    Recommended Buyer&apos;s Guide
                  </span>
                  <p className="mt-1 text-sm font-bold text-slate-900">{targetPillar.title}</p>
                </Link>
              )}
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {rel.type === "transactional" ? "Review" : "Guide"}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{rel.title}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {article.faqs && article.faqs.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <summary className="cursor-pointer font-semibold text-slate-900">
                    {faq.question}
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
