import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-slate-900">Page Not Found</h1>
      <p className="mt-3 text-sm text-slate-600">
        The guide or review you requested could not be found. Use our monthly cost calculator or browse our gear reviews.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="rounded-xl bg-[#0c4a6e] px-5 py-2.5 text-sm font-semibold text-white">
          Go Home
        </Link>
        <Link href="/calculator/" className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800">
          Cost Calculator
        </Link>
      </div>
    </div>
  );
}
