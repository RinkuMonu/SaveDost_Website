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

const ottPlatforms = [
  "Netflix",
  "Amazon Prime Video",
  "Disney+ Hotstar",
  "SonyLIV",
  "ZEE5",
  "JioCinema Premium",
  "Spotify Premium",
  "YouTube Premium",
];

const planChecks = [
  {
    tag: "Simultaneous Play",
    title: "Device & Screen Limits",
    text: "Entry plans often limit viewing to 1 mobile screen, while standard/premium tiers allow 2–4 simultaneous TV, laptop, or phone streams.",
  },
  {
    tag: "Video Quality",
    title: "Resolution (HD vs 4K HDR)",
    text: "Match your plan to your TV—paying for 4K Ultra HD only adds value on compatible 4K TVs with stable 25 Mbps+ broadband.",
  },
  {
    tag: "Experience",
    title: "Ad-Supported vs Ad-Free",
    text: "Lower-priced tiers may include ads during movies, shows, or live sports; check whether offline downloads are included.",
  },
  {
    tag: "Save Double Pay",
    title: "Telecom & Broadband Bundles",
    text: "Before renewing separately, check if your existing mobile, DTH, or fiber broadband plan already includes that OTT app.",
  },
];

const comparisonRows = [
  ["Effective monthly price", "Highest", "Moderate", "Usually lowest"],
  ["Flexibility to pause or switch", "High (cancel anytime)", "Moderate", "Low (paid upfront)"],
  ["Renewal tracking effort", "Every 30 days", "Every 3 months", "Once a year"],
  ["Best suited for", "Short series or one-month binges", "Cricket/sports seasons", "Everyday family streaming"],
];

const renewalSteps = [
  {
    step: "01",
    title: "Choose the Streaming Platform",
    text: "Pick the supported OTT service you wish to purchase or renew from the list.",
  },
  {
    step: "02",
    title: "Enter Registered Mobile / Email",
    text: "Provide the exact mobile number, email, or customer ID linked to your streaming account so validity attaches cleanly.",
  },
  {
    step: "03",
    title: "Confirm Plan Tier & Amount",
    text: "Verify resolution, screen count, validity period, and whether the plan is ad-supported before confirming.",
  },
  {
    step: "04",
    title: "Verify Activation Inside the App",
    text: "Log out and back into the streaming app if renewed benefits don't show instantly, and save the payment reference.",
  },
];

const smartTips = [
  "Audit your active OTT apps every quarter—pausing platforms you haven't opened in 30 days easily cuts recurring spend.",
  "Double-check whether auto-renew (UPI AutoPay or card mandate) is active on another app so you don't pay twice for the same cycle.",
  "Check account-sharing rules: several streaming platforms now restrict simultaneous streams to devices in the same household.",
  "For live sports tournaments, compare standalone sports passes against full entertainment bundles before upgrading.",
  "Always keep the receipt and verify that your email/phone matches your existing profile—especially on email-based logins.",
  "Use strong, unique passwords and log out of hotel or shared smart TVs after travelling.",
];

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
    "What payment methods are accepted?",
    "You can pay using UPI, debit/credit cards, netbanking, or your finUnique wallet.",
  ],
  [
    "Are there any cashback or bundle deals?",
    "Check the Offers & Deals section above for eligible first-time user discounts and bank promotions.",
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

      {/* 2. Supported OTT Platforms */}
      <section className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-fuchsia-600">
          finUnique Entertainment &amp; OTT
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-zinc-900">
          Supported Streaming &amp; Music Platforms
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Renew or purchase eligible subscriptions across India&apos;s popular video, sports, and
          music platforms in one place.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ottPlatforms.map((platform) => (
            <div
              key={platform}
              className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-sm font-bold text-zinc-900"
            >
              {platform}
            </div>
          ))}
        </div>
      </section>

      {/* 3. Supported Categories */}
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

      {/* 4. What to Check Before Choosing an OTT Plan */}
      <section className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-fuchsia-600">
          Plan Comparison Guide
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-zinc-900">
          What to Check Before Choosing an OTT Plan
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {planChecks.map((card) => (
            <article
              key={card.title}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5"
            >
              <span className="inline-block rounded-full bg-fuchsia-100 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-fuchsia-800">
                {card.tag}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-zinc-900">{card.title}</h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-600">{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Monthly vs Quarterly vs Annual Comparison */}
      <section className="overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-sm">
        <div className="bg-[#18181b] px-6 py-6 text-white sm:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-fuchsia-300">
            Billing Cycles
          </p>
          <h2 className="mt-1 text-2xl font-extrabold">
            Monthly vs Quarterly vs Annual OTT Subscriptions
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-zinc-100 text-xs uppercase tracking-wider text-zinc-800">
              <tr>
                <th className="px-6 py-3.5 font-bold">Factor</th>
                <th className="px-6 py-3.5 font-bold">Monthly Plan</th>
                <th className="px-6 py-3.5 font-bold">Quarterly Plan</th>
                <th className="px-6 py-3.5 font-bold">Annual Plan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {comparisonRows.map(([factor, monthly, quarterly, annual]) => (
                <tr key={factor} className="hover:bg-zinc-50">
                  <th scope="row" className="px-6 py-4 font-bold text-zinc-900">
                    {factor}
                  </th>
                  <td className="px-6 py-4 text-slate-600">{monthly}</td>
                  <td className="px-6 py-4 text-slate-600">{quarterly}</td>
                  <td className="px-6 py-4 text-slate-600">{annual}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. 4-Step Renewal Process + Tips */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-fuchsia-600">
            Step-by-Step
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-zinc-900">
            How to Pay or Renew an OTT Subscription
          </h2>
          <ol className="mt-5 space-y-3">
            {renewalSteps.map((item) => (
              <li
                key={item.step}
                className="flex gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#18181b] text-xs font-black text-fuchsia-300">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-zinc-900">{item.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-fuchsia-600">
            Best Practices
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-zinc-900">
            Smart Subscription Management Tips
          </h2>
          <ul className="mt-5 space-y-2.5">
            {smartTips.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-xs leading-5 text-slate-700"
              >
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-fuchsia-600"
                  aria-hidden="true"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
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
