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
    desc: "Review the base channel pack and any applicable Network Capacity Fee listed by your operator before selecting paid channels.",
  },
  {
    id: "bouquets",
    label: "Broadcaster Bouquets",
    title: "Curated Entertainment, Sports & Cinema Bundles",
    desc: "Compare available bundles for entertainment, sports, children and regional channels according to your viewing preferences.",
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

const dthPhotos = {
  ncf: {
    src: "/utility-bills/dth/real/equipment.jpg",
    alt: "Television control equipment with remote"
  },
  bouquets: {
    src: "/utility-bills/dth/real/sports.jpg",
    alt: "Friends watching a sports game on television"
  },
  alacarte: {
    src: "/utility-bills/dth/real/channels.jpg",
    alt: "Hand using a TV remote to change channels"
  },
  long: {
    src: "/utility-bills/dth/real/home-tv.jpg",
    alt: "Television in a comfortable living room"
  },
};

const setTopRows = [
  ["Picture & Audio", "Standard-definition picture & stereo sound", "Full HD picture & enhanced audio", "4K picture with compatible content and equipment"],
  ["Hardware Needed", "Any CRT, LED, or LCD TV", "HD-ready / Full HD TV + HD box", "Compatible 4K TV and 4K-capable box"],
  ["Channels", "SD channel variants", "Both SD & HD channel feeds", "Available channels depend on operator and pack"],
];

const dthFaqs = [
  [
    "Where do I find my DTH Subscriber ID or Viewing Card (VC) number?",
    "Check your operator's mobile app, registered welcome SMS, or press Menu / Info on your DTH remote to open the on-screen Account Info page.",
  ],
  [
    "My payment succeeded, why are channels still showing locked?",
    "Follow the operator refresh instructions and check whether your recharge is credited. Contact your operator if the channels remain locked.",
  ],
  [
    "Why does my TV show 'No Signal' during heavy rain?",
    "Heavy rain may affect satellite reception. If the issue continues after the weather clears, check the operator account and contact support.",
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
    <div className="mt-10 space-y-7 sm:space-y-10">
      {/* 1. Cinema-Grade Violet Hero */}
      <section className="overflow-hidden rounded-[28px] border border-violet-200 bg-[linear-gradient(135deg,#0c3d4c_0%,#243763_55%,#4c1d95_100%)] text-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="order-2 relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/20 bg-white/10 lg:order-none">
            <Image
              src="/utility-bills/dth/real/family.jpg"
              alt="Mother and children choosing a television channel at home"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-200">
              <Tv size={14} aria-hidden="true" />
              Home Television &amp; DTH
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
              DTH Recharge for Your Home Entertainment
            </h2>
            <p className="mt-3 text-sm leading-7 text-violet-100/90 sm:text-base">
              Renew supported DTH subscriptions using your Subscriber ID or Viewing Card number. Review your operator, pack amount and validity before making a payment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/recharge-history"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0C3D4C] transition hover:bg-sky-50"
              >
                <ReceiptText size={14} aria-hidden="true" />
                Check Recharge History
              </Link>
              <a
                href="#dth-packs"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore Channel Packs
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Channel pack explorer */}
      <section
        id="dth-packs"
        className="scroll-mt-28 rounded-[28px] border border-violet-100 bg-white p-6 shadow-sm sm:p-10"
      >
        <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
          Explore Channel Packs &amp; Validity
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
          Compare common pack types before choosing an available recharge amount with your operator.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {dthPacks.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={packIdx === idx}
              aria-controls="dth-pack-panel"
              onClick={() => setPackIdx(idx)}
              className={`min-h-[48px] rounded-xl border px-3 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#026381] ${
                packIdx === idx
                  ? "border-[#4c1d95] bg-[#4c1d95] text-white"
                  : "border-violet-100 bg-violet-50 text-[#4c1d95] hover:bg-violet-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          id="dth-pack-panel"
          aria-live="polite"
          className="mt-6 grid items-stretch gap-6 lg:grid-cols-2"
        >
          <div className="flex flex-col justify-center rounded-2xl bg-[#f5f2fa] p-6 sm:p-8">
            <Layers size={25} className="text-[#4c1d95]" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">
              {pack.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {pack.desc}
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f4f6f8]">
            <Image
              key={pack.id}
              src={dthPhotos[pack.id].src}
              alt={dthPhotos[pack.id].alt}
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className={pack.id === "ncf" ? "object-contain p-3" : "object-cover"}
            />
          </div>
        </div>
      </section>

      {/* 3. SD vs HD vs 4K Set-Top Box Comparison */}
      <section className="overflow-hidden rounded-[28px] border border-violet-100 bg-white shadow-sm">
        <div className="bg-[#0C3D4C] px-6 py-6 text-white sm:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
            Hardware Compatibility
          </p>
          <h2 className="mt-1 text-2xl font-extrabold">Compare SD, HD &amp; 4K Set-Top Boxes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-violet-50 text-xs uppercase tracking-wider text-[#0C3D4C]">
              <tr>
                <th className="px-6 py-3.5 font-bold">Aspect</th>
                <th className="px-6 py-3.5 font-bold">Standard (SD)</th>
                <th className="px-6 py-3.5 font-bold">High Definition (HD)</th>
                <th className="px-6 py-3.5 font-bold">4K-capable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-violet-100">
              {setTopRows.map(([aspect, sd, hd, hybrid]) => (
                <tr key={aspect} className="hover:bg-violet-50/40">
                  <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">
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
      <section className="grid items-center gap-8 rounded-[28px] border border-violet-100 bg-[#edf6f8] p-6 sm:p-10 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-violet-800">
            <Search size={18} aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
              Account Lookup &amp; Activation
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            Keep Your TV Powered On After Recharging
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            After a successful payment, follow your operator instructions for refreshing channels. If the channels remain unavailable, check your account status and contact the operator.
          </p>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {[
              "Find your Subscriber or VC ID in your operator app or account information.",
              "Do not use the hardware warranty serial number for recharges.",
              "Review available balance and validity in your operator account.",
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
            src="/utility-bills/dth/real/satellite.jpg"
            alt="Satellite dish mounted on a building against a blue sky"
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]"
          />
        </div>
      </section>

      {/* 5. 4-Step DTH Recharge Flow */}
      <section className="rounded-[28px] border border-violet-100 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-violet-700">
          Quick Steps
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C]">
          How to Recharge Your DTH Connection
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [SatelliteDish, "Select DTH Operator", "Choose your current DTH operator from the available list."],
            [Search, "Enter Subscriber / VC ID", "Confirm your ID from the TV info screen or operator app."],
            [Sparkles, "Choose Pack Amount", "Check the current payable amount for your selected pack."],
            [RefreshCw, "Confirm & Check Status", "Complete the payment and keep the available reference number."],
          ].map(([Icon, title, desc]) => (
            <article
              key={title}
              className="rounded-2xl border border-violet-100 bg-violet-50/40 p-5"
            >
              <Icon size={20} className="text-violet-700" aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Safety & Billing Note */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-violet-200 bg-violet-50 p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldCheck size={22} className="mt-0.5 shrink-0 text-violet-800" aria-hidden="true" />
          <div>
            <h3 className="text-base font-extrabold text-[#0C3D4C]">
              Verify Subscriber ID Before Confirming
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Match your Subscriber or VC ID with the registered account before completing payment.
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
          DTH Support
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#0C3D4C]">
          Frequently Asked Questions
        </h2>
        <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
          {dthFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-violet-100 bg-violet-50/40 px-5 py-4 open:border-violet-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#0C3D4C]">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-violet-700 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
