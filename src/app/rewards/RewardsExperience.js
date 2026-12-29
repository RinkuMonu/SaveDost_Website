"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Gift, Wallet, Ticket, Star, Smartphone,
  CalendarDays, ArrowRight, ChevronDown,
  ShieldCheck, Clock, Download, CheckCircle2,
  ReceiptText, RefreshCcw
} from "lucide-react";

import PaymentAppModal from "../../../components/payments/PaymentAppModal";

const rewards = [
  {
    id: "cashback",
    title: "Cashback",
    icon: Wallet,
    description: "Understand cashback benefits associated with eligible payments and promotional campaigns.",
    detail: "Cashback is a promotional benefit that may be issued after a qualifying transaction. Its amount, credit method and availability depend on the individual offer conditions.",
    terms: [
      "Eligible transaction category",
      "Minimum purchase or payment amount",
      "Maximum applicable cashback",
      "Expected credit method and conditions"
    ],
    advice: "Review the complete offer conditions before paying. Do not assume that every successful transaction earns cashback."
  },
  {
    id: "points",
    title: "Reward Points",
    icon: Star,
    description: "Learn how eligible points may be accumulated and redeemed.",
    detail: "Reward points are units associated with a participating reward programme. Their redemption options and monetary value may differ depending on programme rules.",
    terms: [
      "Qualifying activities",
      "Points earning conditions",
      "Available redemption options",
      "Point validity and expiry"
    ],
    advice: "Check the redemption terms before assuming that reward points have a fixed cash value."
  },
  {
    id: "vouchers",
    title: "Offer Vouchers",
    icon: Ticket,
    description: "Explore the conditions attached to promotional vouchers and discounts.",
    detail: "An eligible voucher may provide access to a discount or promotional benefit when its individual conditions are satisfied.",
    terms: [
      "Participating merchant or category",
      "Minimum transaction conditions",
      "Usage and redemption restrictions",
      "Voucher expiry date"
    ],
    advice: "Confirm the voucher is still valid and applicable to your intended purchase before completing the transaction."
  }
];

const statuses = {
  pending: {
    title: "Reward pending",
    text: "The reward may still be undergoing the applicable eligibility or transaction review.",
    action: "Check the campaign conditions and any stated processing period before contacting support."
  },
  credited: {
    title: "Reward credited",
    text: "The provider has recorded the applicable reward according to its programme conditions.",
    action: "Review the credited benefit, available redemption methods and validity information."
  },
  redeemed: {
    title: "Reward redeemed",
    text: "The reward has been applied or exchanged according to the relevant programme rules.",
    action: "Retain the redemption reference where available."
  },
  expired: {
    title: "Reward expired",
    text: "The stated validity period may have ended.",
    action: "Review the individual reward terms to understand whether any further action is available."
  },
  reversed: {
    title: "Reward reversed or adjusted",
    text: "A reward may be adjusted when the underlying transaction is refunded, cancelled or found ineligible.",
    action: "Compare the original offer conditions and transaction outcome before requesting assistance."
  }
};

const faqs = [
  [
    "Does every FinUnique payment qualify for rewards?",
    "No. Reward eligibility depends on the availability and conditions of the individual offer or programme."
  ],
  [
    "What is the difference between cashback and reward points?",
    "Cashback is a promotional monetary benefit, while reward points are programme units that may be redeemed according to specific rules."
  ],
  [
    "Where can I find available rewards?",
    "Review the eligible offers and reward information available through the official FinUnique app."
  ],
  [
    "Can I combine multiple promotional offers?",
    "Offer combinations depend on the individual campaign conditions. Check whether multiple benefits can be applied to the same transaction."
  ],
  [
    "Can reward points expire?",
    "Some reward programmes have validity periods. Review the expiry and redemption conditions associated with your available reward."
  ],
  [
    "What happens to rewards after a refund?",
    "A refund or cancellation may affect reward eligibility according to the original promotional terms."
  ],
  [
    "What should I do if an expected reward is missing?",
    "Review the qualifying transaction, campaign conditions and applicable processing period. Contact support with the relevant reference if assistance is required."
  ],
  [
    "Does the calendar reminder activate an offer?",
    "No. It creates a calendar event for a date you enter. It does not activate, redeem or extend any reward."
  ]
];

