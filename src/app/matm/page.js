import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Banknote,
  Briefcase,
  Building2,
  Clock,
  CreditCard,
  FileText,
  HelpCircle,
  Home,
  Lock,
  MapPin,
  Receipt,
  ShieldCheck,
  Store,
  TrendingUp,
  User,
  Wallet,
} from "lucide-react";
import MatmReveal from "../../../components/MatmReveal";
import MatmScrollProgress from "../../../components/matm/MatmScrollProgress";
import MatmFaqs from "../../../components/matm/MatmFaqs";
import { matmContent } from "../../../components/matm/matmContent";

export const metadata = {
  title: "Micro ATM (mATM) Services | Finunique",
  description:
    "mATM services by Finunique for cash withdrawal, balance enquiry and mini statement at neighbourhood service points.",
};

const ICONS = {
  Banknote,
  Briefcase,
  Building2,
  Clock,
  CreditCard,
  FileText,
  HelpCircle,
  Home,
  Lock,
  MapPin,
  Receipt,
  ShieldCheck,
  Store,
  TrendingUp,
  User,
  Wallet,
};

function sectionHead(section) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
        {section.eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">{section.heading}</h2>
      {section.intro && (
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{section.intro}</p>
      )}
    </div>
  );
}

function CardItem({ card }) {
  const Icon = ICONS[card.icon] || HelpCircle;
  return (
    <article className="rounded-2xl border border-[#d7e9ed] bg-white p-5 shadow-sm matm-card data-reveal">
      <div
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#026381]/10 text-[#026381] mb-3 data-reveal"
        data-icon-pop
      >
        <Icon size={18} aria-hidden="true" />
      </div>
      <h3 className="text-base font-extrabold text-[#0C3D4C]">{card.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{card.text}</p>
    </article>
  );
}

function CardsSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] px-6 py-12 sm:px-10 lg:px-14 lg:py-16 data-reveal">
      {sectionHead(section)}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 data-stagger">
        {section.cards.map((card) => (
          <CardItem key={card.title} card={card} />
        ))}
      </div>
    </section>
  );
}

function StepsSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] bg-[#0C3D4C] px-6 py-12 sm:px-10 lg:px-14 lg:py-16 data-reveal">
      <div className="max-w-2xl">
        <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#9de4ef]">
          {section.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">{section.heading}</h2>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 data-stagger">
        {section.steps.map((step, index) => (
          <article
            key={step.title}
            className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 matm-card step-card data-reveal"
          >
            <span className="text-xs font-black tracking-[.15em] text-[#91d05a]">
              STEP {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2.5 text-base font-extrabold text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/85">{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TextSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] px-6 py-12 sm:px-10 lg:px-14 lg:py-16 data-reveal">
      {sectionHead(section)}
      <div className="mt-8 space-y-6">
        {section.paragraphs.map((paragraph, index) => (
          <p key={index} className="leading-7 text-slate-600">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

function TableSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] bg-[#f7fbfc] px-6 py-12 sm:px-10 lg:px-14 lg:py-14 data-reveal">
      {sectionHead(section)}
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)] data-reveal">
        <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
          <h2 className="text-xl font-extrabold text-[#0C3D4C]">{section.heading}</h2>
          <p className="mt-1 text-sm text-slate-600">{section.intro}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[#0c3d4c] text-white">
              <tr>
                {section.columns.map((column) => (
                  <th key={column} scope="col" className="px-6 py-3.5 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3f0f3]">
              {section.rows.map((row) => (
                <tr key={row[0]} className="hover:bg-[#f7fbfc]">
                  <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">
                    {row[0]}
                  </th>
                  {row.slice(1).map((cell, index) => (
                    <td key={index} className="px-6 py-4 text-slate-600">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function FaqSection({ section }) {
  return (
    <section className="border-t border-[#e1edef] bg-[#f6fafb] px-6 py-12 sm:px-10 lg:px-14 lg:py-14 data-reveal">
      <div className="max-w-2xl">
        <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
          Helpful Answers ({section.faqs.length})
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
          {section.heading}
        </h2>
      </div>
      <MatmFaqs faqs={section.faqs} />
    </section>
  );
}

function ClosingSection({ section }) {
  return (
    <section className="border-t border-[#dcebed] bg-[#eef8fa] px-6 py-16 sm:px-10 lg:px-14 lg:py-24 data-reveal">
      <div className="max-w-[1300px] mx-auto">
        <div className="relative rounded-[3rem] border border-[#d7e9ed]/60 bg-gradient-to-b from-white to-[#eaf6f9] shadow-sm p-8 sm:p-12 lg:p-16 overflow-hidden">
          <div
            className="absolute top-0 left-0 w-24 h-24 rounded-full bg-[#0289ad]/10 blur-[60px] -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-[#0289ad]/10 blur-[60px] translate-x-1/2 translate-y-1/2"
            aria-hidden="true"
          />

          <div className="relative z-10 grid gap-8 md:gap-10 lg:gap-12 md:grid-cols-2 items-start">
            {/* Photo column: first in source so it stacks on top on mobile */}
            <div className="md:order-2 matm-slide-in-right data-reveal">
              <div className="relative overflow-hidden rounded-[56px_24px_24px_56px] border border-[#9de4ef]/70 bg-white shadow-lg">
                <Image
                  src="/matm/matm-closing.png"
                  width={700}
                  height={525}
                  alt="Finunique mATM closing banking service"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 520px, 640px"
                  className="w-full h-auto object-cover block"
                />
                <div
                  className="absolute inset-0 rounded-[56px_24px_24px_56px] border border-[#0289ad]/20 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Content column */}
            <div className="md:order-1 matm-slide-in-left data-reveal space-y-6 lg:space-y-8">
              <Image
                src="/logo.png"
                width={48}
                height={48}
                alt="Finunique"
                className="h-12 w-12 object-contain"
              />
              <div className="space-y-2">
                <p className="text-[#0C3D4C] font-bold text-lg sm:text-xl leading-tight">
                  Start mATM banking with
                </p>
                <div className="flex items-end gap-2">
                  <p className="text-[#026381] font-extrabold text-3xl sm:text-4xl leading-tight">
                    Finunique
                  </p>
                  <div className="w-24 h-1 bg-[#0289ad] rounded-full mb-1" aria-hidden="true" />
                </div>
              </div>
              <p className="leading-7 text-slate-600 max-w-lg sm:max-w-none">
                Cash withdrawal, balance enquiry, and mini statement at your neighbourhood through
                trusted local service points. With a debit card, your PIN, and instant receipts,
                everyday banking is simple, safe, and close to home.
              </p>
              <div className="flex flex-wrap gap-4 data-stagger">
                {[
                  { label: "Cash Withdrawal", icon: CreditCard },
                  { label: "Balance Enquiry", icon: Wallet },
                  { label: "Mini Statement", icon: Receipt },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex flex-col items-center data-reveal"
                      data-icon-pop
                    >
                      <div className="w-10 h-10 rounded-full bg-[#dff3f7] flex items-center justify-center text-[#026381] mb-2">
                        <Icon size={17} aria-hidden="true" />
                      </div>
                      <span className="text-[#0C3D4C] font-bold text-sm leading-tight">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div
                className="mx-auto sm:mx-0 inline-flex items-center gap-1.5 rounded-full bg-[#026381] px-5 py-2 text-xs font-semibold text-white shadow-sm"
                style={{ cursor: "default" }}
              >
                Visit a Finunique mATM Point
                <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
<<<<<<< HEAD

      <section className="bg-white py-4 md:pt-6 md:pb-16">
        <div className="bg-blue-50 shadow-lg rounded-lg max-w-6xl mx-auto px-8 lg:px-0 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
          <div className="mt-6 md:mt-0 relative">
            <Image src="/aeps/matm3d.png" alt="Example image" width={400} height={400} className="mx-auto object-cover" />
          </div>
          <div className="md:pl-16 py-10">
            <p className="text-base font-semibold text-[#0C3D4C] tracking-wider">{matmData?.subheading}</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-[#0C3D4C]">{matmData.heading}</h2>
            <p className="mt-6 text-[#5D5D5D] leading-relaxed">{matmData.description}</p>
          </div>
        </div>
      </section>

      <section ref={sectionRef} className={`matm-features-section w-full overflow-x-clip bg-white ${isVisible ? "is-visible" : ""}`}>
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 md:py-16 lg:px-8 lg:py-20">
          <div className="matm-feature-heading mb-10 text-center md:mb-12">
            <h2 className="text-2xl lg:text-4xl font-bold text-[#0C3D4C] leading-tight mb-4">
              Benefits of Micro ATM with finUnique
            </h2>
            <p className="text-lg text-zinc-600 mt-2 max-w-2xl mx-auto">
              We help you expand your digital services business with reliable technology, secure
              transactions, and dedicated support you can trust for everyday banking services.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-[minmax(0,42%)_minmax(0,58%)] lg:gap-12 xl:gap-14">
            <div className="matm-feature-image mx-auto w-full max-w-[460px] lg:max-w-none">
              <MatmFeatureImage />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6">
              {features.map((feature, index) => (
                <CardMotion
                  key={feature.title}
                  image={feature.image}
                  imagePosition={feature.imagePosition}
                  className="matm-feature-card card-motion-card group h-full rounded-[16px] border border-[#dce9ee] bg-white p-5 shadow-[0_8px_24px_rgba(12,61,76,0.04)] sm:p-6"
                  style={{ transitionDelay: `${800 + index * 120}ms` }}
                >
                  <div className="matm-feature-icon-wrap mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf6fb] text-[#026381]">
                    {feature.icon}
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-zinc-800 transition-colors duration-300">{feature.title}</h3>
                  <p className="text-zinc-600 transition-colors duration-300">{feature.description}</p>
                </CardMotion>
              ))}
            </div>
          </div>
        </div>

        <style jsx>{`
          .matm-feature-image,
          .matm-feature-heading,
          :global(.matm-feature-card) {
            opacity: 1;
            transform: none;
          }

          .matm-features-section[data-reveal-ready="true"] .matm-feature-image,
          .matm-features-section[data-reveal-ready="true"] .matm-feature-heading,
          .matm-features-section[data-reveal-ready="true"] :global(.matm-feature-card) {
            opacity: 0;
            will-change: transform, opacity;
          }

          .matm-features-section[data-reveal-ready="true"] .matm-feature-heading {
            transform: translateY(20px);
            transition: opacity 700ms ease-out, transform 700ms ease-out;
          }

          .matm-features-section[data-reveal-ready="true"] .matm-feature-image {
            transform: translateX(-40px) scale(0.95);
            transition: opacity 800ms ease-out, transform 800ms ease-out;
          }

          .matm-features-section[data-reveal-ready="true"] :global(.matm-feature-card) {
            transform: translateY(30px);
          }

          .matm-features-section.is-visible .matm-feature-image,
          .matm-features-section.is-visible .matm-feature-heading,
          .matm-features-section.is-visible :global(.matm-feature-card) {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }


          .matm-feature-icon-wrap {
            transition: background-color 250ms ease, color 250ms ease, transform 250ms ease;
            transform-origin: center;
          }

          .matm-features-section[data-reveal-ready="true"] .matm-feature-icon-wrap {
            transform: scale(0.6);
          }

          .matm-features-section.is-visible .matm-feature-icon-wrap {
            animation: matm-icon-pop 500ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
            animation-delay: inherit;
          }

          :global(.matm-feature-card.card-motion) {
            transition: opacity 700ms ease-out, transform 500ms ease-out, border-color 250ms ease, box-shadow 500ms ease-out, background-color 300ms ease;
          }
          :global(.matm-feature-card.card-motion .card-motion-content) { position: relative; z-index: 2; display: block; }


          @keyframes matm-icon-pop {
            0% { transform: scale(0.6); }
            70% { transform: scale(1.08); }
            100% { transform: scale(1); }
          }

          @media (prefers-reduced-motion: reduce) {
            .matm-feature-image,
            .matm-feature-heading,
            .matm-feature-icon-wrap,
            .matm-feature-float,
            :global(.matm-feature-card),
            :global(.matm-feature-card .card-motion-img),
            :global(.matm-feature-card .card-motion-overlay) {
              transition: opacity 250ms ease !important;
              transform: none !important;
              animation: none !important;
            }
            .matm-features-section[data-reveal-ready="true"] .matm-feature-image,
            .matm-features-section[data-reveal-ready="true"] .matm-feature-heading,
            .matm-features-section[data-reveal-ready="true"] :global(.matm-feature-card) {
              opacity: 1;
            }
          }
        `}</style>
      </section>

      <WhyMicroATM />

      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="overflow-hidden rounded-3xl border border-[#d7e9ed] bg-white shadow-[0_10px_28px_rgba(12,61,76,0.06)]">
            <div className="border-b border-[#d7e9ed] bg-[#eef8fa] px-6 py-5 sm:px-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Side-by-Side Comparison
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                mATM (Card + PIN) vs AePS (Aadhaar + Biometric)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Offering both options helps your shop serve customers with or without debit cards.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Feature</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Micro ATM (mATM)</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">AePS Banking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Authentication method", "Debit / ATM Card (EMV/Magstripe) + PIN", "Aadhaar Number + Fingerprint Scan"],
                    ["Required shop hardware", "Bluetooth/USB Micro ATM device", "RD-registered biometric scanner"],
                    ["Card needed by customer", "Yes (RuPay / Visa / Mastercard debit*)", "No card needed"],
                    ["Core services", "Cash withdrawal, balance enquiry, mini statement", "Cash withdrawal, balance enquiry, mini statement"],
                    ["Best suited for", "Cardholders & busy ATM-gap areas", "Customers without cards or with Aadhaar-linked banks"],
                  ].map(([f, matm, aeps]) => (
                    <tr key={f} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">{f}</th>
                      <td className="px-6 py-4 text-slate-600">{matm}</td>
                      <td className="px-6 py-4 text-slate-600">{aeps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-[#e3f0f3] bg-[#f9fcfd] px-6 py-3 text-xs text-slate-500">
              *Supported card networks and withdrawal limits depend on the active mATM device
              provider and issuing bank rules.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["STEP 01", "Pair mATM Device", "Connect the handheld card reader cleanly via Bluetooth/USB to the companion app."],
              ["STEP 02", "Insert / Swipe Debit Card", "Choose Cash Withdrawal, Balance Enquiry, or Mini Statement and insert the customer's card."],
              ["STEP 03", "Customer Enters PIN", "Let the customer enter their ATM PIN privately on the device keypad—never ask for it aloud."],
              ["STEP 04", "Verify & Share Receipt", "Disburse cash only after Success displays, and provide the printed or digital RRN receipt."],
            ].map(([step, title, text]) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-5 shadow-sm"
              >
                <span className="text-xs font-black tracking-[0.14em] text-[#0289ad]">{step}</span>
                <h3 className="mt-2.5 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                Practical mATM use cases
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                <li><strong className="text-[#0C3D4C]">Cardholding Customers:</strong> Withdraw cash or check balances using a debit/ATM card close to home when ATMs are distant or empty.</li>
                <li><strong className="text-[#0C3D4C]">Retail Shop Owners:</strong> Offer card-based micro-ATM withdrawals alongside daily goods and bill-payment services.</li>
                <li><strong className="text-[#0C3D4C]">Small Businesses:</strong> Keep digital transaction receipts with bank RRNs for clear cash-drawer reconciliation.</li>
              </ul>
            </article>
            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                Card-PIN safety, statuses &amp; limitations
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                <li>Customers should always enter their 4-digit ATM PIN privately on the terminal keypad—never disclose PINs aloud.</li>
                <li>Do NOT dispense cash on Pending, Timeout, or Failed statuses; share the RRN receipt so customers can track bank reversal.</li>
                <li>Daily withdrawal caps depend on the customer&apos;s issuing bank card limits, cash availability, and active partner configuration.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <FAQ faqs={faqs} subheading="Find answers to common questions about micro-ATM services, transactions and support." />
    </>
=======
    </section>
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
  );
}

function Section({ section }) {
  switch (section.kind) {
    case "cards":
      return <CardsSection section={section} />;
    case "steps":
      return <StepsSection section={section} />;
    case "table":
      return <TableSection section={section} />;
    case "text":
      return <TextSection section={section} />;
    case "faq":
      return <FaqSection section={section} />;
    case "closing":
      return <ClosingSection section={section} />;
    default:
      return null;
  }
}

export default function MatmPage() {
  const { hero, sections } = matmContent;

  return (
    <main className="bg-[#f1f8fa] px-4 pt-4 pb-16 sm:px-6 lg:px-8">
      <MatmReveal />
      <MatmScrollProgress />
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#d9e9ec] bg-white shadow-[0_18px_45px_rgba(12,61,76,.07)]">
        <Link href="/" className="mt-6 mb-8 pl-6 sm:pl-10 lg:pl-14 block text-sm text-[#0289ad]">
          &larr; Back
        </Link>

        <section className="grid items-center gap-10 bg-[#eef8fa] px-6 py-12 sm:px-10 lg:grid-cols-[1.08fr_.92fr] lg:px-14 lg:py-16 data-reveal">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
              {hero.eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              {hero.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">{hero.tagline}</p>
          </div>
          <div className="mx-auto max-w-md rounded-2xl bg-[#eef8fa] p-4 shadow-sm data-reveal lg:max-w-none">
            <Image
              src={hero.image}
              width={600}
              height={450}
              alt={hero.imageAlt}
              sizes="(max-width: 1024px) 90vw, 600px"
              className="max-w-full h-auto object-contain block mx-auto rounded-xl"
            />
          </div>
        </section>

        {sections.map((section) => (
          <Section key={section.id} section={section} />
        ))}
      </div>
    </main>
  );
}
