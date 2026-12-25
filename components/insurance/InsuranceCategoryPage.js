
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle,
  FileCheck2,
  FileText,
  Headphones,
  HeartPulse,
  Info,
  Landmark,
  Minus,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  XCircle,
} from "lucide-react";

const CATEGORY_ICONS = {
  health: HeartPulse,
  life: ShieldCheck,
  hospicash: Building2,
  creditLife: Landmark,
};

const GUIDANCE_ICONS = [ShieldCheck, FileCheck2, BadgeCheck, Headphones];

const DEFAULT_GUIDANCE = [
  {
    title: "Coverage & benefits",
    text: "Check covered events, benefit limits, waiting periods, and optional add-ons.",
  },
  {
    title: "Eligibility & disclosures",
    text: "Review age, health, asset, or loan criteria and answer application questions accurately.",
  },
  {
    title: "Premium & renewal",
    text: "Understand the premium, payment schedule, due date, and renewal conditions.",
  },
  {
    title: "Exclusions & claims",
    text: "Read exclusions and claim conditions, and keep the insurer's support details accessible.",
  },
];

const DEFAULT_FAQS = [
  [
    "What should I check in a policy?",
    "Review benefits, limits, premium, exclusions, waiting periods, claim conditions, and renewal rules in the issued policy wording.",
  ],
  [
    "Are the benefits guaranteed?",
    "Benefits depend on the policy terms, insurer assessment, disclosures, eligibility, and applicable conditions.",
  ],
  [
    "How do I get help?",
    "Use the contact option on this page for guidance about the available insurance service and next steps.",
  ],
];

const DEFAULT_CLAIM_STEPS = [
  {
    title: "Notify the insurer",
    text: "Contact the insurer promptly using the notification process in your policy.",
  },
  {
    title: "Check the requirements",
    text: "Ask which forms, records, deadlines, and verification steps apply to your claim.",
  },
  {
    title: "Submit and follow up",
    text: "Send complete information and keep the claim reference for status updates.",
  },
];

const DEFAULT_CLAIM_DOCUMENTS = [
  "Policy or certificate details",
  "Claimant identity and contact details",
  "Completed insurer claim form",
  "Records supporting the insured event",
];

