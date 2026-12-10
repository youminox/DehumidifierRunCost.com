import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service | ${SITE_DOMAIN}`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 prose prose-slate">
      <h1>Terms of Service</h1>
      <p>
        By accessing <strong>{SITE_DOMAIN}</strong>, operated by <strong>{LEGAL_OWNER}</strong> ({LEGAL_LOCATION}, email:{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), you agree to these Terms of Service.
      </p>
      <h2>Informational &amp; Estimation Purpose</h2>
      <p>
        All kWh calculations, compressor cycling estimates, and monthly utility bill projections are provided for educational and planning purposes. Actual electricity consumption depends on ambient temperature, relative humidity, utility tariff tiers, and appliance condition.
      </p>
      <h2>Intellectual Property</h2>
      <p>
        All calculators, articles, tables, and visual assets published on {SITE_DOMAIN} are the property of {LEGAL_OWNER}.
      </p>
    </div>
  );
}
