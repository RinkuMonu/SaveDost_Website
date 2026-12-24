"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  Layers,
  ReceiptText,
  RefreshCw,
  SatelliteDish,
  Search,
  ShieldCheck,
  Sparkles,
  Tv,
} from "lucide-react";

const dthPacks = [
  {
    id: "ncf",
    label: "NCF + Base Packs",
    title: "Network Capacity Fee & Free-to-Air Foundation",
    desc: "Every active DTH connection starts with the Network Capacity Fee (NCF) plus your base free-to-air channels before paid broadcaster bouquets are added.",
  },
  {
    id: "bouquets",
    label: "Broadcaster Bouquets",
    title: "Curated Entertainment, Sports & Cinema Bundles",
    desc: "Choose grouped channel packs published by leading television networks for family entertainment, live sports, kids, and regional news.",
  },
  {
    id: "alacarte",
    label: "À-la-Carte Channels",
    title: "Pick Individual Paid Channels",
    desc: "Add only the specific channels your household watches instead of paying for a full bundle.",
  },
  {
    id: "long",
    label: "Multi-Month Validity",
    title: "Quarterly, Half-Yearly & Annual Renewals",
    desc: "Opt for longer validity cycles where offered by your operator to cut down monthly renewal reminders.",
  },
];

const setTopRows = [
  ["Picture & Audio", "Standard-definition picture & stereo sound", "Full HD picture & enhanced audio", "4K / Smart TV + satellite & OTT"],
  ["Hardware Needed", "Any CRT, LED, or LCD TV", "HD-ready / Full HD TV + HD box", "4K / Smart TV + hybrid box"],
  ["Channels", "SD channel variants", "Both SD & HD channel feeds", "HD/4K channels + operator apps"],
];

const dthFaqs = [
  [
    "Where do I find my DTH Subscriber ID or Viewing Card (VC) number?",
    "Check your operator's mobile app, registered welcome SMS, or press Menu / Info on your DTH remote to open the on-screen Account Info page.",
  ],
  [
    "My payment succeeded, why are channels still showing locked?",
    "Keep your television and set-top box powered on during and right after recharge so the satellite entitlement refresh signal reaches your box.",
  ],
  [
    "Why does my TV show 'No Signal' during heavy rain?",
    "Rain fade or a loose coaxial cable temporarily blocks the satellite dish signal—this is unrelated to your DTH balance.",
  ],
  [
    "What is the difference between Subscriber ID and Set-Top Box Serial Number?",
    "Subscriber ID (or VC number) is your billing account identifier for recharges; the box serial number underneath is typically for hardware warranty only.",
  ],
  [
    "Can I recharge a multi-TV secondary connection here?",
    "Check your operator app first to see whether both TVs share one parent Subscriber ID or require separate recharges per box.",
  ],
  [
    "What if I entered the wrong Subscriber ID?",
    "Contact payment support and your DTH operator immediately with your transaction reference ID, though completed credits to active IDs are generally non-reversible.",
  ],
];

