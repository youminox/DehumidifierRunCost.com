import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Amazon Affiliate Disclosure | ${SITE_DOMAIN}`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 prose prose-slate">
      <h1>Amazon Affiliate Disclosure</h1>
      <p>
        <strong>{SITE_DOMAIN}</strong>, owned and operated by <strong>{LEGAL_OWNER}</strong> (domiciled in {LEGAL_LOCATION}, email:{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), is a participant in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and Amazon.es.
      </p>
      <p>
        <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong> Clicking an Amazon link on this website does not increase the price you pay.
      </p>
    </div>
  );
}
