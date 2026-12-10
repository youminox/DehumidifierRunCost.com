import type { Metadata } from "next";
import Link from "next/link";
import SplitHeading from "@/components/SplitHeading";
import DehumidifierCalculator from "@/components/DehumidifierCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { CountersStrip, DutyCycleSlider, RoomScenariosCarousel } from "@/components/home/VisualSections";
import { CATALOG } from "@/lib/amazon";
import { getArticlesSummary } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Monthly Dehumidifier Electricity Cost Calculator & Cycling Guides`,
  description:
    "Calculate monthly dehumidifier kWh and electricity bills based on wattage, effective compressor hours, and utility rate. Compare models for basements, laundry rooms, and beach houses.",
  alternates: { canonical: `${SITE_URL}/` },
};

export default function HomePage() {
  const transactionalShowcase = getArticlesSummary(6, "transactional");
  const informationalShowcase = getArticlesSummary(6, "informational");

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-sky-50/80 via-white to-[#f6f8fa] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-900">
              Real-World Compressor Cycling Math · Updated 2026
            </span>
            <SplitHeading
              as="h1"
              text="Know What Your Dehumidifier Actually Costs Per Month"
              className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
            />
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Estimate monthly kWh and utility bills from your unit&apos;s wattage, effective compressor run hours, and electricity rate. Compare two models side by side for a basement, laundry room, or coastal beach house.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#calculator"
                className="rounded-xl bg-[#0c4a6e] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#082f49]"
              >
                Open Cost Calculator
              </a>
              <Link
                href="/reviews/"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Browse Gear Reviews
              </Link>
              <Link
                href="/guides/"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Cycling Measurement Guides
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <DehumidifierCalculator />
          </div>
        </div>
      </section>

      <CountersStrip />
      <DutyCycleSlider />
      <RoomScenariosCarousel />

      {transactionalShowcase.length > 0 && (
        <section data-reveal className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
                Tested Gear &amp; Side-by-Side Reviews
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Featured Dehumidifier, Meter &amp; Pump Comparisons
              </h2>
            </div>
            <Link href="/reviews/" className="text-sm font-semibold text-[#0c4a6e] hover:underline">
              View all reviews →
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {transactionalShowcase.map((art) => (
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
                    {art.cluster.replace(/-/g, " ")}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-slate-900 group-hover:text-[#0c4a6e]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {art.metaDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section data-reveal className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <AmazonAffiliateBox
          product={CATALOG.KILL_A_WATT_P4400}
          articleSlug="home"
          articleTitle="DehumidifierRunCost.com Home"
          category="watt-meter"
        />
      </section>

      {informationalShowcase.length > 0 && (
        <section data-reveal className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0c4a6e]">
                Compressor Cycling &amp; kWh Guides
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                How to Measure True Consumption &amp; Cut Your Bill
              </h2>
            </div>
            <Link href="/guides/" className="text-sm font-semibold text-[#0c4a6e] hover:underline">
              View all guides →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {informationalShowcase.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-teal-300 hover:shadow-md"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  {art.readTime} · {art.cluster.replace(/-/g, " ")}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-slate-900">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {art.directAnswer}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
