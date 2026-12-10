import type { Metadata } from "next";
import DehumidifierCalculator from "@/components/DehumidifierCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Monthly Dehumidifier Electricity Cost Calculator | ${SITE_DOMAIN}`,
  description:
    "Calculate your monthly dehumidifier run cost by wattage, effective compressor cycling hours, and electricity rate, or compare two units for a basement, laundry room, or beach house.",
  alternates: { canonical: `${SITE_URL}/calculator/` },
};

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl mb-8">
        <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Dehumidifier Monthly Run Cost &amp; 2-Model Comparator
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Plug in your unit&apos;s active compressor wattage, fan-only draw, effective daily hours, and utility rate ($/kWh) to estimate real monthly electricity costs.
        </p>
      </div>

      <DehumidifierCalculator />

      <div className="mt-10">
        <AmazonAffiliateBox
          product={CATALOG.KASA_KP115_PLUG}
          articleSlug="calculator"
          articleTitle="Monthly Dehumidifier Electricity Cost Calculator"
          category="watt-meter"
        />
      </div>
    </div>
  );
}
