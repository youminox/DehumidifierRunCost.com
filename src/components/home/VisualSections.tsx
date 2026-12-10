"use client";

import { useState } from "react";

export function CountersStrip() {
  const stats = [
    { value: "45–65%", label: "Typical Basement Compressor Duty Cycle" },
    { value: "35–60W", label: "Fan-Only Idle Draw Between Cycles" },
    { value: "$0.165", label: "US Average kWh Rate Benchmark" },
    { value: "1,600+", label: "Model Run-Cost & Cycling Guides" },
  ];

  return (
    <section data-reveal className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="font-display text-2xl font-bold text-[#0c4a6e] sm:text-3xl">{s.value}</p>
            <p className="mt-1.5 text-xs font-medium leading-snug text-slate-600">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DutyCycleSlider() {
  const [rh, setRh] = useState(65);
  const duty = Math.min(92, Math.max(18, Math.round((rh - 35) * 1.45)));
  const effHours = ((duty / 100) * 24).toFixed(1);
  const estMonthlyCost = (((510 * Number(effHours) + 45 * (24 - Number(effHours))) / 1000) * 30 * 0.165).toFixed(2);

  return (
    <section data-reveal className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 to-[#0c4a6e] p-7 text-white shadow-lg sm:p-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-300">
              Interactive Cycling Simulator
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              How Ambient Humidity Changes Your Compressor Duty Cycle
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-sky-100/90">
              Nameplate wattage only tells half the story. Slide indoor relative humidity from dry winter (42% RH) to a muggy coastal summer (80% RH) to see how compressor cycling drives your real monthly bill.
            </p>
            <div className="mt-6">
              <div className="flex justify-between text-xs font-semibold text-sky-200">
                <span>Dry Winter (42% RH)</span>
                <span>Current: {rh}% RH</span>
                <span>Coastal Summer (85% RH)</span>
              </div>
              <input
                type="range"
                min={42}
                max={85}
                value={rh}
                onChange={(e) => setRh(Number(e.target.value))}
                className="mt-2 w-full accent-teal-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 rounded-2xl bg-white/10 p-5 backdrop-blur-sm">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-sky-200">Duty Cycle</p>
              <p className="mt-1 font-display text-2xl font-bold">{duty}%</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-sky-200">Active Hrs/Day</p>
              <p className="mt-1 font-display text-2xl font-bold">{effHours}h</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-sky-200">50-Pt Bill/Mo</p>
              <p className="mt-1 font-display text-2xl font-bold text-amber-300">${estMonthlyCost}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RoomScenariosCarousel() {
  const rooms = [
    {
      title: "Unfinished & Finished Basements",
      badge: "50–70 Pint · Built-In Pump",
      desc: "Cooler air (55–65°F) lowers coil efficiency unless you choose a unit with hot-gas defrost and continuous drain.",
      tip: "Target 50% RH · Expect 10–14 effective compressor hours/day.",
    },
    {
      title: "Laundry Rooms & Indoor Drying",
      badge: "30–35 Pint · Quiet Cycling",
      desc: "Wet laundry spikes humidity fast for 3–5 hours. A compact unit with a top-discharge louver dries clothes without running 24/7.",
      tip: "Target 45% RH · Expect 5–8 effective compressor hours/day.",
    },
    {
      title: "Coastal Beach Houses",
      badge: "55+ Pint · Corrosion-Coated",
      desc: "Salt air and open-door traffic keep ambient RH above 70%. Epoxy-coated coils and a smart watt meter prevent surprise summer bills.",
      tip: "Target 50% RH · Expect 14–18 effective compressor hours/day.",
    },
  ];

  return (
    <section data-reveal className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
        Built for Real-World Spaces
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-600">
        Compare operating costs across the three highest-demand residential moisture zones.
      </p>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {rooms.map((r) => (
          <div
            key={r.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-teal-300 hover:shadow-md"
          >
            <span className="inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0c4a6e]">
              {r.badge}
            </span>
            <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{r.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.desc}</p>
            <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-teal-800">
              {r.tip}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
