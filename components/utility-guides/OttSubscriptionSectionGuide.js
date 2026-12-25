"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  Film,
  Music,
  ReceiptText,
  Sparkles,
  Tv,
} from "lucide-react";

const ottFaqs = [
  [
    "How quickly is my OTT subscription activated?",
    "Most OTT plans and digital voucher codes are delivered and activated immediately after payment confirmation.",
  ],
  [
    "Can I renew an existing OTT plan without losing my watchlist?",
    "Yes. Enter the same registered mobile number or email address linked to your streaming account to extend validity seamlessly.",
  ],
  [
    "What is the difference between direct plan renewal and a voucher code?",
    "Direct renewals apply validity straight to your registered mobile/email, while voucher codes are redeemed inside the streaming app's Redeem section.",
  ],
  [
    "Where can I view my past OTT subscription payments?",
    "Open Recharge / Bill History in your finUnique account to view dates, platforms, and transaction reference numbers.",
  ],
];

export default function OttSubscriptionSectionGuide() {
  return (
    <div className="mt-12 space-y-10">
      {/* 1. Cinema Dark-Slate & Magenta OTT Hero */}
      <section className="overflow-hidden rounded-[28px] border border-fuchsia-900/40 bg-[#18181b] text-white shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 shadow-lg">
            <Image
              src="/bill-payments/custom/ott-living-room.jpg"
              alt="Couple relaxing in a modern Indian living room watching a smart TV streaming service"
              fill
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/15 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-fuchsia-300">
              <Tv size={14} aria-hidden="true" />
              Streaming &amp; Entertainment
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
              Instant OTT Subscriptions &amp; Streaming Renewals
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-300 sm:text-base">
              Subscribe to or renew video, live sports, and music streaming plans in seconds—keeping
              your watchlist, downloads, and family profiles active without interruption.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/service-payment/recharge-history"
                className="inline-flex items-center gap-2 rounded-xl bg-fuchsia-500 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-fuchsia-400"
              >
                <ReceiptText size={14} aria-hidden="true" />
                View Subscription History
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
              >
                Support
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Supported Categories */}
      <section className="grid gap-5 md:grid-cols-3">
        {[
          {
            icon: Film,
            title: "Movies & Web Series",
            text: "Renew Netflix, Amazon Prime Video, Disney+ Hotstar, SonyLIV, ZEE5, and JioCinema plans.",
          },
          {
            icon: Music,
            title: "Ad-Free Music & Podcasts",
            text: "Keep Spotify Premium and YouTube Premium active for offline listening and family plans.",
          },
          {
            icon: Sparkles,
            title: "Instant Code or Direct Top-Up",
            text: "Receive voucher PINs or direct account validity extensions right after checkout.",
          },
        ].map(({ icon: Icon, title, text }) => (
          <article
            key={title}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
          >
            <Icon size={20} className="text-fuchsia-600" aria-hidden="true" />
            <h3 className="mt-3 text-base font-extrabold text-zinc-900">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </article>
        ))}
      </section>

      {/* 3. Frequently Asked Questions */}
      <section className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-fuchsia-600">
          Helpful Answers ({ottFaqs.length})
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-zinc-900">
          OTT Subscription Frequently Asked Questions
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {ottFaqs.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-4 open:border-fuchsia-300 open:bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-zinc-900">
                <span>{q}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-fuchsia-600 transition-transform group-open:rotate-180"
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
