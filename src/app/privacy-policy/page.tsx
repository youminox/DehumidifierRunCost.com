import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_DOMAIN}`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 prose prose-slate">
      <h1>Privacy Policy</h1>
      <p>
        This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
        <strong>{LEGAL_OWNER}</strong> (domiciled in {LEGAL_LOCATION}, contact:{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), collects and uses information when you visit our website.
      </p>
      <h2>Information We Collect</h2>
      <p>
        Our electricity cost calculators run locally in your browser without requiring registration. If you use our online AI cost advisor chat widget, your messages and an anonymous session identifier are stored in our database to generate answers and improve service quality.
      </p>
      <h2>Cookies, Analytics &amp; Advertising</h2>
      <p>
        We use Google AdSense Auto Ads and standard browser storage for chat session continuity and regional Amazon storefront routing (Amazon.com or Amazon.es). Third-party vendors, including Google, use cookies to serve ads based on prior visits.
      </p>
      <h2>Contact</h2>
      <p>
        For privacy inquiries or data removal requests, email{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>
    </div>
  );
}
