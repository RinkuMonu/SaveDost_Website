import Image from "next/image";
import { CheckCircle2, Info, Minus } from "lucide-react";
import { paymentGuidesData } from "./paymentGuidesData";

export default function PaymentServiceGuide({ slug }) {
  const guide = paymentGuidesData[slug];
  if (!guide) return null;

  return (
    <div className="bg-[#f1f8fa] px-4 pb-16 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-[0_18px_45px_rgba(12,61,76,.07)]">
        {/* Intro */}
        <section className="grid items-center gap-10 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-[1.08fr_.92fr] lg:px-14 lg:py-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              {guide.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              {guide.heading}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">{guide.intro}</p>
          </div>
          <div className="relative mx-auto h-60 w-full max-w-md overflow-hidden rounded-2xl bg-white/60 p-3 sm:h-72">
            <Image
              src={guide.image}
              alt={guide.imageAlt}
              fill
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-contain p-2 mix-blend-multiply"
            />
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              Key Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              {guide.featuresTitle}
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guide.features.map((f) => (
              <article
                key={f.title}
                className="flex flex-col rounded-2xl border border-[#dcebed] bg-[#f7fbfc] p-5 transition hover:-translate-y-0.5 hover:border-[#8bcbd6] hover:bg-white hover:shadow-md"
              >
                <span className="mb-3 w-max rounded-full bg-[#dff3f7] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#026381]">
                  {f.tag}
                </span>
                <h3 className="text-base font-extrabold text-[#0C3D4C]">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        {guide.comparison && (
          <section className="border-t border-[#dcebed] bg-[#f7fbfc] px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
            <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
              <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
                <h2 className="text-xl font-extrabold text-[#0C3D4C]">{guide.comparison.heading}</h2>
                {guide.comparison.subheading && (
                  <p className="mt-1 text-sm text-slate-600">{guide.comparison.subheading}</p>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-[#0c3d4c] text-white">
                    <tr>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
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
            </div>
          </section>
        )}

        {/* Steps */}
        <section className="border-t border-[#dcebed] bg-[#0C3D4C] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
            Step-by-Step Guide
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">{guide.stepsTitle}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {guide.steps.map((step, i) => (
              <article key={step.title} className="rounded-2xl border border-white/12 bg-white/7 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#9de4ef]/50 hover:bg-white/12 hover:shadow-xl">
                <span className="text-xs font-black tracking-[.15em] text-[#91d05a]">
                  STEP 0{i + 1}
                </span>
                <h3 className="mt-2.5 text-base font-extrabold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/75">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Tips */}
        <section className="border-t border-[#dcebed] bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
                Best Practices
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                {guide.tipsTitle}
              </h2>
              <p className="mt-4 flex items-start gap-2 rounded-xl border border-[#d7e9ed] bg-[#f3f9fb] p-4 text-xs leading-5 text-slate-600">
                <Info size={16} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
                <span>
                  Never share OTPs, passwords, UPI PINs, or CVVs with anyone. Feature availability
                  may vary by verification status and active service configuration.
                </span>
              </p>
            </div>
            <ul className="grid gap-3">
              {guide.tips.map((tip) => (
                <li
                  key={tip}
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

        {/* FAQs */}
        <section className="border-t border-[#e1edef] bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
            Helpful Answers
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 grid gap-3">
            {guide.faqs.map(([q, a]) => (
              <details
                key={q}
                className="rounded-2xl border border-[#d9edf2] bg-white px-5 py-4 open:shadow-[0_8px_22px_rgba(12,61,76,.05)]"
              >
                <summary className="cursor-pointer text-sm font-extrabold text-[#0C3D4C] sm:text-base">
                  {q}
                </summary>
                <p className="mt-2.5 text-sm leading-6 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
