import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Legal Notice | ${SITE_DOMAIN}`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 prose prose-slate">
      <h1>Legal Notice</h1>
      <p>
        In compliance with applicable transparency requirements, <strong>{SITE_DOMAIN}</strong> ({SITE_URL}) is owned and operated by:
      </p>
      <ul>
        <li><strong>Owner:</strong> {LEGAL_OWNER}</li>
        <li><strong>Domicile:</strong> {LEGAL_LOCATION}</li>
        <li><strong>Email:</strong> <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a></li>
      </ul>
      <p>
        Product names, brand names, and trademarks mentioned in our reviews and comparisons belong to their respective owners.
      </p>
    </div>
  );
}