export default function InsuranceCategoryPage({
  slug,
  categoryIcon = "life",
  subheading,
  heading,
  description,
  heroImage,
  guidanceItems,
  eligibilitySummary,
  premiumSummary,
  claimSteps,
  claimDocuments,
  faqItems,
  planTypes,
  comparisonTable,
  inclusionsExclusions,
  addOns,
  tipsGuide,
  showFaq = true,
}) {
  const CategoryIcon = CATEGORY_ICONS[categoryIcon] || ShieldCheck;
  const guidance = guidanceItems || DEFAULT_GUIDANCE;
  const faqs = faqItems || DEFAULT_FAQS;
  const steps = claimSteps || DEFAULT_CLAIM_STEPS;
  const documents = claimDocuments || DEFAULT_CLAIM_DOCUMENTS;

  return (
    <main className="min-h-screen bg-[#f4f8fa] text-[#0C3D4C]">
      <section className="overflow-hidden bg-[#0C3D4C] px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/insurance"
            className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All insurance
          </Link>

          <div className="mt-7 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#84d5eb]">
                {subheading}
              </p>

              <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
                {heading}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
                {description}
              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0C3D4C] transition hover:bg-[#e6f7fb]"
              >
                Get insurance guidance
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-[28px] border border-white/15 bg-gradient-to-br from-white/10 to-[#087d9e]/30 p-6 sm:min-h-[320px]">
              <div className="absolute h-56 w-56 rounded-full border border-white/10 sm:h-72 sm:w-72" />
              <div className="absolute h-40 w-40 rounded-full border border-white/10 sm:h-52 sm:w-52" />

              {heroImage ? (
                <Image
                  src={heroImage}
                  alt={`${subheading} guidance`}
                  fill
                  className="object-contain p-8"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                />
              ) : (
                <span className="relative grid h-28 w-28 place-items-center rounded-[30px] border border-white/25 bg-white text-[#027f9f] shadow-[0_20px_60px_rgba(0,0,0,0.2)] sm:h-36 sm:w-36">
                  <CategoryIcon size={64} strokeWidth={1.5} aria-hidden="true" />
                </span>
              )}

              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#073341]/85 p-4 backdrop-blur sm:bottom-7 sm:left-7 sm:right-7">
                <BadgeCheck
                  className="shrink-0 text-[#84d5eb]"
                  size={22}
                  aria-hidden="true"
                />
                <p className="text-sm font-semibold leading-5 text-white">
                  Understand the policy terms before you choose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Policy essentials
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Understand the details before you choose
            </h2>

            <p className="mt-3 text-base leading-7 text-slate-600">
              Use these points as a guide, then confirm the exact benefits and
              conditions in the insurer&apos;s policy wording.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {guidance.map(({ title, text }, index) => {
              const Icon = GUIDANCE_ICONS[index % GUIDANCE_ICONS.length];

              return (
                <article
                  key={title}
                  className="rounded-2xl border border-[#d9e8ec] bg-white p-5 shadow-[0_8px_22px_rgba(12,61,76,0.05)]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e3f3f6] text-[#026381]">
                    <Icon size={21} aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          <article className="rounded-[24px] border border-[#d9e8ec] bg-[#f5fafb] p-6 sm:p-8">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
              <ShieldCheck size={22} aria-hidden="true" />
            </span>

            <h2 className="mt-4 text-xl font-extrabold">
              Eligibility to check
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              {eligibilitySummary ||
                "Eligibility depends on the insurer and product. Check the applicable age, health, asset, or loan criteria and provide complete, accurate details."}
            </p>
          </article>

          <article className="rounded-[24px] border border-[#d9e8ec] bg-[#f5fafb] p-6 sm:p-8">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
              <FileText size={22} aria-hidden="true" />
            </span>

            <h2 className="mt-4 text-xl font-extrabold">
              Premium & renewal
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              {premiumSummary ||
                "Premiums and payment terms vary by policy. Confirm the amount, payment schedule, due date, and renewal conditions before proceeding."}
            </p>
          </article>
        </div>
      </section>

      {planTypes && (
        <section className="bg-[#f4f8fa] px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
                {planTypes.label || "Plan Options"}
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {planTypes.heading}
              </h2>

              {planTypes.subheading && (
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {planTypes.subheading}
                </p>
              )}
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {planTypes.items.map(({ title, badge, text, highlights }) => (
                <article
                  key={title}
                  className="flex flex-col rounded-2xl border border-[#d9e8ec] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.05)]"
                >
                  {badge && (
                    <span className="mb-3 w-max rounded-full bg-[#dff3f7] px-3 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-[#026381]">
                      {badge}
                    </span>
                  )}

                  <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {text}
                  </p>

                  {highlights && highlights.length > 0 && (
                    <ul className="mt-4 grid gap-2 border-t border-[#e5f1f4] pt-4 text-xs leading-5 text-slate-600">
                      {highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle
                            size={14}
                            className="mt-0.5 shrink-0 text-[#0289ad]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {comparisonTable && (
        <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#d9e8ec] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="border-b border-[#d9e8ec] bg-[#f3f9fb] px-6 py-4">
              <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                {comparisonTable.heading}
              </h2>

              {comparisonTable.subheading && (
                <p className="mt-1 text-sm text-slate-600">
                  {comparisonTable.subheading}
                </p>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">
                      Feature
                    </th>

                    {comparisonTable.columns.map((col) => (
                      <th
                        key={col}
                        scope="col"
                        className="px-6 py-3.5 font-semibold"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#e3f0f3]">
                  {comparisonTable.rows.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#f7fbfc]">
                      <th
                        scope="row"
                        className="px-6 py-4 font-bold text-[#0C3D4C]"
                      >
                        {row.feature}
                      </th>

                      {row.values.map((val, idx) => (
                        <td
                          key={`${row.feature}-${idx}`}
                          className="px-6 py-4"
                        >
                          {val === true ? (
                            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                              <CheckCircle size={16} aria-hidden="true" />
                              Included
                            </span>
                          ) : val === false ? (
                            <span className="inline-flex items-center gap-1.5 font-medium text-slate-400">
                              <Minus size={16} aria-hidden="true" />
                              Not typical
                            </span>
                          ) : (
                            <span className="text-slate-600">{val}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {inclusionsExclusions && (
        <section className="bg-[#f4f8fa] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
                {inclusionsExclusions.label || "Inclusions & Exclusions"}
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {inclusionsExclusions.heading ||
                  "What's typically covered—and what is not"}
              </h2>

              {inclusionsExclusions.subheading && (
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {inclusionsExclusions.subheading}
                </p>
              )}
            </div>

            <div className="mt-9 grid gap-5 lg:grid-cols-2">
              <article className="rounded-[24px] border border-[#d9e8ec] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.05)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                    <ShieldCheck size={22} aria-hidden="true" />
                  </span>

                  <div>
                    <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                      {inclusionsExclusions.inclusionsTitle ||
                        "Common Inclusions"}
                    </h3>

                    <p className="text-xs font-medium text-slate-500">
                      {inclusionsExclusions.inclusionsSubtitle ||
                        "Subject to policy wording and insurer terms"}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 grid gap-3">
                  {inclusionsExclusions.inclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                    >
                      <CheckCircle
                        size={17}
                        className="mt-1 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-[24px] border border-[#d9e8ec] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.05)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-700">
                    <AlertTriangle size={22} aria-hidden="true" />
                  </span>

                  <div>
                    <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                      {inclusionsExclusions.exclusionsTitle ||
                        "Common Exclusions"}
                    </h3>

                    <p className="text-xs font-medium text-slate-500">
                      {inclusionsExclusions.exclusionsSubtitle ||
                        "Typically excluded or limited under standard plans"}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 grid gap-3">
                  {inclusionsExclusions.exclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                    >
                      <XCircle
                        size={17}
                        className="mt-1 shrink-0 text-rose-500"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>
      )}

      {addOns && (
        <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
                {addOns.label || "Optional Riders & Add-Ons"}
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {addOns.heading}
              </h2>

              {addOns.subheading && (
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {addOns.subheading}
                </p>
              )}
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {addOns.items.map(({ title, text }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-[#d9e8ec] bg-[#f7fbfc] p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                    <Sparkles size={20} aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {text}
                  </p>
                </article>
              ))}
            </div>

            {addOns.note && (
              <p className="mt-5 flex items-start gap-2 rounded-xl border border-[#d9e8ec] bg-[#f3f9fb] px-4 py-3 text-xs leading-5 text-slate-600">
                <Info
                  size={16}
                  className="mt-0.5 shrink-0 text-[#0289ad]"
                  aria-hidden="true"
                />
                <span>{addOns.note}</span>
              </p>
            )}
          </div>
        </section>
      )}

      {tipsGuide && (
        <section className="bg-[#f4f8fa] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
                {tipsGuide.label || "Smart Buying Guide"}
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {tipsGuide.heading}
              </h2>

              {tipsGuide.subheading && (
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {tipsGuide.subheading}
                </p>
              )}
            </div>

            <div className="mt-9 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
              {tipsGuide.leftCard && (
                <article className="rounded-[24px] border border-[#d9e8ec] bg-white p-6 sm:p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                    <TrendingUp size={23} aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
                    {tipsGuide.leftCard.title}
                  </h3>

                  {tipsGuide.leftCard.text && (
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {tipsGuide.leftCard.text}
                    </p>
                  )}

                  <div className="mt-5 overflow-hidden rounded-xl border border-[#d9e8ec] bg-[#f7fbfc]">
                    {tipsGuide.leftCard.rows.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-4 border-b border-[#e6f2f5] px-4 py-3 text-sm last:border-b-0"
                      >
                        <span className="text-slate-700">{item.label}</span>

                        <span className="shrink-0 rounded-full bg-[#dff3f7] px-3 py-0.5 font-extrabold text-[#026381]">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {tipsGuide.leftCard.note && (
                    <p className="mt-4 text-xs leading-5 text-slate-500">
                      {tipsGuide.leftCard.note}
                    </p>
                  )}
                </article>
              )}

              {tipsGuide.rightCard && (
                <article className="rounded-[24px] border border-[#d9e8ec] bg-white p-6 sm:p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                    <Award size={23} aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
                    {tipsGuide.rightCard.title}
                  </h3>

                  <ul className="mt-5 grid gap-4">
                    {tipsGuide.rightCard.items.map((tip) => (
                      <li
                        key={tip.title}
                        className="rounded-xl border border-[#d9e8ec] bg-[#f7fbfc] p-4"
                      >
                        <h4 className="text-sm font-extrabold text-[#0C3D4C]">
                          {tip.title}
                        </h4>

                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {tip.text}
                        </p>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              Claim guidance
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              What to do when you need to claim
            </h2>

            <p className="mt-3 text-base leading-7 text-slate-600">
              Notify the insurer promptly and follow its instructions.
              Timelines, assessment, and settlement depend on the policy and the
              information submitted.
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {steps.map(({ title, text }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d9e8ec] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.05)]"
              >
                <span className="text-sm font-extrabold tracking-[0.12em] text-[#0289ad]">
                  STEP 0{index + 1}
                </span>

                <h3 className="mt-3 text-lg font-extrabold">{title}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-[#d9e8ec] bg-[#f5fafb] p-6 sm:p-8">
            <h3 className="text-lg font-extrabold">
              Documents you may be asked for
            </h3>

            <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-600 sm:grid-cols-2">
              {documents.map((document) => (
                <li key={document} className="flex items-start gap-2">
                  <FileCheck2
                    className="mt-1 shrink-0 text-[#0289ad]"
                    size={17}
                    aria-hidden="true"
                  />
                  <span>{document}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              This is a general checklist. The insurer may request other
              records or forms for your specific policy and claim.
            </p>
          </div>
        </div>
      </section>

      {showFaq && (
        <section className="bg-[#f4f8fa] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-5xl rounded-[24px] border border-[#d9e8ec] bg-white p-5 shadow-[0_8px_22px_rgba(12,61,76,0.05)] sm:p-8">
            <h2 className="text-2xl font-extrabold">
              Frequently asked questions
            </h2>

            <div className="mt-5 grid gap-3">
              {faqs.map(([question, answer]) => (
                <details
                  key={question}
                  className="rounded-xl border border-[#e1edf0] px-4 py-3"
                >
                  <summary className="cursor-pointer font-bold">
                    {question}
                  </summary>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {answer}
                  </p>
                </details>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#026381] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
            >
              Ask about this cover
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <p className="sr-only">Insurance category: {slug}</p>
          </div>
        </section>
      )}
    </main>
  );
}
