"use client";

import { useMemo, useState } from "react";

type RoomScenario = "basement" | "laundry" | "beach-house";

const SCENARIO_PRESETS: Record<
  RoomScenario,
  { label: string; defaultHoursA: number; defaultHoursB: number; note: string }
> = {
  basement: {
    label: "Damp Basement",
    defaultHoursA: 12,
    defaultHoursB: 10,
    note: "Typical unfinished or semi-finished basement at 50% RH setpoint (~45–55% compressor duty cycle).",
  },
  laundry: {
    label: "Laundry Room",
    defaultHoursA: 7,
    defaultHoursB: 6,
    note: "Intermittent spikes during washer/dryer cycles and indoor rack drying (~25–30% daily duty cycle).",
  },
  "beach-house": {
    label: "Coastal Beach House",
    defaultHoursA: 16,
    defaultHoursB: 14,
    note: "High coastal vapor load (70–85% outdoor RH) driving longer compressor runs (~60–70% duty cycle).",
  },
};

export default function DehumidifierCalculator() {
  const [tab, setTab] = useState<"single" | "compare">("single");

  // Single unit calculator
  const [watts, setWatts] = useState(510);
  const [fanWatts, setFanWatts] = useState(45);
  const [compressorHours, setCompressorHours] = useState(11);
  const [fanOnlyHours, setFanOnlyHours] = useState(4);
  const [rate, setRate] = useState(0.165);

  // Side-by-side 2-model comparator
  const [scenario, setScenario] = useState<RoomScenario>("basement");
  const [modelAName, setModelAName] = useState("Standard 50-Pint Unit (620W)");
  const [modelAWatts, setModelAWatts] = useState(620);
  const [modelAHours, setModelAHours] = useState(12);
  const [modelAPrice, setModelAPrice] = useState(219);

  const [modelBName, setModelBName] = useState("Energy Star Inverter 50-Pint (460W)");
  const [modelBWatts, setModelBWatts] = useState(460);
  const [modelBHours, setModelBHours] = useState(10);
  const [modelBPrice, setModelBPrice] = useState(289);

  const singleCalc = useMemo(() => {
    const dailyKwh = (watts * compressorHours + fanWatts * fanOnlyHours) / 1000;
    const monthlyKwh = dailyKwh * 30;
    const annualKwh = dailyKwh * 365;
    return {
      dailyKwh,
      monthlyKwh,
      annualKwh,
      dailyCost: dailyKwh * rate,
      monthlyCost: monthlyKwh * rate,
      annualCost: annualKwh * rate,
      dutyCyclePct: Math.round((compressorHours / 24) * 100),
    };
  }, [watts, fanWatts, compressorHours, fanOnlyHours, rate]);

  const compareCalc = useMemo(() => {
    const aMonthlyKwh = ((modelAWatts * modelAHours) / 1000) * 30;
    const bMonthlyKwh = ((modelBWatts * modelBHours) / 1000) * 30;
    const aMonthlyCost = aMonthlyKwh * rate;
    const bMonthlyCost = bMonthlyKwh * rate;
    const monthlySavings = aMonthlyCost - bMonthlyCost;
    const annualSavings = monthlySavings * 12;
    const priceDiff = modelBPrice - modelAPrice;
    const paybackMonths =
      monthlySavings > 0 && priceDiff > 0 ? Math.ceil(priceDiff / monthlySavings) : null;

    return {
      aMonthlyKwh,
      bMonthlyKwh,
      aMonthlyCost,
      bMonthlyCost,
      monthlySavings,
      annualSavings,
      paybackMonths,
    };
  }, [modelAWatts, modelAHours, modelAPrice, modelBWatts, modelBHours, modelBPrice, rate]);

  const applyScenario = (s: RoomScenario) => {
    setScenario(s);
    setModelAHours(SCENARIO_PRESETS[s].defaultHoursA);
    setModelBHours(SCENARIO_PRESETS[s].defaultHoursB);
  };

  return (
    <section
      id="calculator"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
            Interactive Estimator
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
            Dehumidifier Electricity Cost &amp; 2-Model Comparator
          </h2>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setTab("single")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              tab === "single" ? "bg-[#0c4a6e] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Monthly Cost Calculator
          </button>
          <button
            type="button"
            onClick={() => setTab("compare")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              tab === "compare" ? "bg-[#0c4a6e] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Compare 2 Models
          </button>
        </div>
      </div>

      {tab === "single" ? (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {[
                { label: "20-Pint (320W)", w: 320 },
                { label: "35-Pint (410W)", w: 410 },
                { label: "50-Pint (510W)", w: 510 },
                { label: "70-Pint (690W)", w: 690 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setWatts(preset.w)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    watts === preset.w
                      ? "border-[#0c4a6e] bg-sky-50 text-[#0c4a6e]"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Compressor Power (Watts)
                </span>
                <input
                  type="number"
                  min={100}
                  max={2000}
                  value={watts}
                  onChange={(e) => setWatts(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Electricity Rate ($ / kWh)
                </span>
                <input
                  type="number"
                  step="0.01"
                  min={0.05}
                  max={0.8}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Effective Compressor Hours / Day ({compressorHours}h · {singleCalc.dutyCyclePct}% duty)
                </span>
                <input
                  type="range"
                  min={1}
                  max={24}
                  value={compressorHours}
                  onChange={(e) => setCompressorHours(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#0d9488]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Fan-Only Idle Hours / Day ({fanOnlyHours}h @ {fanWatts}W)
                </span>
                <input
                  type="range"
                  min={0}
                  max={16}
                  value={fanOnlyHours}
                  onChange={(e) => setFanOnlyHours(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#0c4a6e]"
                />
              </label>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Fan-Only Draw (W):</span>
              <input
                type="number"
                min={0}
                max={150}
                value={fanWatts}
                onChange={(e) => setFanWatts(Number(e.target.value) || 0)}
                className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-900"
              />
              <span>Most units keep the fan spinning 30–60W between compressor cycles.</span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-slate-950 p-6 text-white lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                Estimated Monthly Run Cost
              </p>
              <p className="mt-2 font-display text-4xl font-bold text-white">
                ${singleCalc.monthlyCost.toFixed(2)}
                <span className="text-base font-normal text-slate-400"> / month</span>
              </p>
              <p className="mt-1 text-sm text-slate-300">
                {singleCalc.monthlyKwh.toFixed(1)} kWh per 30-day billing cycle
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-800 pt-5 text-sm">
              <div>
                <p className="text-xs text-slate-400">Daily Cost</p>
                <p className="font-semibold text-white">${singleCalc.dailyCost.toFixed(2)} ({singleCalc.dailyKwh.toFixed(2)} kWh)</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Annualized (365d)</p>
                <p className="font-semibold text-white">${singleCalc.annualCost.toFixed(0)} ({singleCalc.annualKwh.toFixed(0)} kWh)</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 mr-2">
              Room Profile:
            </span>
            {(Object.keys(SCENARIO_PRESETS) as RoomScenario[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => applyScenario(key)}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${
                  scenario === key
                    ? "border-[#0d9488] bg-teal-50 text-teal-900"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {SCENARIO_PRESETS[key].label}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-600">{SCENARIO_PRESETS[scenario].note}</p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Model A (Baseline)</p>
              <input
                type="text"
                value={modelAName}
                onChange={(e) => setModelAName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
              />
              <div className="grid grid-cols-3 gap-2">
                <label className="text-xs text-slate-600">
                  Watts
                  <input
                    type="number"
                    value={modelAWatts}
                    onChange={(e) => setModelAWatts(Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold"
                  />
                </label>
                <label className="text-xs text-slate-600">
                  Hrs/Day
                  <input
                    type="number"
                    value={modelAHours}
                    onChange={(e) => setModelAHours(Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold"
                  />
                </label>
                <label className="text-xs text-slate-600">
                  Price ($)
                  <input
                    type="number"
                    value={modelAPrice}
                    onChange={(e) => setModelAPrice(Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold"
                  />
                </label>
              </div>
              <p className="pt-2 text-sm font-bold text-slate-900">
                ${compareCalc.aMonthlyCost.toFixed(2)}/mo · {compareCalc.aMonthlyKwh.toFixed(0)} kWh
              </p>
            </div>

            <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wide text-teal-800">Model B (High-Efficiency)</p>
              <input
                type="text"
                value={modelBName}
                onChange={(e) => setModelBName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
              />
              <div className="grid grid-cols-3 gap-2">
                <label className="text-xs text-slate-600">
                  Watts
                  <input
                    type="number"
                    value={modelBWatts}
                    onChange={(e) => setModelBWatts(Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold"
                  />
                </label>
                <label className="text-xs text-slate-600">
                  Hrs/Day
                  <input
                    type="number"
                    value={modelBHours}
                    onChange={(e) => setModelBHours(Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold"
                  />
                </label>
                <label className="text-xs text-slate-600">
                  Price ($)
                  <input
                    type="number"
                    value={modelBPrice}
                    onChange={(e) => setModelBPrice(Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold"
                  />
                </label>
              </div>
              <p className="pt-2 text-sm font-bold text-teal-900">
                ${compareCalc.bMonthlyCost.toFixed(2)}/mo · {compareCalc.bMonthlyKwh.toFixed(0)} kWh
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-950 p-5 text-white">
            <div>
              <p className="text-xs uppercase tracking-wider text-teal-400">Net Utility Difference</p>
              <p className="mt-1 text-xl font-bold">
                {compareCalc.monthlySavings >= 0
                  ? `Model B saves $${compareCalc.monthlySavings.toFixed(2)}/month ($${compareCalc.annualSavings.toFixed(0)}/yr)`
                  : `Model A saves $${Math.abs(compareCalc.monthlySavings).toFixed(2)}/month`}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Upgrade Payback</p>
              <p className="text-lg font-semibold text-amber-300">
                {compareCalc.paybackMonths ? `~${compareCalc.paybackMonths} months` : "Immediate"}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
