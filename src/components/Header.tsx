"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_NAME } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/calculator/", label: "Cost Calculator" },
    { href: "/reviews/", label: "Gear Reviews" },
    { href: "/guides/", label: "Cycling Guides" },
    { href: "/contact/", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-slate-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0c4a6e] to-[#0d9488] text-sm font-bold text-white shadow-sm">
            DRC
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            {SITE_NAME}<span className="text-[#0d9488]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0c4a6e]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/calculator/"
            className="rounded-lg bg-[#0c4a6e] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#082f49]"
          >
            Estimate Monthly Bill
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
        >
          <span className="block h-0.5 w-5 bg-current mb-1" />
          <span className="block h-0.5 w-5 bg-current mb-1" />
          <span className="block h-0.5 w-5 bg-current" />
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
