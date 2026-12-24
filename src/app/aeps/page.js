import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import AepsReveal from "../../../components/aeps/AepsReveal";
import AepsScrollProgress from "../../../components/aeps/AepsScrollProgress";
import AepsWhatIs from "../../../components/aeps/AepsWhatIs";
import AepsTimeline from "../../../components/aeps/AepsTimeline";
import AepsFaqs from "../../../components/aeps/AepsFaq";
import { aepsContent } from "../../../components/aeps/aepsContent";

const originalPageMetadata = {
  title: "AEPS Banking | Finunique",
  description:
    "Aadhaar Enabled Payment System (AEPS) banking services by Finunique for cash withdrawal, balance enquiry and mini statement.",
};

function sectionHead({ eyebrow, heading, text }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
        {heading}
      </h2>
      {text && <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">{text}</p>}
    </div>
  );
}

function CardItem({ number, title, description }) {
  return (
    <article
      className="relative min-h-[260px] overflow-hidden rounded-[20px] border border-[#d6e8ee] bg-white p-7 matm-card data-reveal flex flex-col transition-all duration-250 hover:border-[#0e7490] hover:shadow-[0_12px_30px_rgba(14,116,144,0.15)] hover:-translate-y-6"
      style={{ height: "auto" }}
    >
      <div
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#026381]/10 text-[#026381] data-reveal"
        data-icon-pop
      >
        <span className="text-[12px] font-bold">{number}</span>
      </div>
      <div className="flex-1" />
      <h3 className="mt-6 text-[clamp(20px,1.6vw,24px)] font-extrabold text-[#0C3D4C] leading-[1.25] overflow-wrap-break-word hyphens-manual word-break-normal">
        {title}
      </h3>
      <p className="mt-3 text-[15px] leading-[1.6] text-slate-600">{description}</p>
    </article>
  );
}

