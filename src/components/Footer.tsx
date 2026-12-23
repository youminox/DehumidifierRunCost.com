import Link from "next/link";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-lg font-bold text-white">{SITE_DOMAIN}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              Independent dehumidifier electricity cost calculators, compressor-cycling measurement guides, and side-by-side comparisons for basements, laundry rooms, and coastal beach houses.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              {LEGAL_LOCATION} · Contact:{" "}
              <a href={`mailto:${LEGAL_EMAIL}`} className="underline hover:text-white">
                {LEGAL_EMAIL}
              </a>
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Tools & Content</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/calculator/" className="hover:text-white">Monthly Cost Calculator</Link></li>
              <li><Link href="/reviews/" className="hover:text-white">Product Reviews & Matchups</Link></li>
              <li><Link href="/guides/" className="hover:text-white">Compressor Cycling Guides</Link></li>
              <li><Link href="/contact/" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Legal & Disclosure</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service/" className="hover:text-white">Terms of Service</Link></li>
              <li><Link href="/affiliate-disclosure/" className="hover:text-white">Amazon Affiliate Disclosure</Link></li>
              <li><Link href="/legal-notice/" className="hover:text-white">Legal Notice</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-400 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-teal-300 underline decoration-teal-500/60 underline-offset-4 transition hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</p>
        </div>
      </div>
    </footer>
  );
}
