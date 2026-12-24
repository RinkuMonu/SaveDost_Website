"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  Gift,
  HeartHandshake,
  Lock,
  MailCheck,
  Plane,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tv,
  Utensils,
} from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Select Brand & Value",
    desc: "Choose from 100+ leading Indian retail, dining, travel, and entertainment brands and pick your preferred denomination.",
  },
  {
    step: "02",
    title: "Personalize & Pay",
    desc: "Add a custom occasion message for the recipient and pay securely via UPI, cards, net banking, or finUnique wallet.",
  },
  {
    step: "03",
    title: "Instant Digital Delivery",
    desc: "Receive the unique voucher code and PIN immediately in your finUnique account, email, or SMS.",
  },
  {
    step: "04",
    title: "Redeem Effortlessly",
    desc: "The recipient can apply the voucher code at checkout online or present it at participating brand outlets.",
  },
];

const categories = [
  {
    icon: ShoppingBag,
    title: "E-Commerce & Retail",
    examples: "Online marketplaces, electronics, home essentials",
    tag: "Most Popular",
  },
  {
    icon: Utensils,
    title: "Dining & Food Delivery",
    examples: "Restaurants, cafes, quick-commerce & food apps",
    tag: "Instant Joy",
  },
  {
    icon: Plane,
    title: "Travel & Hospitality",
    examples: "Flights, hotel stays, cab rides & holiday packages",
    tag: "Experiences",
  },
  {
    icon: Tv,
    title: "Entertainment & OTT",
    examples: "Streaming subscriptions, movie tickets & gaming",
    tag: "Digital",
  },
  {
    icon: Gift,
    title: "Fashion & Lifestyle",
    examples: "Apparel, footwear, jewellery & beauty brands",
    tag: "Festive Pick",
  },
  {
    icon: HeartHandshake,
    title: "Wellness & Groceries",
    examples: "Supermarkets, pharmacy & daily essentials",
    tag: "Everyday Use",
  },
];

const businessBenefits = [
  {
    icon: Building2,
    title: "Bulk & API Issuance",
    desc: "Send hundreds of branded vouchers in one go via dashboard or integrate finUnique REST APIs for automated rewards.",
  },
  {
    icon: FileCheck2,
    title: "GST-Compliant Invoicing",
    desc: "Get clean, reconciliation-ready transaction records and invoices for corporate gifting and employee recognition budgets.",
  },
  {
    icon: MailCheck,
    title: "Real-Time Delivery Tracking",
    desc: "Monitor voucher dispatch, delivery status, and order history from a single centralized view.",
  },
  {
    icon: CreditCard,
    title: "Zero Logistics & Inventory",
    desc: "No physical card printing, couriers, or storage—digital e-vouchers reach recipients anywhere in India in seconds.",
  },
];

const safetyTips = [
  {
    title: "Check Brand Validity & Terms",
    points: [
      "Verify whether the voucher works online, in-store, or both.",
      "Check expiry date and minimum order value if applicable.",
    ],
  },
  {
    title: "Keep Voucher Codes Private",
    points: [
      "Share voucher codes and PINs only with the intended recipient.",
      "Never post screenshots of active gift card codes on social media.",
    ],
  },
  {
    title: "Save Order Reference",
    points: [
      "Keep your finUnique order ID handy for quick support.",
      "Verify redemption status before discarding confirmation emails.",
    ],
  },
];

