import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock3,
  Headphones,
  Info,
  Minus,
  ShieldCheck,
  XCircle,
} from "lucide-react";
<<<<<<< HEAD
=======

>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
import { paymentGuidesData } from "./paymentGuidesData";

export default function PaymentServiceGuide({ slug }) {
  const guide = paymentGuidesData?.[slug];

  if (!guide) {
    return (
      <div className="bg-[#f1f8fa] px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-[#0C3D4C]">
          Payment guide not found
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Please check the page slug: {slug}
        </p>
      </div>
    );
  }

  const features = guide.features || [];
  const steps = guide.steps || [];
  const tips = guide.tips || [];
  const faqs = guide.faqs || [];
  const extraSections = guide.extraSections || [];
  const useCases = guide.useCases || [];
  const comparison = guide.comparison;
  const statusInfo = guide.statusInfo;
  const exploreMore = guide.exploreMore;

  return (
    <div className="bg-[#f1f8fa] px-4 pb-16 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-[0_18px_45px_rgba(12,61,76,.07)]">

        {/* Intro */}
        <section className="grid items-center gap-10 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-[1.08fr_.92fr] lg:px-14 lg:py-16">
          <div>
            {guide.eyebrow && (
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
                {guide.eyebrow}
              </p>
            )}

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              {guide.heading}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
              {guide.intro}
            </p>
          </div>

          {guide.image && (
            <div className="relative mx-auto h-60 w-full max-w-md overflow-hidden rounded-2xl bg-white/60 p-3 sm:h-72">
              <Image
                src={guide.image}
                alt={guide.imageAlt || guide.heading || "Payment service guide"}
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-contain p-2 mix-blend-multiply"
              />
            </div>
          )}
        </section>

        {/* Explore More */}
        {exploreMore?.items?.length > 0 && (
          <section className="border-t border-[#e1edef] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              {exploreMore.eyebrow || "Explore More"}
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              {exploreMore.heading}
            </h2>

            {exploreMore.subheading && (
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                {exploreMore.subheading}
              </p>
            )}

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {exploreMore.items.map((item, index) => (
                <Link
                  key={item.href || index}
                  href={item.href || "#"}
                  className="group flex flex-col justify-between rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 transition hover:-translate-y-1 hover:border-[#0289ad] hover:bg-white hover:shadow-md"
                >
                  <div>
                    {item.badge && (
                      <span className="inline-block rounded-full border border-[#d7e9ed] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#026381]">
                        {item.badge}
                      </span>
                    )}

                    <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C] group-hover:text-[#026381]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0289ad] group-hover:text-[#026381]">
                    Read guide
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Features */}
        {features.length > 0 && (
          <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
                Key Capabilities
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                {guide.featuresTitle || "Explore Key Features"}
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <article
                  key={feature.title || index}
                  className="flex flex-col rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-5 transition hover:-translate-y-0.5 hover:border-[#8bcbd6] hover:bg-white hover:shadow-md"
                >
                  {feature.tag && (
                    <span className="mb-3 w-max rounded-full bg-[#dff3f7] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#026381]">
                      {feature.tag}
                    </span>
                  )}

                  <h3 className="text-base font-extrabold text-[#0C3D4C]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {feature.text}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Comparison Table */}
        {comparison && (
          <section className="border-t border-[#dcebed] bg-[#f7fbfc] px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
            <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
              <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
                <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                  {comparison.heading}
                </h2>

                {comparison.subheading && (
                  <p className="mt-1 text-sm text-slate-600">
                    {comparison.subheading}
                  </p>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-[#0c3d4c] text-white">
                    <tr>
                      <th scope="col" className="px-6 py-3.5 font-semibold">
                        Feature
                      </th>

                      {(comparison.columns || []).map((column) => (
                        <th
                          key={column}
                          scope="col"
                          className="px-6 py-3.5 font-semibold"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#e3f0f3]">
                    {(comparison.rows || []).map((row) => (
                      <tr key={row.feature} className="hover:bg-[#f7fbfc]">
                        <th
                          scope="row"
                          className="px-6 py-4 font-bold text-[#0C3D4C]"
                        >
                          {row.feature}
                        </th>

                        {(row.values || []).map((value, index) => (
                          <td
                            key={row.feature + "-" + index}
                            className="px-6 py-4"
                          >
                            {value === true ? (
                              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                                <CheckCircle2 size={16} aria-hidden="true" />
                                Yes
                              </span>
                            ) : value === false ? (
                              <span className="inline-flex items-center gap-1.5 font-medium text-slate-400">
                                <Minus size={16} aria-hidden="true" />
                                No
                              </span>
                            ) : (
                              <span className="text-slate-600">{value}</span>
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

        {/* Steps */}
        {steps.length > 0 && (
          <section className="border-t border-[#dcebed] bg-[#0C3D4C] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
              Step-by-Step Guide
            </p>

            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              {guide.stepsTitle || "How It Works"}
            </h2>

<<<<<<< HEAD
        {/* Optional Use Cases */}
        {guide.useCases?.length > 0 && (
          <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
                Who Benefits
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                {guide.useCasesTitle || "Practical use cases across users & businesses"}
              </h2>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {guide.useCases.map((uc) => (
=======
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
                <article
                  key={step.title || index}
                  className="rounded-2xl border border-white/10 bg-white/[0.07] p-5"
                >
                  <span className="text-xs font-black tracking-[.15em] text-[#91d05a]">
                    STEP {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-2.5 text-base font-extrabold">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/75">
                    {step.text}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Tips */}
        {tips.length > 0 && (
          <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
            <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr]">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
                  Best Practices
                </p>

                <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                  {guide.tipsTitle || "Important Tips"}
                </h2>

                <p className="mt-4 flex items-start gap-2 rounded-xl border border-[#d7e9ed] bg-[#f3f9fb] p-4 text-xs leading-5 text-slate-600">
                  <Info
                    size={16}
                    className="mt-0.5 shrink-0 text-[#0289ad]"
                    aria-hidden="true"
                  />

                  <span>
                    Never share OTPs, passwords, UPI PINs, or CVVs with anyone.
                    Feature availability may vary by verification status and
                    active service configuration.
                  </span>
                </p>
              </div>

              <ul className="grid gap-3">
                {tips.map((tip, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 rounded-xl border border-[#dcebed] bg-[#f8fbfc] p-4 text-sm leading-6 text-[#315a67]"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#65ae31]"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Use Cases */}
        {useCases.length > 0 && (
          <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
                Who Benefits
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                {guide.useCasesTitle ||
                  "Practical use cases across users & businesses"}
              </h2>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {useCases.map((item, index) => (
                <article
                  key={item.title || index}
                  className="rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-5"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <Briefcase size={18} aria-hidden="true" />
                  </span>

                  <h3 className="mt-3.5 text-base font-extrabold text-[#0C3D4C]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Status Information */}
        {statusInfo && (
          <section className="border-t border-[#dcebed] bg-[#f3f9fb] px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
                Status &amp; Verification
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                {statusInfo.heading}
              </h2>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Success / Active",
                  text: statusInfo.success,
                  icon: CheckCircle2,
                  style: "border-emerald-200 bg-emerald-50/70 text-emerald-900",
                },
                {
                  title: "Pending / In Progress",
                  text: statusInfo.pending,
                  icon: Clock3,
                  style: "border-amber-200 bg-amber-50/70 text-amber-900",
                },
                {
                  title: "Failed / Reversed",
                  text: statusInfo.failed,
                  icon: XCircle,
                  style: "border-rose-200 bg-rose-50/70 text-rose-900",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className={"rounded-2xl border p-5 " + item.style}
                  >
                    <Icon size={20} aria-hidden="true" />

                    <h3 className="mt-2.5 text-sm font-extrabold">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-5 opacity-90">
                      {item.text}
                    </p>
                  </article>
                );
              })}
            </div>

            {statusInfo.notes?.length > 0 && (
              <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#d7e9ed] bg-white p-5 sm:flex-row sm:items-start">
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#0C3D4C]">
                    <ShieldCheck
                      size={17}
                      className="text-[#0289ad]"
                      aria-hidden="true"
                    />
                    Important terms, limits &amp; safety notes
                  </h3>

                  <ul className="mt-2.5 space-y-1.5 text-xs leading-5 text-slate-600">
                    {statusInfo.notes.map((note, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#65ae31]"
                          aria-hidden="true"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#026381] px-4 py-2 text-xs font-bold text-white hover:bg-[#0C3D4C]"
                  >
                    <Headphones size={13} aria-hidden="true" />
                    Support
                  </Link>

                  <Link
                    href="/refund-policy"
                    className="inline-flex items-center justify-center rounded-xl border border-[#cfe5eb] bg-white px-4 py-2 text-xs font-bold text-[#0C3D4C] hover:border-[#0289ad]"
                  >
                    Refund Policy
                  </Link>
                </div>
              </div>
            )}
          </section>
        )}

<<<<<<< HEAD
        {/* FAQs */}
        <section className="border-t border-[#e1edef] bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Helpful Answers ({guide.faqs.length})
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 grid gap-3">
            {guide.faqs.map(([q, a]) => (
              <details
                key={q}
                className="rounded-2xl border border-[#d9edf2] bg-white px-5 py-4 open:shadow-[0_8px_22px_rgba(12,61,76,.05)]"
=======
        {/* Extra Detailed Sections */}
        {extraSections.length > 0 && (
          <div className="divide-y divide-[#e1edef]">
            {extraSections.map((section, index) => (
              <section
                key={section.heading || index}
                className={"px-6 py-12 sm:px-10 lg:px-14 lg:py-14 " + (index % 2 === 0 ? "bg-[#f8fbfc]" : "bg-white")}
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
              >
                {section.eyebrow && (
                  <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
                    {section.eyebrow}
                  </p>
                )}

                <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                  {section.heading}
                </h2>

                {section.intro && (
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                    {section.intro}
                  </p>
                )}

                {section.cards?.length > 0 && (
                  <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {section.cards.map((card, cardIndex) => (
                      <article
                        key={card.title || cardIndex}
                        className="rounded-2xl border border-[#d7e9ed] bg-white p-5 shadow-sm"
                      >
                        <h3 className="text-base font-extrabold text-[#0C3D4C]">
                          {card.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {card.text}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        )}

        {/* FAQs */}
        {slug !== "expense-cards" && faqs.length > 0 && (
          <section className="border-t border-[#e1edef] bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Helpful Answers ({faqs.length})
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Frequently Asked Questions
            </h2>

            <div className="mt-6 grid gap-3">
              {faqs.map(([question, answer], index) => (
                <details
                  key={question || index}
                  className="rounded-2xl border border-[#d9edf2] bg-white px-5 py-4 open:shadow-[0_8px_22px_rgba(12,61,76,.05)]"
                >
                  <summary className="cursor-pointer text-sm font-extrabold text-[#0C3D4C] sm:text-base">
                    {question}
                  </summary>

                  <p className="mt-2.5 text-sm leading-6 text-slate-600">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}