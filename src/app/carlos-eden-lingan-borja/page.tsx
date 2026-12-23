import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Official Site Owner",
  description:
    "Official ownership and editorial transparency page for DehumidifierRunCost.com, founded and directed by Carlos Eden Lingan Borja (Charlie Lingan). Business trajectory, E-E-A-T standards, and direct contact.",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of DehumidifierRunCost.com",
    description:
      "Verified publisher identity, niche purpose, entrepreneurial credentials, and direct official contact for DehumidifierRunCost.com.",
    url: CANONICAL_URL,
    type: "profile",
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: CANONICAL_URL,
    name: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of DehumidifierRunCost.com",
    description:
      "Official ownership profile of Carlos Eden Lingan Borja (Charlie Lingan), legal owner and editorial director of DehumidifierRunCost.com.",
    inLanguage: "en",
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Founder, Legal Owner & Editorial Director",
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Layout Variant 1: Classic Top-to-Bottom Authority Editorial */}
      <section className="border-b border-slate-800 bg-gradient-to-br from-[#082f49] via-[#0c4a6e] to-slate-900 text-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-sky-200/80">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">Official Site Owner</span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/35 bg-teal-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-200">
            Verified Ownership · E-E-A-T Transparency
          </span>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            CARLOS EDEN LINGAN BORJA
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-sky-100/90 sm:text-lg">
            <strong>{SITE_DOMAIN}</strong> is owned and directed by{" "}
            <strong className="text-white">
              CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
            </strong>
            , founder, legal owner, and editorial director responsible for the calculators, testing
            methodologies, and energy-efficiency analyses published across this site.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 text-xs font-medium text-sky-100">
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5">
              Legal Owner: {LEGAL_OWNER}
            </span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5">
              Location: {LEGAL_LOCATION}
            </span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5">
              Domain: {SITE_DOMAIN}
            </span>
          </div>
        </div>
      </section>

      {/* Structured Single-Column Authority Sections */}
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
        {/* 1. Niche Purpose */}
        <section className="rounded-2xl border border-[#dce4ec] bg-white p-7 shadow-xs sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0d9488]">
            01 · Mission &amp; Practical Focus
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
            Why DehumidifierRunCost.com focuses on real compressor cycling—not misleading wattage labels
          </h2>
          <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-slate-700">
            <p>
              Most homeowners shopping for a basement, laundry room, or coastal beach house
              dehumidifier run into the same frustrating gap: product listings advertise pint
              capacities and peak wattage, yet rarely clarify what the unit will actually add to a
              monthly electricity bill. Multiplying nameplate watts by 24 hours wildly overstates
              real usage because a properly sized dehumidifier cycles its compressor on and off once
              your target relative humidity is reached.
            </p>
            <p>
              <strong>{SITE_DOMAIN}</strong> was created to solve that exact problem with clear math
              and practical diagnostics. Our calculators model wattage alongside effective daily
              compressor runtime and local utility kWh rates, let readers compare two competing
              models side by side, and pair those projections with hands-on guides for watt meters,
              calibrated hygrometers, and continuous condensate drainage. Every page aims to help
              households save money on power bills and choose reliable equipment the first time.
            </p>
          </div>
        </section>

        {/* 2. Standards & Compliance */}
        <section className="rounded-2xl border border-[#dce4ec] bg-white p-7 shadow-xs sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0c4a6e]">
            02 · Editorial Integrity &amp; Policy Alignment
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#0f172a]">
            Accountability aligned with Google E-E-A-T, Google AdSense, and Amazon Associates
          </h2>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-slate-700">
            Publishing the real identity of the website owner is foundational to reader trust and
            directly reflects our commitment to Google&apos;s <strong>E-E-A-T</strong> (Experience,
            Expertise, Authoritativeness, and Trustworthiness) guidelines,{" "}
            <strong>Google AdSense</strong> publisher policies, and the{" "}
            <strong>Amazon Associates Operating Agreement</strong>. Our electricity formulas,
            energy-factor rankings, and appliance comparisons are prepared independently—no
            manufacturer sponsors our recommendations, and all qualifying affiliate relationships
            are clearly disclosed without increasing the reader&apos;s purchase price.
          </p>
        </section>

        {/* 3. Business Trajectory Card */}
        <section className="rounded-2xl border border-slate-800 bg-slate-950 p-7 text-slate-200 shadow-md sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              03 · Professional &amp; Business Credentials
            </p>
            <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-0.5 text-xs text-slate-300">
              Digital Entrepreneur &amp; Brand Builder
            </span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Business Trajectory Behind the Project
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Carlos Eden Lingan Borja (Charlie Lingan) is a digital entrepreneur and founder of
            established commercial brands. His track record spans e-commerce operations, physical
            product businesses, and utility-driven web publications built for long-term reliability:
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5">
              <p className="font-display text-lg font-bold text-white">You Minox</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Established consumer brand in personal care built through digital commerce and
                customer-focused product education.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5">
              <p className="font-display text-lg font-bold text-white">Venzzio</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Independent commercial venture centered on direct product development, retail
                positioning, and consistent quality standards.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5">
              <p className="font-display text-lg font-bold text-white">Proflimsa</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Business brand dedicated to professional cleaning and maintenance solutions with an
                emphasis on practical performance.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Single Contextual Dofollow External Link */}
        <section className="rounded-2xl border border-teal-200 bg-[#ecfdf5] p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0d9488]">
            04 · Official Publisher Reference
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#0f172a]">
            Explore the founder&apos;s broader digital publishing work
          </h2>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-slate-700">
            DehumidifierRunCost.com operates alongside other specialized decision-support calculators
            and consumer research guides personally directed by Carlos Eden Lingan Borja. To learn
            more about his entrepreneurial background, ongoing projects, and publishing standards,
            you can visit the{" "}
            <a
              href="https://charlielingan.com"
              target="_blank"
              rel="noopener"
              className="font-bold text-[#0c4a6e] underline decoration-[#0d9488] decoration-2 underline-offset-4 transition hover:text-[#082f49]"
            >
              official website of Charlie Lingan
            </a>
            .
          </p>
        </section>

        {/* 5. Direct Official Contact */}
        <section className="rounded-2xl border border-[#dce4ec] bg-white p-7 shadow-xs sm:p-9">
          <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#d97706]">
                05 · Direct Official Contact
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0f172a]">
                Questions, watt-meter feedback, or editorial corrections
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Have a question about compressor duty-cycle estimates, want to share a real
                Kill&nbsp;A&nbsp;Watt reading, report an editorial correction, or discuss a business
                or compliance inquiry related to <strong>{SITE_DOMAIN}</strong>? Write directly to
                the owner at our official inbox:
              </p>
            </div>
            <div className="sm:col-span-4 sm:text-right">
              <a
                href="mailto:info@charlielingan.com"
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#0c4a6e] px-5 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#082f49] sm:w-auto"
              >
                info@charlielingan.com
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 border-t border-[#dce4ec] pt-5 text-xs font-semibold text-[#0c4a6e]">
            <Link href="/calculator/" className="hover:underline">
              Monthly Cost Calculator →
            </Link>
            <Link href="/affiliate-disclosure/" className="hover:underline">
              Amazon Affiliate Disclosure →
            </Link>
            <Link href="/privacy-policy/" className="hover:underline">
              Privacy Policy →
            </Link>
            <Link href="/legal-notice/" className="hover:underline">
              Legal Notice →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
