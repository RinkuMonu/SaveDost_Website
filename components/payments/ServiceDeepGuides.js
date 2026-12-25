import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Clock3,
  Headphones,
  Info,
  Minus,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import ScrollReveal from "../ScrollReveal";
import { serviceGuidesData } from "./serviceGuidesData";
import {
  ElectricityBillEstimator,
  FastagTripPlanner,
  MobilePlanComparator,
  PipedGasEstimator,
  WifiSpeedFinder,
} from "./RechargeInteractiveTools";

function renderInteractiveTool(toolKey) {
  switch (toolKey) {
    case "mobile":
      return <MobilePlanComparator />;
    case "fastag":
      return <FastagTripPlanner />;
    case "electricity":
      return <ElectricityBillEstimator />;
    case "piped-gas":
      return <PipedGasEstimator />;
    case "broadband":
      return <WifiSpeedFinder />;
    default:
      return null;
  }
}

export default function ServiceDeepGuides({ slug }) {
  const guide = serviceGuidesData[slug];
  if (!guide) return null;

  const toolElement = renderInteractiveTool(guide.tool);

  return (
    <div className="mt-16 overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-[0_18px_45px_rgba(12,61,76,.07)]">
      {/* Intro Hero */}
      <section className="grid items-center gap-10 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-[1.05fr_.95fr] lg:px-14 lg:py-16">
        <ScrollReveal direction="left">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            {guide.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
            {guide.heading}
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">{guide.intro}</p>
        </ScrollReveal>
        <ScrollReveal direction="right" delay={0.1} className="mx-auto w-full max-w-md">
          <div className="relative h-64 overflow-hidden rounded-2xl bg-white/60 p-3 sm:h-72">
            <Image
              src={guide.image}
              alt={guide.imageAlt}
              fill
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-contain p-2 mix-blend-multiply"
            />
          </div>
        </ScrollReveal>
      </section>

      {/* Interactive Calculator / Planner */}
      {toolElement && (
        <section className="border-t border-[#dcebed] bg-white px-6 py-10 sm:px-10 lg:px-14 lg:py-12">
          {toolElement}
        </section>
      )}

      {/* Unique Service Cards */}
      <section className="border-t border-[#dcebed] bg-[#f7fbfc] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Service Guide
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">
            {guide.cardsTitle}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{guide.cardsSubtitle}</p>
        </ScrollReveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {guide.cards.map((card, index) => (
            <ScrollReveal key={card.title} delay={index * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-[#dcebed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,.04)] transition hover:-translate-y-0.5 hover:border-[#8bcbd6] hover:shadow-[0_14px_28px_rgba(12,61,76,.09)]">
                {card.tag && (
                  <span className="mb-3 w-max rounded-full bg-[#dff3f7] px-3 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.08em] text-[#026381]">
                    {card.tag}
                  </span>
                )}
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-600">{card.text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Unique Comparison Table */}
      {guide.comparison && (
        <section className="border-t border-[#dcebed] bg-[#eaf7f9] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
              <h2 className="text-xl font-extrabold text-[#0C3D4C]">{guide.comparison.heading}</h2>
              {guide.comparison.subheading && (
                <p className="mt-1 text-sm text-slate-600">{guide.comparison.subheading}</p>
              )}
            </div>
            {slug === "cylinder" ? (
              <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-2">
                {guide.comparison.columns.map((col, columnIndex) => (
                  <article
                    key={col}
                    className="overflow-hidden rounded-xl border border-[#d7e9ed] bg-[#f7fbfc]"
                  >
                    <h3 className="bg-[#0c3d4c] px-5 py-3.5 text-sm font-semibold text-white">
                      {col}
                    </h3>
                    <dl className="divide-y divide-[#e3f0f3] text-sm">
                      {guide.comparison.rows.map((row) => {
                        const value = row.values[columnIndex];
                        return (
                          <div
                            key={row.feature}
                            className="grid gap-1.5 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
                          >
                            <dt className="font-bold text-[#0C3D4C]">{row.feature}</dt>
                            <dd>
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
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </article>
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                  <thead className="bg-[#0c3d4c] text-white">
                    <tr>
                      <th scope="col" className="px-6 py-3.5 font-semibold">
                        Feature
                      </th>
                      {guide.comparison.columns.map((col) => (
                        <th key={col} scope="col" className="px-6 py-3.5 font-semibold">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e3f0f3]">
                    {guide.comparison.rows.map((row) => (
                      <tr key={row.feature} className="hover:bg-[#f7fbfc]">
                        <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">
                          {row.feature}
                        </th>
                        {row.values.map((val, idx) => (
                          <td key={`${row.feature}-${idx}`} className="px-6 py-4">
                            {val === true ? (
                              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                                <CheckCircle2 size={16} aria-hidden="true" />
                                Yes
                              </span>
                            ) : val === false ? (
                              <span className="inline-flex items-center gap-1.5 font-medium text-slate-400">
                                <Minus size={16} aria-hidden="true" />
                                No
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
            )}
          </div>
        </section>
      )}

      {/* Step-by-Step Guide */}
      <section className="border-t border-[#dcebed] bg-[#07566c] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
        <style>{`
          @keyframes stepCardFloat {
            0%, 100% {
              transform: translateY(0px);
              border-color: rgba(255, 255, 255, 0.12);
              box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
            }
            50% {
              transform: translateY(-8px);
              border-color: rgba(157, 228, 239, 0.5);
              box-shadow: 0 18px 36px rgba(0, 168, 232, 0.18);
            }
          }
          .step-card-animated {
            animation: stepCardFloat 3.4s ease-in-out infinite;
          }
          .step-card-animated:hover {
            animation-play-state: paused;
          }
        `}</style>
        <ScrollReveal className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
            Step-by-Step Guide
          </p>
          <h2 className="mt-3 text-3xl font-extrabold">{guide.stepsTitle}</h2>
        </ScrollReveal>
        <div
          className={
            slug === "cylinder"
              ? "mt-9 grid gap-0 lg:max-w-4xl"
              : "mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          }
        >
          {guide.steps.map((step, index) => (
            <ScrollReveal
              key={step.title}
              delay={index * 0.06}
              className={slug === "cylinder" ? "relative z-10" : "h-full"}
            >
              <article
                style={slug === "cylinder" ? undefined : { animationDelay: `${index * 0.45}s` }}
                className={
                  slug === "cylinder"
                    ? `relative ml-3 border-l-2 pl-8 before:absolute before:-left-[0.45rem] before:top-1 before:h-3 before:w-3 before:rounded-full before:bg-[#91d05a] ${
                        index === guide.steps.length - 1
                          ? "border-l-transparent pb-0"
                          : "border-white/20 pb-8"
                      }`
                    : "step-card-animated group h-full rounded-2xl border border-white/12 bg-white/[0.07] p-5 transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-[#9de4ef]/70 hover:bg-white/[0.14] hover:shadow-[0_20px_42px_rgba(0,0,0,0.3)]"
                }
              >
                <span className="inline-block text-xs font-black tracking-[.16em] text-[#91d05a] transition-transform duration-300 group-hover:translate-x-1">
                  STEP 0{index + 1}
                </span>
                <h3 className="mt-3 text-lg font-extrabold text-white transition-colors duration-300 group-hover:text-[#9de4ef]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/75">{step.text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Optional Service-Specific Highlights / Usage Info */}
      {guide.highlights && (
        <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <ScrollReveal className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              {guide.highlights.eyebrow || "Usage & Features"}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C]">
              {guide.highlights.heading}
            </h2>
            {guide.highlights.subheading && (
              <p className="mt-3 text-sm leading-7 text-slate-600">{guide.highlights.subheading}</p>
            )}
          </ScrollReveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guide.highlights.items.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-5 transition hover:border-[#8bcbd6] hover:bg-white hover:shadow-[0_10px_24px_rgba(12,61,76,.06)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <Sparkles size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 text-base font-extrabold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Tips & Troubleshooting */}
      <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Helpful Reminders
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C]">{guide.tipsTitle}</h2>
            <p className="mt-3 flex items-start gap-2 rounded-xl border border-[#d7e9ed] bg-[#f3f9fb] p-4 text-xs leading-5 text-slate-600">
              <Info size={16} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
              <span>
                Keep your transaction ID and never share OTPs, UPI PINs, or account passwords with
                anyone.
              </span>
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {guide.tips.map((tip) => (
              <div
                key={tip}
                className="flex items-start gap-2.5 rounded-xl border border-[#dcebed] bg-[#f8fbfc] p-4 text-sm leading-6 text-[#315a67]"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-[#65ae31]"
                  aria-hidden="true"
                />
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Payment Guidance & Important Information */}
      {guide.paymentGuidance && (
        <section className="border-t border-[#dcebed] bg-[#f3f9fb] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Payment Guidance
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C]">
              {guide.paymentGuidance.heading}
            </h2>
            {guide.paymentGuidance.subheading && (
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {guide.paymentGuidance.subheading}
              </p>
            )}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-emerald-900">
              <CheckCircle2 size={21} aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold">Success &amp; Confirmation</h3>
              <p className="mt-2 text-sm leading-6 opacity-90">{guide.paymentGuidance.success}</p>
            </article>
            <article className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-amber-900">
              <Clock3 size={21} aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold">Pending Transactions</h3>
              <p className="mt-2 text-sm leading-6 opacity-90">{guide.paymentGuidance.pending}</p>
            </article>
            <article className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 text-rose-900">
              <XCircle size={21} aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold">Failed &amp; Reversals</h3>
              <p className="mt-2 text-sm leading-6 opacity-90">{guide.paymentGuidance.failed}</p>
            </article>
          </div>
          {guide.paymentGuidance.importantNotes?.length > 0 && (
            <div className="mt-6 rounded-2xl border border-[#d7e9ed] bg-white p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <h3 className="flex items-center gap-2 text-base font-extrabold text-[#0C3D4C]">
                    <ShieldCheck size={19} className="text-[#0289ad]" aria-hidden="true" />
                    Important Information &amp; Record-Keeping
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                    {guide.paymentGuidance.importantNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <CheckCircle2
                          size={15}
                          className="mt-1 shrink-0 text-[#65ae31]"
                          aria-hidden="true"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2.5 sm:flex-col">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#026381] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0C3D4C]"
                  >
                    <Headphones size={14} aria-hidden="true" />
                    Contact Support
                  </Link>
                  <Link
                    href="/refund-policy"
                    className="inline-flex items-center justify-center rounded-xl border border-[#cfe5eb] bg-white px-4 py-2.5 text-xs font-bold text-[#0C3D4C] transition hover:border-[#0289ad]"
                  >
                    Refund Policy
                  </Link>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Service-Specific FAQs */}
      <section className="border-t border-[#e1edef] bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Frequently Asked Questions ({guide.faqs.length})
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0C3D4C]">
            {guide.faqsTitle || "Common questions about this service"}
          </h2>
        </div>
        <div className="mt-8 grid gap-3">
          {guide.faqs.map(({ question, answer }) => (
            <details
              key={question}
              className="rounded-2xl border border-[#d9edf2] bg-white px-5 py-4 open:shadow-[0_8px_22px_rgba(12,61,76,.05)]"
            >
              <summary className="cursor-pointer text-sm font-extrabold text-[#0C3D4C] sm:text-base">
                {question}
              </summary>
              <p className="mt-2.5 text-sm leading-6 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
