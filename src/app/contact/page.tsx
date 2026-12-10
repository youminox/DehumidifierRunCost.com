import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact | ${SITE_DOMAIN}`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 prose prose-slate">
      <h1>Contact {SITE_DOMAIN}</h1>
      <p>
        Have a question about measuring compressor cycling, submitting watt-meter readings, or correcting a specification? Reach out directly:
      </p>
      <ul>
        <li><strong>Operator:</strong> {LEGAL_OWNER}</li>
        <li><strong>Location:</strong> {LEGAL_LOCATION}</li>
        <li><strong>Email:</strong> <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a></li>
      </ul>
    </div>
  );
}
