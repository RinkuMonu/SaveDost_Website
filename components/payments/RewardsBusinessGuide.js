"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Gift, Star, Ticket, CheckCircle2,
  ShieldCheck, Smartphone, Clock, FileText
} from "lucide-react";
import PaymentAppModal from "./PaymentAppModal";
import styles from "./RewardsBusinessGuide.module.css";

const rewardTypes = [
  {
    name: "Cashback",
    icon: Gift,
    title: "Understand Eligible Cashback",
    text: "Cashback is a promotional benefit that may be available on qualifying transactions. The amount, credit method and applicable restrictions depend on the individual offer. Review the latest conditions rather than assuming every payment qualifies.",
    points: [
      "Check the eligible transaction category.",
      "Review minimum payment requirements, if applicable.",
      "Understand the credit and refund conditions."
    ]
  },
  {
    name: "Reward Points",
    icon: Star,
    title: "Understand Your Reward Points",
    text: "Reward points may be earned through eligible activities under an applicable rewards programme. Check how points are calculated, whether a redemption threshold applies and when the points can be used.",
    points: [
      "Review the qualifying activities.",
      "Check applicable redemption rules.",
      "Review point validity and expiry."
    ]
  },
  {
    name: "Offer Vouchers",
    icon: Ticket,
    title: "Use Promotional Vouchers Carefully",
    text: "A promotional voucher may provide a benefit on a specific eligible purchase. Check where the voucher can be used, whether restrictions apply and how long the offer remains valid before making the purchase.",
    points: [
      "Verify the eligible purchase category.",
      "Check the applicable voucher terms.",
      "Review validity and usage restrictions."
    ]
  }
];

const articles = [
  {
    title: "How Rewards Can Fit Your Everyday Payments",
    text: "Rewards can add value to purchases or payments you already intend to make. Before paying an electricity bill, completing a recharge or using another eligible service, review whether an active offer applies. Avoid spending more than planned simply to qualify for a promotional benefit."
  },
  {
    title: "Understand Offer Eligibility Before Paying",
    text: "An offer may apply only to specific services, users, payment methods or transaction amounts. Review the complete conditions before proceeding. A successful payment does not automatically establish eligibility for a promotional reward."
  },
  {
    title: "Keep Track of Reward Validity",
    text: "Different promotions may have separate campaign dates and redemption periods. Check the applicable validity information and keep track of rewards you intend to use. Expiry and extension rules depend on the individual offer."
  },
  {
    title: "Understand Refunds and Reward Adjustments",
    text: "When an eligible order is cancelled or refunded, the associated promotional benefit may be adjusted or withdrawn according to the applicable terms. Review both the underlying transaction and reward information before raising an enquiry."
  },
  {
    title: "What to Do When a Reward Is Missing",
    text: "Compare the completed transaction with the original offer requirements. Keep the available transaction reference, offer name and relevant date. If the reward remains unresolved after the stated review period, contact authorised support."
  },
  {
    title: "Recognise Unauthorised Reward Messages",
    text: "Be cautious of unfamiliar messages asking you to pay a verification fee, share a password or provide an OTP to receive a reward. Review genuine campaigns through authorised channels and avoid disclosing confidential financial credentials."
  }
];

const checks = [
  "Review the current offer terms.",
  "Confirm that the planned transaction is eligible.",
  "Check applicable validity and restrictions.",
  "Understand reward credit and redemption conditions.",
  "Keep the relevant transaction reference."
];

/*
const questions = [
  [
    "Does every FinUnique payment earn a reward?",
    "No. Rewards depend on available offers and the applicable eligibility conditions."
  ],
  [
    "How do I know if a cashback offer applies to me?",
    "Review the current offer terms, qualifying services, account eligibility and payment conditions."
  ],
  [
    "Are reward points the same as money?",
    "Not necessarily. Points are programme-specific benefits and may be used only according to applicable redemption terms."
  ],
  [
    "Can reward points be transferred to another person?",
    "Check whether the particular rewards programme supports transfers. Do not assume that all rewards are transferable."
  ],
  [
    "What happens if an offer expires?",
    "An expired offer may no longer be available for use. Review the validity and any applicable extension terms."
  ],
  [
    "Can I combine multiple promotional offers?",
    "Offer combinations depend on individual campaign conditions. Review the applicable restrictions before paying."
  ],
  [
    "What happens if my qualifying payment is refunded?",
    "Associated rewards may be adjusted according to the applicable refund and promotional terms."
  ],
  [
    "What should I do if an eligible reward appears missing?",
    "Review the offer requirements and stated processing period, then contact authorised support with your transaction reference."
  ]
];
*/