export default function RewardsExperience() {
  const [selected, setSelected] = useState("cashback");
  const [status, setStatus] = useState("pending");
  const [expiry, setExpiry] = useState("");
  const [notice, setNotice] = useState("");
  const [downloadOpen, setDownloadOpen] = useState(false);

  const activeReward = rewards.find(item => item.id === selected);

  const activeStatus = statuses[status];

  function selectReward(id) {
    setSelected(id);

    document.getElementById("reward-details")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start"
    });
  }

  function downloadReminder() {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(expiry)) {
      setNotice("Please choose a valid reward expiry date.");
      return;
    }

    const date = new Date(expiry + "T00:00:00Z");

    if (
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== expiry
    ) {
      setNotice("Please choose a valid date.");
      return;
    }

    const now = new Date();

    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0")
    ].join("-");

    if (expiry < today) {
      setNotice("Please select today's date or a future date.");
      return;
    }

    const endDate = new Date(date);
    endDate.setUTCDate(endDate.getUTCDate() + 1);

    const start = expiry.replace(/-/g, "");

    const end = endDate
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, "");

    const stamp = new Date()
      .toISOString()
      .replace(/[-:]/g, "")
      .split(".")[0] + "Z";

    const calendar = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//FinUnique//Reward Reminder//EN",
      "BEGIN:VEVENT",
      `UID:${Date.now()}@finuniques.in`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      "SUMMARY:Review reward expiry",
      "DESCRIPTION:Review your actual reward terms and validity.",
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      "DESCRIPTION:Review your reward validity",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
      ""
    ].join("\r\n");

    try {
      const blob = new Blob([calendar], {
        type: "text/calendar;charset=utf-8"
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "finunique-reward-reminder.ics";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      setNotice(
        "Calendar file download started. Open or import it into your calendar."
      );
    } catch {
      setNotice("Unable to download the reminder. Please try again.");
    }
  }

  return (
    <main className="bg-white text-[#0C3D4C]">

      {/* Unique rewards hero */}
      <section className="bg-[#eff8fa]">

        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12 lg:py-20">

          <div className="mx-auto max-w-4xl text-center">

            <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
              Make More of Your Eligible Rewards
            </h1>

            <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-600">
              Discover how cashback, reward points and promotional
              vouchers work. Understand eligibility, review offer
              conditions and make informed decisions before your
              everyday payments.
            </p>

            <button type="button"
              onClick={() => setDownloadOpen(true)}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#086780] px-7 py-4 font-bold text-white hover:bg-[#0C3D4C]">

              <Smartphone size={20}/>
              Explore Rewards in the App
            </button>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.3fr]">

            <div className="group relative overflow-hidden rounded-[30px]">

              <Image
                src="/rewards/shopping-rewards-real.jpg"
                alt="Woman checking her smartphone while shopping in a supermarket"
                width={800}
                height={1200}
                priority
                className="h-[380px] w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 lg:h-full lg:max-h-[520px]"/>

              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-5 shadow">

                <p className="font-extrabold">
                  Review offers before everyday purchases.
                </p>
              </div>
            </div>

            <div className="grid gap-4">

              {rewards.map(({id, title, icon: Icon, description}) => (

                <button
                  key={id}
                  type="button"
                  aria-pressed={selected === id}
                  onClick={() => selectReward(id)}
                  className={`flex items-center gap-5 rounded-3xl border p-6 text-left transition-all motion-safe:hover:-translate-y-1 hover:shadow-md ${
                    selected === id
                      ? "border-[#9acbd4] bg-[#dff1f4]"
                      : "border-[#dcebee] bg-white"
                  }`}>

                  <span className="rounded-2xl bg-white p-4">
                    <Icon size={32} className="text-[#0789a6]"/>
                  </span>

                  <span className="flex-1">

                    <span className="block text-xl font-extrabold">
                      {title}
                    </span>

                    <span className="mt-2 block text-sm leading-7 text-slate-600">
                      {description}
                    </span>
                  </span>

                  <ArrowRight size={20}
                    className="shrink-0 text-[#0789a6]"/>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive reward type explorer */}
      <section id="reward-details"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 py-16 lg:px-12">

        <h2 className="text-3xl font-extrabold">
          Understand {activeReward.title}
        </h2>

        <div className="mt-7 grid gap-7 lg:grid-cols-[1fr_1.1fr]">

          <div className="rounded-3xl border border-[#dcebee] p-8">

            <h3 className="text-xl font-extrabold">
              How it works
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              {activeReward.detail}
            </p>

            <div className="mt-6 rounded-xl bg-[#edf7f9] p-5">

              <p className="text-sm leading-7">
                {activeReward.advice}
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#0C3D4C] p-8 text-white">

            <h3 className="text-xl font-extrabold">
              Conditions to review
            </h3>

            <ul className="mt-6 grid gap-5">

              {activeReward.terms.map(text => (

                <li key={text}
                  className="flex items-start gap-3 text-sm leading-7">

                  <CheckCircle2 size={21}
                    className="mt-1 shrink-0 text-[#9ce1da]"/>

                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Reward eligibility guidance */}
      <section className="border-y border-[#dcebee] bg-[#f4fafb]">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <h2 className="text-3xl font-extrabold">
            Read the Offer Before You Pay
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            Promotional offers may apply only to selected transaction
            categories, payment methods, accounts or participating
            merchants. Reviewing the complete conditions helps prevent
            misunderstandings about expected benefits.
          </p>

          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {[
              [
                ReceiptText,
                "Qualifying transactions",
                "Check whether the intended payment belongs to the categories covered by the offer."
              ],
              [
                Wallet,
                "Minimum spend",
                "Review the applicable purchase or payment amount required to qualify."
              ],
              [
                Gift,
                "Benefit restrictions",
                "Understand reward limits, eligible accounts and any restrictions on repeated usage."
              ],
              [
                Clock,
                "Campaign validity",
                "Check the stated offer dates and complete eligible activity within the applicable period."
              ]
            ].map(([Icon, title, text]) => (

              <article key={title}
                className="border-l-2 border-[#97cbd5] pl-5">

                <Icon size={29} className="text-[#0789a6]"/>

                <h3 className="mt-4 font-extrabold">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Unique calendar reminder tool */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <div className="grid items-center gap-8 rounded-[32px] bg-[#0C3D4C] p-7 text-white lg:grid-cols-2 lg:p-12">

          <div>

            <CalendarDays size={40}
              className="text-[#9ee0e8]"/>

            <h2 className="mt-5 text-3xl font-extrabold">
              Remember Your Reward Expiry Date
            </h2>

            <p className="mt-5 leading-8 text-slate-200">
              If an eligible reward or voucher has a stated expiry
              date, use this tool to create a calendar reminder
              for that date.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-300">
              Enter the actual date from your reward terms.
              The calendar event does not change the offer validity.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 text-[#0C3D4C]">

            <label htmlFor="reward-expiry"
              className="font-extrabold">
              Reward expiry date
            </label>

            <input
              id="reward-expiry"
              type="date"
              value={expiry}
              onChange={event => {
                setExpiry(event.target.value);
                setNotice("");
              }}
              className="mt-3 w-full rounded-xl border border-[#dcebee] bg-[#f7fbfc] p-4 outline-[#0789a6]"/>

            <button
              type="button"
              onClick={downloadReminder}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#086780] px-5 py-4 font-bold text-white hover:bg-[#0C3D4C]">

              <Download size={20}/>
              Download Calendar Reminder
            </button>

            <p role="status"
              className="mt-4 text-sm leading-6 text-[#086780]">
              {notice}
            </p>

            <p className="mt-3 text-xs leading-6 text-slate-500">
              Import the downloaded file into your calendar.
              Reminder notifications depend on your calendar settings.
            </p>
          </div>
        </div>
      </section>

      {/* Original reward use cases */}
      <section className="bg-[#edf7f9]">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <h2 className="text-3xl font-extrabold">
            Rewards and Your Everyday Digital Payments
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-2">

            {[
              [
                "Recharge and utility bill payments",
                "When a relevant campaign is available, check whether your intended recharge or bill payment satisfies its specific offer requirements."
              ],
              [
                "Managing regular household spending",
                "Review eligible benefits alongside your normal planned expenses. Avoid making unnecessary purchases solely to qualify for a promotional reward."
              ],
              [
                "Using vouchers responsibly",
                "Choose vouchers relevant to purchases you actually intend to make. Review merchant restrictions, minimum spend and applicable redemption terms."
              ],
              [
                "Keeping track of promotional benefits",
                "Maintain the relevant payment or reward reference where available. Review pending benefits, completed redemptions and expiry information through official channels."
              ]
            ].map(([title, text]) => (

              <article key={title}
                className="rounded-2xl border border-[#dcebee] bg-white p-7">

                <h3 className="text-lg font-extrabold">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive status helper */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr]">

          <div>

            <h2 className="text-3xl font-extrabold">
              What Does Your Reward Status Mean?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Select a common reward status to understand
              the appropriate next step. Exact status labels
              may differ depending on the programme.
            </p>

            <label htmlFor="reward-status"
              className="mt-7 block text-sm font-bold">
              Choose a reward status
            </label>

            <select
              id="reward-status"
              value={status}
              onChange={event => setStatus(event.target.value)}
              className="mt-3 w-full rounded-xl border border-[#cfe3e8] bg-white p-4 font-medium">

              <option value="pending">Pending</option>
              <option value="credited">Credited</option>
              <option value="redeemed">Redeemed</option>
              <option value="expired">Expired</option>
              <option value="reversed">Reversed or adjusted</option>

            </select>
          </div>

          <div aria-live="polite"
            className="rounded-3xl border border-[#cce5ea] bg-[#f4fafb] p-8">

            <Gift size={34} className="text-[#0789a6]"/>

            <h3 className="mt-5 text-2xl font-extrabold">
              {activeStatus.title}
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              {activeStatus.text}
            </p>

            <div className="mt-5 rounded-xl bg-white p-5">

              <p className="font-bold">
                Suggested next step
              </p>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                {activeStatus.action}
              </p>
            </div>

            <Link href="/contact"
              className="mt-6 inline-flex items-center gap-2 font-bold text-[#086780]">

              Contact Support <ArrowRight size={18}/>
            </Link>
          </div>
        </div>
      </section>

      {/* Refund and reward changes */}
      <section className="border-y border-[#dcebee] bg-[#f4fafb]">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-2 lg:px-12">

          <article>

            <RefreshCcw size={30} className="text-[#0789a6]"/>

            <h2 className="mt-4 text-2xl font-extrabold">
              Refunds and Reward Adjustments
            </h2>

            <p className="mt-4 leading-8 text-slate-600">
              A cancelled or refunded payment may no longer meet the
              original promotional requirements. Depending on the
              campaign terms, an associated benefit may be adjusted
              or withdrawn.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Review the original payment and reward information
              before requesting clarification about an adjustment.
            </p>

            <Link href="/refund-policy"
              className="mt-5 inline-block font-bold text-[#086780]">
              View Refund Policy
            </Link>
          </article>

          <article>

            <ShieldCheck size={30} className="text-[#0789a6]"/>

            <h2 className="mt-4 text-2xl font-extrabold">
              Protect Yourself From Fake Reward Offers
            </h2>

            <ul className="mt-5 grid gap-4 text-sm leading-7 text-slate-600">

              {[
                "Avoid unfamiliar links promising unusually large rewards.",
                "Never disclose your OTP, UPI PIN or password to claim a reward.",
                "Review promotional information through authorised channels.",
                "Contact support if a reward message or request appears suspicious."
              ].map(text => (

                <li key={text}
                  className="flex items-start gap-3">

                  <CheckCircle2 size={19}
                    className="mt-1 shrink-0 text-[#0789a6]"/>

                  {text}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>


      {/* Understanding reward value */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.3fr]">

          <div>
            <Gift size={38} className="text-[#0789a6]"/>

            <h2 className="mt-5 text-3xl font-extrabold">
              Understanding the Actual Value of a Reward
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A promotional benefit should complement your planned
              spending rather than encourage unnecessary purchases.
              Consider the complete cost of a transaction alongside
              the conditions attached to its potential reward.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Different offers may provide different types of value.
              Choose benefits that are relevant to your actual needs
              and available redemption options.
            </p>
          </div>

          <div className="grid gap-4">

            {[
              [
                "Review the total transaction cost",
                "Consider the purchase amount and any applicable charges before evaluating a promotional benefit."
              ],
              [
                "Understand the usable reward value",
                "Check whether the benefit is received as cashback, a discount or points with specific redemption conditions."
              ],
              [
                "Consider alternative purchase options",
                "Compare the overall cost rather than choosing an offer solely because it advertises a reward."
              ],
              [
                "Avoid unnecessary additional spending",
                "Do not increase your purchase amount simply to reach an offer threshold unless the additional purchase is genuinely useful."
              ]
            ].map(([title, text]) => (

              <article key={title}
                className="rounded-2xl border border-[#dcebee] bg-[#f4fafb] p-6 transition motion-safe:hover:translate-x-1">

                <h3 className="flex items-center gap-3 font-extrabold">

                  <CheckCircle2 size={20}
                    className="shrink-0 text-[#0789a6]"/>

                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reward enquiry preparation */}
      <section className="border-y border-[#dcebee] bg-[#edf7f9]">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <h2 className="text-3xl font-extrabold">
            Preparing Information for a Reward Enquiry
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            If you need assistance with an eligible reward, keeping
            the relevant transaction and campaign information available
            can help explain your concern more clearly to support.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              [
                ReceiptText,
                "Transaction reference",
                "Keep the reference associated with the qualifying payment."
              ],
              [
                CalendarDays,
                "Transaction date",
                "Identify when the relevant payment or redemption took place."
              ],
              [
                Ticket,
                "Offer information",
                "Review the campaign name and conditions applicable to the transaction."
              ],
              [
                Clock,
                "Current reward status",
                "Note the latest reward information displayed by the authorised service."
              ]
            ].map(([Icon, title, text]) => (

              <article key={title}
                className="rounded-2xl border border-[#dcebee] bg-white p-6 transition motion-safe:hover:-translate-y-1 hover:shadow-md">

                <Icon size={29} className="text-[#0789a6]"/>

                <h3 className="mt-5 font-extrabold">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {text}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Single FAQ section */}
      <section className="mx-auto max-w-5xl bg-[#EEF4F8] px-6 py-16">

        <h2 className="text-3xl font-extrabold">
          Frequently Asked Questions About Rewards
        </h2>

        <div className="mt-8 divide-y divide-[#dcebee] border-y border-[#dcebee]">

          {faqs.map(([question, answer]) => (

            <details key={question} className="group py-5">

              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">

                {question}

                <ChevronDown size={20}
                  className="shrink-0 transition-transform group-open:rotate-180"/>
              </summary>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#0C3D4C] px-6 py-16 text-center text-white">

        <Gift size={42} className="mx-auto text-[#a4e1ea]"/>

        <h2 className="mt-5 text-3xl font-extrabold">
          Explore Available Rewards With FinUnique
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-200">
          Review available offers, eligibility and relevant
          redemption information through the official FinUnique app.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">

          <button
            type="button"
            onClick={() => setDownloadOpen(true)}
            className="rounded-xl bg-white px-7 py-4 font-bold text-[#0C3D4C] hover:bg-[#e5f5f7]">

            Download FinUnique App
          </button>

          <Link href="/contact"
            className="rounded-xl border border-white/40 px-7 py-4 font-bold hover:bg-white/10">
            Contact Support
          </Link>
        </div>
      </section>

      <PaymentAppModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        service="Rewards"
      />

    </main>
  );
}
