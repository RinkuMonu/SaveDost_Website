import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  CircleHelp,
  ListChecks,
} from "lucide-react";

export default function ServiceGuidePage({
  categoryLabel,
  categoryHref,
  title,
  description,
  introduction,
  highlights,
  sections,
  steps,
  faqs,
  related,
  actionHref,
  actionLabel,
}) {
  return (
    <main className="bg-[#f3f9fb] px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 pt-5 text-xs font-semibold text-slate-500">
          <Link href={categoryHref} className="inline-flex items-center gap-1.5 rounded-lg border border-[#d7e9ed] bg-white px-3 py-2 text-[#0C3D4C] transition hover:border-[#0289ad]">
            <ArrowLeft size={14} aria-hidden="true" />
            {categoryLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>

        <header className="mt-5 overflow-hidden rounded-[28px] bg-[linear-gradient(125deg,#0C3D4C_0%,#026381_68%,#0289ad_100%)] p-6 text-white shadow-[0_16px_40px_rgba(12,61,76,0.12)] sm:p-10 lg:p-12">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
            {categoryLabel} guide
          </p>
          <div className="mt-3 grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{title}</h1>
              <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">{description}</p>
            </div>
            <Link href={actionHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#0C3D4C] transition hover:-translate-y-0.5 hover:bg-[#e9f8fb]">
              {actionLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </header>

        <section aria-labelledby="guide-introduction" className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)] sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <BookOpenCheck size={21} aria-hidden="true" />
              </span>
              <h2 id="guide-introduction" className="text-xl font-extrabold text-[#0C3D4C]">A practical guide</h2>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">{introduction}</p>
          </article>
          <aside className="rounded-2xl border border-[#d7e9ed] bg-[#eaf7f9] p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-[#0C3D4C]">Before you begin</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                  <BadgeCheck size={17} className="mt-0.5 shrink-0 text-[#0289ad]" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section aria-label="Service details" className="mt-8 grid gap-5 md:grid-cols-2">
          {sections.map((section) => (
            <article key={section.title} className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_24px_rgba(12,61,76,0.04)] sm:p-7">
              <h2 className="text-xl font-extrabold text-[#0C3D4C]">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{section.body}</p>
              {section.points?.length > 0 && (
                <ul className="mt-4 space-y-2.5">
                  {section.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65ae31]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>

        <section aria-labelledby="guide-steps" className="mt-8 rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)] sm:p-9">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
              <ListChecks size={21} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">Step by step</p>
              <h2 id="guide-steps" className="mt-1 text-xl font-extrabold text-[#0C3D4C]">A clear way to proceed</h2>
            </div>
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-[#d9edf2] bg-[#f7fbfc] p-4">
                <span className="text-xs font-black tracking-wider text-[#0289ad]">STEP {String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-sm font-extrabold text-[#0C3D4C]">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="guide-faqs" className="mt-8 rounded-[28px] border border-[#d7e9ed] bg-[#F3F0F8] p-6 shadow-[0_8px_24px_rgba(12,61,76,0.05)] sm:p-9">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
              <CircleHelp size={21} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0289ad]">Help & answers</p>
              <h2 id="guide-faqs" className="mt-1 text-xl font-extrabold text-[#0C3D4C]">Frequently asked questions ({faqs.length})</h2>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-xl border border-[#d9edf2] bg-[#f8fbfc] px-5 py-4 open:bg-white">
                <summary className="cursor-pointer text-sm font-bold leading-6 text-[#0C3D4C]">{faq.question}</summary>
                <p className="mt-2 text-sm leading-6 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <nav aria-label="Related service guides" className="mt-8">
          <h2 className="text-xl font-extrabold text-[#0C3D4C]">Explore related guides</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.href} href={item.href} className="group rounded-2xl border border-[#d7e9ed] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#0289ad] hover:shadow-md">
                <h3 className="font-extrabold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{item.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0289ad]">
                  Read guide <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </main>
  );
}