export default function RewardsBusinessGuide() {
  const pathname = usePathname();
  const [active, setActive] = useState(0);
  const [checked, setChecked] = useState([]);
  const [qrOpen, setQrOpen] = useState(false);

  if (
    pathname !== "/rewards" &&
    pathname !== "/rewards/"
  ) return null;

  const selected = rewardTypes[active];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">

      <div className="overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-sm">

        <section className="bg-[#eef8fa] px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Discover How Digital Payment Rewards Work
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            Understand different reward types, explore their
            applicable conditions and make informed decisions
            about the offers you choose to use.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">

            {rewardTypes.map(({ name, icon: Icon }, index) => (
              <button
                key={name}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-4 text-sm font-bold transition-colors ${
                  active === index
                    ? "border-[#026381] bg-[#026381] text-white"
                    : "border-[#d9e9ec] bg-white text-[#0C3D4C] hover:bg-[#dff3f7]"
                }`}
              >
                <Icon size={21} aria-hidden="true" />
                {name}
              </button>
            ))}

          </div>

          <div
            key={selected.name}
            aria-live="polite"
            className={`${styles.fadeIn} mt-6 grid gap-6 rounded-2xl border border-[#d9e9ec] bg-white p-6 lg:grid-cols-2`}
          >

            <div>

              <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                {selected.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                {selected.text}
              </p>

            </div>

            <div className="rounded-xl bg-[#f1f8fa] p-5">

              <h4 className="font-bold text-[#0C3D4C]">
                Things to check
              </h4>

              <ul className="mt-4 space-y-4">

                {selected.points.map(point => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-6 text-slate-600">

                    <CheckCircle2 size={18} className="shrink-0 text-green-600" />

                    {point}

                  </li>
                ))}

              </ul>

            </div>

          </div>

        </section>

        <section className="bg-[#0C3D4C] px-6 py-12 text-white sm:px-10 lg:px-14">

          <div className="grid items-center gap-7 lg:grid-cols-2">

            <div>

              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Explore Rewards in the FinUnique App
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/80">
                Download the application to explore available services
                and check whether any current rewards or offers apply
                to your account.
              </p>

              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-[#0C3D4C]"
              >
                <Smartphone size={20} />
                Download FinUnique App
              </button>

            </div>

            <div className="grid gap-3 sm:grid-cols-3">

              {[
                { icon: Gift, label: "Check Offers" },
                { icon: Star, label: "Review Eligibility" },
                { icon: Ticket, label: "Explore Rewards" }
              ].map(({ icon: Icon, label }, index) => (
                <div
                  key={label}
                  className={`${styles.rewardIcon} rounded-2xl border border-white/15 bg-white/10 p-5 text-center`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >

                  <Icon size={30} className="mx-auto text-[#9de4ef]" />

                  <p className="mt-4 text-sm font-semibold">{label}</p>

                </div>
              ))}

            </div>

          </div>

        </section>

        <section className="px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            A Practical Guide to Rewards and Offers
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-2">

            {articles.map(item => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#d9e9ec] bg-[#f7fbfc] p-6 transition-all motion-safe:hover:-translate-y-1 hover:shadow-md"
              >

                <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>

              </article>
            ))}

          </div>

        </section>

        <section className="grid items-start gap-8 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-14">

          <div>

            <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
              Interactive Reward Eligibility Checklist
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Review these details before participating in a
              promotional offer.
            </p>

            <p className="mt-5 font-bold text-[#026381]" aria-live="polite">
              {checked.length} of {checks.length} completed
            </p>

            <div
              role="progressbar"
              aria-label="Reward eligibility checklist progress"
              aria-valuemin={0}
              aria-valuemax={checks.length}
              aria-valuenow={checked.length}
              className="mt-3 h-3 overflow-hidden rounded-full bg-[#d9e9ec]"
            >
              <div
                className="h-full rounded-full bg-[#026381] transition-all"
                style={{ width: `${checked.length / checks.length * 100}%` }}
              />
            </div>

            <p className="mt-4 text-xs leading-6 text-slate-600">
              Completing this checklist does not guarantee eligibility
              or credit any reward.
            </p>

          </div>

          <div className="rounded-2xl border border-[#d9e9ec] bg-white p-6">

            {checks.map((item, index) => (
              <label key={item} className="flex cursor-pointer items-start gap-3 border-b border-slate-200 py-4 text-sm leading-6 text-slate-700">

                <input
                  type="checkbox"
                  checked={checked.includes(index)}
                  onChange={event => {
                    const isChecked = event.target.checked;
                    setChecked(previous => isChecked
                      ? [...previous, index]
                      : previous.filter(value => value !== index));
                  }}
                  className="mt-1 h-4 w-4 accent-[#026381]"
                />

                {item}

              </label>
            ))}

            <button
              type="button"
              onClick={() => setChecked([])}
              className="mt-5 rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white"
            >
              Reset Checklist
            </button>

          </div>

        </section>

        <section className="px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            Need Help With a Reward?
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">

            {[
              {
                icon: FileText,
                title: "Review Offer Conditions",
                text: "Check whether your transaction meets the relevant campaign requirements."
              },
              {
                icon: Clock,
                title: "Check Processing Terms",
                text: "Review the stated reward confirmation or processing period before raising a query."
              },
              {
                icon: ShieldCheck,
                title: "Contact Authorised Support",
                text: "Keep the available transaction reference and relevant offer information ready."
              }
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-[#d9e9ec] bg-[#f7fbfc] p-6">

                <Icon size={26} className="text-[#026381]" />

                <h3 className="mt-4 font-extrabold text-[#0C3D4C]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {text}
                </p>

              </article>
            ))}

          </div>

          <Link
            href="/contact"
            className="mt-6 inline-block rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white"
          >
            Contact Rewards Support
          </Link>

        </section>

        {/*
        <section className="border-t border-[#d9e9ec] bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14">

          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            Frequently Asked Questions About Rewards
          </h2>

          <div className="mt-6 space-y-3">

            {questions.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-[#d9e9ec] bg-white p-5">

                <summary className="cursor-pointer text-sm font-bold text-[#0C3D4C]">
                  {question}
                </summary>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {answer}
                </p>

              </details>
            ))}

          </div>

        </section>
        */}

      </div>

      <PaymentAppModal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        service="Rewards"
      />

    </section>
  );
}