export default function GiftCardsExtendedSections() {
  return (
    <>
      {/* Section 1: How Digital Gift Cards Work */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Simple 4-Step Flow
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              How finUnique Gift Cards work
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Send thoughtful digital vouchers in under a minute—no shipping delays, no physical
              cards.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ step, title, desc }) => (
              <article
                key={step}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C3D4C] text-sm font-extrabold text-white">
                  {step}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Popular Categories & Occasions */}
      <section className="bg-[#f4fafb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Curated Categories
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                Vouchers for every lifestyle &amp; occasion
              </h2>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-bold text-[#026381] hover:text-[#0C3D4C]"
            >
              Request custom brand list
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(({ icon: Icon, title, examples, tag }) => (
              <article
                key={title}
                className="group rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#8dcbd8]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381] transition group-hover:bg-[#026381] group-hover:text-white">
                    <Icon size={21} />
                  </span>
                  <span className="rounded-full bg-[#eef7f9] px-3 py-1 text-xs font-bold text-[#0289ad]">
                    {tag}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{examples}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Why Businesses & Retailers Choose finUnique */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                For Enterprises &amp; Partners
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                Scale corporate gifting &amp; loyalty effortlessly
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Whether you are rewarding 10 employees or running a nationwide dealer incentive
                program, finUnique gives you speed, transparency, and full control.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#026381] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
                >
                  Talk to Corporate Team
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {businessBenefits.map(({ icon: Icon, title, desc }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Smart Gift Card Tips & Safety */}
      <section className="bg-[#eef7f9] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Best Practices
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
                Tips for buying &amp; redeeming gift cards safely
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#0C3D4C] px-4 py-2.5 text-xs font-semibold text-white">
              <Sparkles size={15} className="text-[#91d05a]" />
              100% Digital &amp; Verified Vouchers
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {safetyTips.map(({ title, points }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d4e8ed] bg-white p-6 shadow-[0_10px_28px_rgba(12,61,76,0.06)]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e2f3f6] text-[#026381]">
                    <ShieldCheck size={20} />
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 rounded-xl bg-[#f7fbfc] p-3 text-sm leading-6 text-slate-600"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-[#0289ad]"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Occasions & Gifting Guide */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Every Moment Matters
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Perfect for personal &amp; festive occasions
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Let your loved ones, colleagues, and clients choose exactly what they want.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Birthdays & Anniversaries",
                desc: "Send last-minute or scheduled surprises with instant digital delivery and personalized notes.",
              },
              {
                title: "Festivals & Celebrations",
                desc: "Ideal for Diwali, Holi, Eid, Raksha Bandhan, and Christmas gifting across families and teams.",
              },
              {
                title: "Weddings & Housewarming",
                desc: "Give couples and new homeowners the freedom to pick home appliances, decor, or travel.",
              },
              {
                title: "Thank You & Milestones",
                desc: "Celebrate graduations, work anniversaries, and personal achievements with leading brand vouchers.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Digital E-Gift Cards vs Physical Cards */}
      <section className="bg-[#f4fafb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_10px_28px_rgba(12,61,76,0.06)]">
            <div className="border-b border-[#d7e9ed] bg-[#f7fbfc] px-6 py-5 sm:px-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Why Go Digital
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Digital E-Gift Cards vs. Physical Gift Cards
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-[#0C3D4C] text-white">
                  <tr>
                    <th className="px-6 py-3.5 font-semibold">Feature</th>
                    <th className="px-6 py-3.5 font-semibold">finUnique Digital E-Gift Cards</th>
                    <th className="px-6 py-3.5 font-semibold">Traditional Physical Cards</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Delivery Speed", "Instant (Email, SMS & Account)", "2–7 days via courier"],
                    ["Logistics & Storage", "Zero physical inventory needed", "Printing, packaging & shipping"],
                    ["Risk of Loss", "Saved securely in digital history", "Can be misplaced or damaged"],
                    ["Bulk Distribution", "Send to 100s via CSV or API", "Manual handover or dispatch"],
                    ["Sustainability", "100% paperless & eco-friendly", "Plastic & paper waste"],
                  ].map(([feature, digital, physical]) => (
                    <tr key={feature} className="hover:bg-[#f7fbfc]">
                      <td className="px-6 py-4 font-bold text-[#0C3D4C]">{feature}</td>
                      <td className="px-6 py-4 font-semibold text-[#026381]">{digital}</td>
                      <td className="px-6 py-4 text-slate-500">{physical}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Digi Kendra & Retailer Opportunity */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl rounded-[28px] bg-[linear-gradient(135deg,#0C3D4C_0%,#07566b_100%)] p-8 text-white shadow-[0_20px_50px_rgba(12,61,76,0.2)] sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
                For Retailers &amp; Digi Kendra
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Offer instant brand vouchers at your local counter
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-200">
                Help walk-in customers purchase digital gift cards for shopping, dining, OTT, and
                festive gifting without holding any physical stock.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0C3D4C] transition hover:bg-[#e9f7f9]"
              >
                Partner With finUnique
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
