"use client";

import { useState } from "react";
import { Calculator, Gauge, Fuel, CarFront, Lightbulb, Sun, Coins } from "lucide-react";

const inputCls =
  "mt-1.5 w-full rounded-xl border border-[#cfe5eb] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0C3D4C] outline-none transition focus:border-[#0289ad] focus:ring-2 focus:ring-[#0289ad]/15";

const labelCls = "block text-xs font-bold uppercase tracking-[0.08em] text-slate-600";

export function MobilePlanComparator() {
  const [price, setPrice] = useState(299);
  const [days, setDays] = useState(28);
  const [altPrice, setAltPrice] = useState(799);
  const [altDays, setAltDays] = useState(84);

  const safeDays = Math.max(1, Number(days) || 1);
  const safeAltDays = Math.max(1, Number(altDays) || 1);
  const per30A = ((Number(price) || 0) / safeDays) * 30;
  const per30B = ((Number(altPrice) || 0) / safeAltDays) * 30;
  const yearlyDiff = Math.abs(per30A - per30B) * 12;
  const cheaper = per30A === per30B ? "Both cost the same" : per30A < per30B ? "Plan A" : "Plan B";

  return (
    <div className="rounded-2xl border border-[#cde4ea] bg-[linear-gradient(135deg,#f1fafc,#f9fdff)] p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#026381] text-white">
          <Calculator size={19} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-extrabold text-[#0C3D4C]">
            Plan Validity &amp; Monthly Cost Comparator
          </h3>
          <p className="text-xs text-slate-600">
            Compare a 28-day pack against 56-, 84-, or 365-day plans using effective cost per 30 days.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#d9edf2] bg-white p-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#0289ad]">Plan A</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className={labelCls}>
              Price (₹)
              <input
                type="number"
                min="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className={labelCls}>
              Validity (days)
              <input
                type="number"
                min="1"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className={inputCls}
              />
            </label>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            Effective 30-day cost:{" "}
            <strong className="text-[#0C3D4C]">₹{per30A.toFixed(0)}</strong>
          </p>
        </div>

        <div className="rounded-xl border border-[#d9edf2] bg-white p-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#57932d]">Plan B</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className={labelCls}>
              Price (₹)
              <input
                type="number"
                min="1"
                value={altPrice}
                onChange={(e) => setAltPrice(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className={labelCls}>
              Validity (days)
              <input
                type="number"
                min="1"
                value={altDays}
                onChange={(e) => setAltDays(e.target.value)}
                className={inputCls}
              />
            </label>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            Effective 30-day cost:{" "}
            <strong className="text-[#0C3D4C]">₹{per30B.toFixed(0)}</strong>
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0C3D4C] px-5 py-3.5 text-white">
        <span className="text-sm font-semibold">
          Better value: <strong className="text-[#91d05a]">{cheaper}</strong>
        </span>
        <span className="text-xs text-white/80">
          Estimated yearly difference: <strong className="text-white">₹{yearlyDiff.toFixed(0)}</strong>
        </span>
      </div>
    </div>
  );
}

export function FastagTripPlanner() {
  const [plazas, setPlazas] = useState(4);
  const [avgToll, setAvgToll] = useState(110);
  const [roundTrip, setRoundTrip] = useState(true);
  const [buffer, setBuffer] = useState(200);

  const multiplier = roundTrip ? 2 : 1;
  const tollTotal = Math.max(0, Number(plazas) || 0) * Math.max(0, Number(avgToll) || 0) * multiplier;
  const recommended = tollTotal + Math.max(0, Number(buffer) || 0);

  return (
    <div className="rounded-2xl border border-[#cde4ea] bg-[linear-gradient(135deg,#f1fafc,#f9fdff)] p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#026381] text-white">
          <CarFront size={19} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-extrabold text-[#0C3D4C]">Highway Toll Balance Planner</h3>
          <p className="text-xs text-slate-600">
            Estimate how much FASTag balance to keep before your drive—including a low-balance buffer.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className={labelCls}>
          Toll Plazas (one way)
          <input
            type="number"
            min="1"
            value={plazas}
            onChange={(e) => setPlazas(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          Avg Toll per Plaza (₹)
          <input
            type="number"
            min="0"
            value={avgToll}
            onChange={(e) => setAvgToll(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          Safety Buffer (₹)
          <input
            type="number"
            min="0"
            value={buffer}
            onChange={(e) => setBuffer(e.target.value)}
            className={inputCls}
          />
        </label>
        <div className="flex flex-col justify-end">
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#cfe5eb] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0C3D4C]">
            <input
              type="checkbox"
              checked={roundTrip}
              onChange={(e) => setRoundTrip(e.target.checked)}
              className="h-4 w-4 accent-[#026381]"
            />
            Include return trip
          </label>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#d9edf2] bg-white px-4 py-3">
          <p className="text-xs font-semibold text-slate-500">Estimated toll spend</p>
          <p className="mt-1 text-2xl font-black text-[#0C3D4C]">₹{tollTotal.toFixed(0)}</p>
        </div>
        <div className="rounded-xl bg-[#0C3D4C] px-4 py-3 text-white">
          <p className="text-xs font-semibold text-white/75">Suggested FASTag balance</p>
          <p className="mt-1 text-2xl font-black text-[#91d05a]">₹{recommended.toFixed(0)}</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Illustrative estimate only. Actual plaza tariffs depend on NHAI/state toll rules, vehicle
        class, and eligible return-journey discounts.
      </p>
    </div>
  );
}

export function ElectricityBillEstimator() {
  const [units, setUnits] = useState(250);
  const [rate, setRate] = useState(7);
  const [fixedCharge, setFixedCharge] = useState(120);
  const [dutyPct, setDutyPct] = useState(5);

  const energy = Math.max(0, Number(units) || 0) * Math.max(0, Number(rate) || 0);
  const fixed = Math.max(0, Number(fixedCharge) || 0);
  const subtotal = energy + fixed;
  const duty = subtotal * (Math.max(0, Number(dutyPct) || 0) / 100);
  const total = subtotal + duty;

  return (
    <div className="rounded-2xl border border-[#cde4ea] bg-[linear-gradient(135deg,#f1fafc,#f9fdff)] p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#026381] text-white">
          <Lightbulb size={19} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-extrabold text-[#0C3D4C]">
            Monthly Electricity Bill Estimator
          </h3>
          <p className="text-xs text-slate-600">
            Quickly estimate how meter units, average per-unit tariff, fixed charges, and duty add up.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className={labelCls}>
          Monthly Units (kWh)
          <input
            type="number"
            min="0"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          Avg Rate / Unit (₹)
          <input
            type="number"
            min="0"
            step="0.25"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          Fixed Charge (₹)
          <input
            type="number"
            min="0"
            value={fixedCharge}
            onChange={(e) => setFixedCharge(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          Duty / Tax (%)
          <input
            type="number"
            min="0"
            step="0.5"
            value={dutyPct}
            onChange={(e) => setDutyPct(e.target.value)}
            className={inputCls}
          />
        </label>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#d9edf2] bg-white px-4 py-3">
          <p className="text-xs text-slate-500">Energy charge</p>
          <p className="mt-1 text-xl font-black text-[#0C3D4C]">₹{energy.toFixed(0)}</p>
        </div>
        <div className="rounded-xl border border-[#d9edf2] bg-white px-4 py-3">
          <p className="text-xs text-slate-500">Fixed + duty</p>
          <p className="mt-1 text-xl font-black text-[#0C3D4C]">₹{(fixed + duty).toFixed(0)}</p>
        </div>
        <div className="rounded-xl bg-[#0C3D4C] px-4 py-3 text-white">
          <p className="text-xs text-white/75">Illustrative total</p>
          <p className="mt-1 text-xl font-black text-[#91d05a]">₹{total.toFixed(0)}</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Illustrative estimate only. DISCOM bills use tiered slabs, fuel adjustment charges, meter
        rent, subsidies, and state-specific electricity duties.
      </p>
    </div>
  );
}

export function PipedGasEstimator() {
  const [scm, setScm] = useState(14);
  const [ratePerScm, setRatePerScm] = useState(49);
  const [fixed, setFixed] = useState(30);

  const gasCharge = Math.max(0, Number(scm) || 0) * Math.max(0, Number(ratePerScm) || 0);
  const total = gasCharge + Math.max(0, Number(fixed) || 0);

  return (
    <div className="rounded-2xl border border-[#cde4ea] bg-[linear-gradient(135deg,#f1fafc,#f9fdff)] p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#026381] text-white">
          <Fuel size={19} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-extrabold text-[#0C3D4C]">
            PNG Consumption Bill Estimator
          </h3>
          <p className="text-xs text-slate-600">
            Enter your monthly SCM meter reading difference and local CGD rate for an estimate.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <label className={labelCls}>
          Monthly Usage (SCM)
          <input
            type="number"
            min="0"
            step="0.5"
            value={scm}
            onChange={(e) => setScm(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          Rate per SCM (₹)
          <input
            type="number"
            min="0"
            step="0.5"
            value={ratePerScm}
            onChange={(e) => setRatePerScm(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          Service / Fixed Charge (₹)
          <input
            type="number"
            min="0"
            value={fixed}
            onChange={(e) => setFixed(e.target.value)}
            className={inputCls}
          />
        </label>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#d9edf2] bg-white px-4 py-3">
          <p className="text-xs text-slate-500">Consumption charge</p>
          <p className="mt-1 text-2xl font-black text-[#0C3D4C]">₹{gasCharge.toFixed(0)}</p>
        </div>
        <div className="rounded-xl bg-[#0C3D4C] px-4 py-3 text-white">
          <p className="text-xs text-white/75">Illustrative bill total</p>
          <p className="mt-1 text-2xl font-black text-[#91d05a]">₹{total.toFixed(0)}</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Illustrative estimate only. Actual PNG invoices depend on calorific correction factor,
        prevailing CGD tariff, taxes, and billing cycle (monthly or bi-monthly).
      </p>
    </div>
  );
}

export function WifiSpeedFinder({ title = "Recommended Internet Speed Finder" }) {
  const [users, setUsers] = useState(3);
  const [usage, setUsage] = useState("mixed");

  const speedMap = {
    light: { perUser: 15, label: "Browsing, social media & SD/HD video" },
    mixed: { perUser: 30, label: "Work-from-home calls, HD streaming & downloads" },
    heavy: { perUser: 60, label: "4K streaming, online gaming & large uploads" },
  };

  const raw = Math.max(1, Number(users) || 1) * speedMap[usage].perUser;
  const suggested =
    raw <= 40 ? "40–50 Mbps" : raw <= 100 ? "100 Mbps" : raw <= 200 ? "200 Mbps" : "300 Mbps+";

  return (
    <div className="rounded-2xl border border-[#cde4ea] bg-[linear-gradient(135deg,#f1fafc,#f9fdff)] p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#026381] text-white">
          <Gauge size={19} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
          <p className="text-xs text-slate-600">
            Pick your household or office size and typical usage to find a suitable speed tier.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className={labelCls}>
          Connected People / Devices Group ({users})
          <input
            type="range"
            min="1"
            max="10"
            value={users}
            onChange={(e) => setUsers(Number(e.target.value))}
            className="mt-3 w-full accent-[#026381]"
          />
          <span className="mt-1 flex justify-between text-[11px] font-medium normal-case text-slate-500">
            <span>1 user</span>
            <span>5 users</span>
            <span>10 users</span>
          </span>
        </label>

        <div>
          <p className={labelCls}>Primary Activity</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {[
              ["light", "Light"],
              ["mixed", "WFH / HD"],
              ["heavy", "4K / Gaming"],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setUsage(key)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                  usage === key
                    ? "border-[#026381] bg-[#026381] text-white"
                    : "border-[#cfe5eb] bg-white text-[#0C3D4C] hover:border-[#0289ad]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0C3D4C] px-5 py-4 text-white">
        <div>
          <p className="text-xs text-white/75">Suggested broadband tier</p>
          <p className="mt-0.5 text-2xl font-black text-[#91d05a]">{suggested}</p>
        </div>
        <p className="max-w-xs text-xs leading-5 text-white/80">{speedMap[usage].label}</p>
      </div>
    </div>
  );
}

export function GoldSilverSipEstimator() {
  const [monthly, setMonthly] = useState(1000);
  const [years, setYears] = useState(3);
  const [annualRate, setAnnualRate] = useState(8);

  const months = Math.max(1, Number(years) || 1) * 12;
  const invested = Math.max(0, Number(monthly) || 0) * months;
  const r = Math.max(0, Number(annualRate) || 0) / 100 / 12;
  const futureValue =
    r === 0 ? invested : (Math.max(0, Number(monthly) || 0) * (Math.pow(1 + r, months) - 1) * (1 + r)) / r;
  const gain = futureValue - invested;

  return (
    <div className="rounded-2xl border border-[#cde4ea] bg-[linear-gradient(135deg,#f1fafc,#f9fdff)] p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#026381] text-white">
          <Coins size={20} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-xl font-extrabold text-[#0C3D4C]">
            Illustrative Gold &amp; Silver SIP Planner
          </h3>
          <p className="text-xs text-slate-600">
            Explore how regular monthly savings accumulate—actual precious metal returns fluctuate
            with market prices and are not guaranteed.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <label className={labelCls}>
          Monthly Amount (₹)
          <input
            type="number"
            min="100"
            step="100"
            value={monthly}
            onChange={(e) => setMonthly(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          Horizon (Years)
          <input
            type="number"
            min="1"
            max="25"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          Assumed Annual Rate (%)
          <input
            type="number"
            min="0"
            max="20"
            step="0.5"
            value={annualRate}
            onChange={(e) => setAnnualRate(e.target.value)}
            className={inputCls}
          />
        </label>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#d9edf2] bg-white px-4 py-3.5">
          <p className="text-xs text-slate-500">Total contributed</p>
          <p className="mt-1 text-xl font-black text-[#0C3D4C]">
            ₹{Math.round(invested).toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-xl border border-[#d9edf2] bg-white px-4 py-3.5">
          <p className="text-xs text-slate-500">Illustrative growth</p>
          <p className="mt-1 text-xl font-black text-[#57932d]">
            ₹{Math.round(gain).toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-xl bg-[#0C3D4C] px-4 py-3.5 text-white">
          <p className="text-xs text-white/75">Illustrative value</p>
          <p className="mt-1 text-xl font-black text-[#91d05a]">
            ₹{Math.round(futureValue).toLocaleString("en-IN")}
          </p>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        For illustration only—excludes GST, buy/sell spread, storage/delivery fees, and taxes.
        Digital gold and silver are market-linked and finUnique does not guarantee returns.
      </p>
    </div>
  );
}

export function SolarSystemEstimator() {
  const [monthlyBill, setMonthlyBill] = useState(4000);
  const [tariff, setTariff] = useState(8);

  const safeTariff = Math.max(1, Number(tariff) || 1);
  const estMonthlyUnits = Math.max(0, Number(monthlyBill) || 0) / safeTariff;
  const estKw = Math.max(1, Math.round((estMonthlyUnits / 120) * 2) / 2);
  const roofSqFt = Math.round(estKw * 95);
  const annualUnits = Math.round(estKw * 1400);

  return (
    <div className="rounded-2xl border border-[#cde4ea] bg-[linear-gradient(135deg,#f1fafc,#f9fdff)] p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#026381] text-white">
          <Sun size={20} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-xl font-extrabold text-[#0C3D4C]">
            Illustrative Rooftop Solar Size Estimator
          </h3>
          <p className="text-xs text-slate-600">
            Enter your average monthly electricity bill to get a rough starting kW size and shadow-free
            roof-area estimate.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className={labelCls}>
          Avg Monthly Electricity Bill (₹)
          <input
            type="number"
            min="500"
            step="250"
            value={monthlyBill}
            onChange={(e) => setMonthlyBill(e.target.value)}
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          Approx Tariff per Unit (₹/kWh)
          <input
            type="number"
            min="1"
            step="0.5"
            value={tariff}
            onChange={(e) => setTariff(e.target.value)}
            className={inputCls}
          />
        </label>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-[#0C3D4C] px-4 py-3.5 text-white">
          <p className="text-xs text-white/75">Suggested system size</p>
          <p className="mt-1 text-2xl font-black text-[#91d05a]">{estKw} kW</p>
        </div>
        <div className="rounded-xl border border-[#d9edf2] bg-white px-4 py-3.5">
          <p className="text-xs text-slate-500">Est. shadow-free roof area</p>
          <p className="mt-1 text-2xl font-black text-[#0C3D4C]">~{roofSqFt} sq. ft.</p>
        </div>
        <div className="rounded-xl border border-[#d9edf2] bg-white px-4 py-3.5">
          <p className="text-xs text-slate-500">Est. annual generation</p>
          <p className="mt-1 text-2xl font-black text-[#0C3D4C]">
            ~{annualUnits.toLocaleString("en-IN")} units
          </p>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Illustrative estimate assuming ~120 units/kW/month. Actual system sizing, generation,
        savings, net-metering approvals, and any applicable subsidy depend on site survey, city
        irradiance, shading, and DISCOM rules.
      </p>
    </div>
  );
}