function HeroSection() {
  const { hero } = aepsContent;
  return (
    <section className="bg-[#eef8fa] px-6 pt-6 pb-12 sm:px-10 lg:px-14 lg:pt-8 lg:pb-16 border-b border-[#dcebed] data-reveal">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-4 pl-6 sm:pl-10 lg:pl-14 block text-sm font-medium text-[#0289ad] hover:underline transition-transform duration-250"
        >
          <span className="inline-block hover:-translate-x-[-2px] transition-transform duration-250">
            &larr;
          </span>{" "}
          Back
        </Link>
        <div className="mt-0 grid gap-8 lg:gap-10 lg:grid-cols-[1.15fr_1fr] items-center">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              {hero.eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              {hero.heading}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">{hero.text}</p>
          </div>
          <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-[#cfe5eb] bg-white p-2 shadow-sm data-reveal lg:max-w-none">
            <Image
              src={hero.image}
              width={700}
              height={525}
              alt={hero.imageAlt}
              sizes="(max-width: 1024px) 90vw, 700px"
              className="w-full h-auto object-cover block rounded-xl"
            />
          </div>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-4 data-stagger">
          {hero.stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-xl border border-[#d7e9ed] bg-white p-5 matm-card data-reveal"
            >
              <p className="text-xs font-bold text-[#026381] uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="mt-1 text-sm font-extrabold text-[#0C3D4C]">{stat.value}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] px-6 py-12 sm:px-10 lg:px-14 lg:py-16 data-reveal">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] items-center">
          <div className="relative group data-reveal">
            <Image
              src={section.image}
              width={700}
              height={525}
              alt={section.imageAlt}
              sizes="(max-width: 1024px) 90vw, 700px"
              className="w-full h-auto object-cover block rounded-2xl shadow-lg border border-[#cfe5eb]"
            />
            <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-sm border border-[#cfe5eb]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="text-xs font-bold text-[#026381]">{section.badgeCaption}</span>
            </div>
          </div>
          <div className="space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              {section.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
              {section.heading}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">{section.text}</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-2 data-stagger">
              {section.chips.map((chip) => (
                <article
                  key={chip.number}
                  className="rounded-xl border border-[#d7e9ed] bg-white p-4 matm-card data-reveal"
                  data-icon-pop
                >
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#026381] text-white mb-2">
                    <span className="text-[10px] font-bold">{chip.number}</span>
                  </div>
                  <p className="text-sm font-extrabold text-[#0C3D4C] leading-tight">
                    {chip.title}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatIsAEPSSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] px-6 py-12 sm:px-10 lg:px-14 lg:py-16 bg-[#f6fafb] data-reveal">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div className="space-y-6">
            <AepsWhatIs section={section} />
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#d7e9ed] bg-white p-8 shadow-sm data-reveal">
              <p className="leading-7 text-slate-600">{section.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdvantagesSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] px-6 py-12 sm:px-10 lg:px-14 lg:py-16 data-reveal">
      <div className="mx-auto max-w-7xl">
        {sectionHead(section)}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 data-stagger align-items-stretch">
          {section.cards.map((card) => (
            <CardItem
              key={card.number}
              number={card.number}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilitiesSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] px-6 py-12 sm:px-10 lg:px-14 lg:py-16 data-reveal">
      <div className="mx-auto max-w-7xl">
        {sectionHead(section)}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 data-stagger">
          {section.cards.map((card) => (
            <article
              key={card.number}
              className="relative rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm matm-card data-reveal group"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-black text-[#026381]">{card.number}</span>
                <ArrowRight
                  size={14}
                  strokeWidth={2}
                  className="text-slate-300 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm font-extrabold text-[#0C3D4C] leading-tight">{card.title}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] px-6 py-12 sm:px-10 lg:px-14 lg:py-20 bg-[#eef8fa] data-reveal">
      <div className="mx-auto max-w-7xl">
        <AepsTimeline steps={section.steps} />
      </div>
    </section>
  );
}

function UseCaseCard({ card, number }) {
  return (
    <article
      className="relative min-w-0 overflow-hidden rounded-[24px] border border-[#cfe5eb] bg-white shadow-sm data-reveal aeps-usecase-card h-[400px] sm:h-[420px] lg:h-[460px]"
      style={{ width: "100%" }}
    >
      <div className="absolute inset-0 z-0 overflow-hidden rounded-[24px]">
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          className="w-full h-full object-cover block aeps-usecase-image"
          sizes="(max-width: 1024px) 90vw, 560px"
          loading="lazy"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[rgba(7,38,56,0.92)] to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[rgba(7,38,56,0.82)] z-20 aeps-usecase-overlay-hover"
          aria-hidden="true"
        />
      </div>
      <div className="absolute left-4 top-4 z-30 inline-flex items-center justify-center rounded-xl bg-white px-3 py-1.5 text-[10px] font-bold text-[#026381] shadow-sm aeps-usecase-badge">
        {number}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 z-30 flex flex-col justify-end gap-10 aeps-usecase-content">
        <span className="text-[#8fe3f2] text-[10px] font-bold uppercase tracking-wider">
          USE CASE
        </span>
        <h3 className="mt-0 mb-0 text-[22px] font-extrabold text-white leading-[1.25] drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] aeps-usecase-title">
          {card.title}
        </h3>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-[1px] bg-white/35 shrink-0 aeps-usecase-divider" />
          <p className="mt-0 text-[15px] leading-[1.55] text-white/92 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] aeps-usecase-description">
            {card.description}
          </p>
        </div>
      </div>
    </article>
  );
}

function UseCasesSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] px-6 py-12 sm:px-10 lg:px-14 lg:py-16 data-reveal">
      <div className="mx-auto max-w-7xl">
        <div className="relative grid gap-12 lg:grid-cols-[0.28fr_minmax(0,1fr)] items-start">
          <div className="space-y-5 data-reveal lg:sticky lg:top-24 min-w-0">
            {sectionHead({
              eyebrow: section.eyebrow,
              heading: section.heading,
              text: section.text,
            })}
          </div>
          <div className="grid grid-cols-1 sm:gap-16 md:grid-cols-2 md:gap-20 lg:grid-cols-3 lg:gap-20 min-w-0 data-stagger">
            {section.cards.map((card, i) => (
              <UseCaseCard key={card.title} card={card} number={`0${i + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection({ section }) {
  return (
    <section className="border-t border-[#e1edef] px-6 py-12 sm:px-10 lg:px-14 lg:py-16 bg-[#f6fafb] data-reveal">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] items-start">
          <div className="space-y-5 data-reveal">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              {section.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
              {section.heading}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">{section.text}</p>
          </div>
          <div className="space-y-3 data-stagger">
            <AepsFaqs faqs={section.faqs} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Section({ section }) {
  switch (section.id) {
    case "experience":
      return <ExperienceSection section={section} />;
    case "what-is-aeps":
      return <WhatIsAEPSSection section={section} />;
    case "advantages":
      return <AdvantagesSection section={section} />;
    case "capabilities":
      return <CapabilitiesSection section={section} />;
    case "how-it-works":
      return <HowItWorksSection section={section} />;
    case "use-cases":
      return <UseCasesSection section={section} />;
    case "faq":
      return <FAQSection section={section} />;
    default:
      return null;
  }
}

export default function AepsPage() {
  const { hero, sections } = aepsContent;

  return (
    <main className="bg-[#f1f8fa] px-4 pt-4 pb-16 sm:px-6 lg:px-8">
      <AepsReveal />
      <AepsScrollProgress />
      <HeroSection />
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-[0_18px_45px_rgba(12,61,76,.07)]">
        {sections.map((section) => (
          <Section key={section.id} section={section} />
        ))}
      </div>
    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/aeps", originalPageMetadata);