export default function DthRechargeSectionGuide() {
  const [packIdx, setPackIdx] = useState(0);
  const pack = dthPacks[packIdx];

  return (
    <div className="mt-12 space-y-12">
      {/* 1. Cinema-Grade Violet Hero */}
      <section className="overflow-hidden rounded-[28px] border border-violet-200 bg-[linear-gradient(135deg,#2e1065_0%,#4c1d95_58%,#7e22ce_100%)] text-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative aspect-[64/46] overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2">
            <Image
              src="/utility-bills/dth/hero-entertainment.svg"
              alt="Smart television, satellite dish, and DTH set-top box entertainment setup"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-contain"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-200">
              <Tv size={14} aria-hidden="true" />
              Home Television &amp; DTH
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
              Uninterrupted DTH Entertainment for Every Screen at Home
            </h2>
            <p className="mt-3 text-sm leading-7 text-violet-100/90 sm:text-base">
              Renew Tata Play, Airtel Digital TV, Dish TV, Sun Direct, and d2h subscriptions using
              your Subscriber ID or Viewing Card number—with clear pack guidance and instant
              receipt tracking.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/recharge-history"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-[#2e1065] transition hover:bg-amber-300"
              >
                <ReceiptText size={14} aria-hidden="true" />
                Check Recharge History
              </Link>
              <a
                href="#dth-packs"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
              >
                Explore Channel Packs
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Channel Pack & Validity Explorer */}
      <section
        id="dth-packs"
        className="scroll-mt-24 rounded-[28px] border border-violet-100 bg-white p-6 shadow-sm sm:p-10"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-violet-700">
              Subscription Structure
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#2e1065] sm:text-3xl">
              Channel Packs, Bouquets &amp; Validity
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {dthPacks.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={packIdx === idx}
                  onClick={() => setPackIdx(idx)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    packIdx === idx
                      ? "bg-[#4c1d95] text-white"
                      : "bg-violet-50 text-[#2e1065] hover:bg-violet-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-violet-100 bg-violet-50/50 p-6">
              <div className="flex items-center gap-2 text-violet-700">
                <Layers size={16} aria-hidden="true" />
                <span className="text-xs font-extrabold uppercase tracking-wider">Selected Tier</span>
              </div>
              <h3 className="mt-2 text-lg font-extrabold text-[#2e1065]">{pack.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{pack.desc}</p>
            </div>
          </div>

          <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-violet-100 bg-violet-50/30">
            <Image
              src="/utility-bills/dth/channel-packs.svg"
              alt="DTH television channel packs, regional bouquets, and sports bundles"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-contain p-2"
            />
          </div>
        </div>
      </section>

      {/* 3. SD vs HD vs 4K Set-Top Box Comparison */}
      <section className="overflow-hidden rounded-[28px] border border-violet-100 bg-white shadow-sm">
        <div className="bg-[#2e1065] px-6 py-6 text-white sm:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
            Hardware Compatibility
          </p>
          <h2 className="mt-1 text-2xl font-extrabold">SD vs HD vs 4K Hybrid Set-Top Boxes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-violet-50 text-xs uppercase tracking-wider text-[#2e1065]">
              <tr>
                <th className="px-6 py-3.5 font-bold">Aspect</th>
                <th className="px-6 py-3.5 font-bold">Standard (SD)</th>
                <th className="px-6 py-3.5 font-bold">High Definition (HD)</th>
                <th className="px-6 py-3.5 font-bold">4K / Hybrid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-violet-100">
              {setTopRows.map(([aspect, sd, hd, hybrid]) => (
                <tr key={aspect} className="hover:bg-violet-50/40">
                  <th scope="row" className="px-6 py-4 font-bold text-[#2e1065]">
                    {aspect}
                  </th>
                  <td className="px-6 py-4 text-slate-600">{sd}</td>
                  <td className="px-6 py-4 text-slate-600">{hd}</td>
                  <td className="px-6 py-4 text-slate-600">{hybrid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Finding Your Subscriber ID + Signal Refresh Visual */}
      <section className="grid items-center gap-8 rounded-[28px] border border-violet-100 bg-violet-50/60 p-6 sm:p-10 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-violet-800">
            <Search size={18} aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
              Account Lookup &amp; Activation
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#2e1065]">
            Keep Your TV Powered On After Recharging
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            After paying, DTH operators broadcast an entitlement refresh signal to your set-top box.
            Leaving your TV and box switched on for 5–10 minutes ensures channels unlock promptly.
          </p>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {[
              "Subscriber / VC ID is visible on TV Menu → Account Info.",
              "Do not use the hardware warranty serial number for recharges.",
              "Check operator app for daily pro-rata deductions if balance ends early.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-violet-700"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[64/44] overflow-hidden rounded-2xl border border-violet-200 bg-white">
          <Image
            src="/utility-bills/dth/signal-refresh.svg"
            alt="Satellite entitlement refresh signal restoring DTH television channels"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-contain p-2"
          />
        </div>
      </section>

      {/* 5. 4-Step DTH Recharge Flow */}
      <section className="rounded-[28px] border border-violet-100 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-violet-700">
          Quick Steps
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#2e1065]">
          How to Recharge Your DTH Connection
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [SatelliteDish, "Select DTH Operator", "Pick Tata Play, Airtel D2H, Dish TV, Sun Direct, or d2h."],
            [Search, "Enter Subscriber / VC ID", "Confirm your ID from the TV info screen or operator app."],
            [Sparkles, "Choose Pack Amount", "Enter your monthly, quarterly, or annual renewal amount."],
            [RefreshCw, "Refresh Box Signal", "Keep the set-top box powered on until channels resume."],
          ].map(([Icon, title, desc]) => (
            <article
              key={title}
              className="rounded-2xl border border-violet-100 bg-violet-50/40 p-5"
            >
              <Icon size={20} className="text-violet-700" aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold text-[#2e1065]">{title}</h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Safety & Billing Note */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-violet-200 bg-violet-50 p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldCheck size={22} className="mt-0.5 shrink-0 text-violet-800" aria-hidden="true" />
          <div>
            <h3 className="text-base font-extrabold text-[#2e1065]">
              Verify Subscriber ID Before Confirming
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Completed DTH top-ups sent to an active Subscriber ID cannot usually be reversed.
            </p>
          </div>
        </div>
        <Link
          href="/contact"
          className="shrink-0 rounded-xl bg-[#4c1d95] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#2e1065]"
        >
          Contact Support
        </Link>
      </section>

      {/* 7. Frequently Asked Questions (Bottom) */}
      <section className="rounded-[28px] border border-violet-100 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-violet-700">
          Helpful Answers ({dthFaqs.length})
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#2e1065]">
          DTH Recharge Frequently Asked Questions
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {dthFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-violet-100 bg-violet-50/40 px-5 py-4 open:border-violet-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#2e1065]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-violet-700 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-2.5 text-xs leading-6 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
