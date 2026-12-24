import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import AepsReveal from "../../../components/aeps/AepsReveal";
import AepsScrollProgress from "../../../components/aeps/AepsScrollProgress";
import AepsWhatIs from "../../../components/aeps/AepsWhatIs";
import AepsTimeline from "../../../components/aeps/AepsTimeline";
import AepsFaqs from "../../../components/aeps/AepsFaq";
import { aepsContent } from "../../../components/aeps/aepsContent";

<<<<<<< HEAD
function page() {
  const data = {
    id: 1,
    subheading: "AEPS",
    // heading: 'Angootha Lagao, Transaction Pao',
    heading: "Bas Angootha Lagao , Paise Turant Pao",
    // description: 'Quickly transfer funds to your loved ones anytime, anywhere with our secure and reliable Domestic Money Transfer service.',
    description: "Withdraw cash, transfer money and check balance anytime, anywhere using Aadhaar.",
    bgImage: "/aeps/aepsbg.png",
    centerImage: "/aeps/aeps1.png",
  };
  const section2data = {
    img1: "/aeps/aeps.png",
    img2: "/aeps/aeps2.png",
    color: "#FADDE1",
  };

  const aepsData = {
    subheading: "What is AePS ",
    heading: "Aadhaar Enabled Payment System",
    description:
      "AePS allows you to use banking services with just your Aadhaar number and fingerprint no card or PIN required. You can withdraw cash, check your balance, transfer funds, and deposit money safely through authorized service points.",
    features: [
      "finUnique enables retailers to offer AePS services, making banking easier for customers and creating income opportunities for distributors. Our system ensures fast, secure, and reliable transactions.",
      "By expanding AePS services in remote areas, finUnique helps reduce bank dependency and supports digital and financial inclusion across India.",
    ],
  };

  const aepsData2 = {
    subheading: "AePS",
    heading: "Aadhaar Enabled Payment System",
    description:
      "AePS allows you to make secure cash withdrawals, balance checks, transfers, and deposits using Aadhaar authentication at authorized agents.",
    retailer: {
      title: "Aadhaar Enabled Payment System—Retailer Partnership Program",
      features: [
        "Become an AePS retailer and turn your shop into a mini banking point. As an authorized finUnique agent, you can offer essential banking services and earn attractive commissions on every transaction.",
        "Start with minimal investment with just a smartphone and a biometric device. Provide services like cash withdrawal, balance enquiry, fund transfer, and bill payments, making your store the go-to banking hub in your area.",
        "Our retailer program is designed for maximum profit and ease of use. Earn commissions and increase daily footfall with complete training, technical assistance, and secure RBI-approved systems for total peace of mind.",
        "Join thousands of successful retailers across India who are growing their business with AEPS. Enjoy real-time transactions and daily settlements to focus on expanding your business while we manage the technology. Register today as a finUnique AePS retailer and start your journey.",
      ],
      image: "/aeps/e1.png",
    },
    distributor: {
      title: "Aadhaar Enabled Payment System—partnership with Distributors Program",
      features: [
        "Grow a strong and profitable banking network with finUnique’s AePS Distributor Program. As a distributor, you can onboard retailers in your area and earn attractive commissions on every transaction made through your network. This opportunity allows you to expand your reach while becoming a key contributor to digital banking services.",
        "finUnique supports you at every step with professional training, marketing assistance, and reliable technical support. Our proven business model helps you build a steady income while promoting financial inclusion in your region. All you need to get started is basic business understanding and a smartphone.",
        "Boost your business visibility by enabling local retailers to offer essential AePS banking services. By supporting shop owners in serving their customers better, you also grow your own distribution network through a transparent commission structure and real-time performance tracking.",
        "Join finUnique’s trusted network of distributors across India and be part of the digital banking transformation. Take the first step toward financial independence and leadership by becoming an authorized AePS distributor today.",
      ],
      image: "/aeps/e2.png",
    },
  };

  const faqs = [
    {
      question: "What is AEPS?",
      answer:
        "AEPS lets you use your Aadhaar number and fingerprint to do basic banking like cash withdrawal, balance checks, deposits, and fund transfers without a card or PIN.",
    },
    {
      question: " What services can I do through AEPS?",
      answer:
        "You can withdraw cash, deposit money, check balance, view mini statements, and transfer funds to Aadhaar‑linked bank accounts.",
    },
    {
      question: "Do I need a bank card or PIN?",
      answer:
        "No, only your Aadhaar number and biometric (fingerprint) verification are required for AEPS transactions.",
    },
    {
      question: " Is AEPS safe to use?",
      answer:
        "Yes. Transactions use Aadhaar biometric authentication and secure verification, making them safe and simple.",
    },
    {
      question: " Where can I use AEPS?",
      answer:
        "You can use it at AEPS‑enabled service points/agents nearby & no need to visit a bank branch.",
    },
    {
      question: "What documents are needed to start AEPS services?",
      answer:
        "Typically, you need valid identity and address details, PAN, bank account details with IFSC, and a mobile number. Verification may also require KYC and any applicable provider checks.",
    },
    {
      question: "What equipment do I need as an AEPS agent?",
      answer:
        "You need a shop or service point, an Android smartphone or computer, stable internet, and an RD-compatible registered biometric fingerprint device.",
    },
    {
      question: "How can I become an AEPS retailer?",
      answer:
        "Register through the finUnique contact or application journey, complete the required verification and KYC, set up your compatible biometric device, and start after your account is activated.",
    },
    {
      question: "How is this AEPS overview page different from the AEPS Banking portal?",
      answer:
        "This page introduces Aadhaar-enabled banking services, requirements, and setup for visitors, whereas AEPS Banking (/aeps/portal) is the signed-in agent workspace for live transactions and activity logs.",
    },
  ];
  return (
    <>
      <ServiceBanner data={data} />
      {/* <div style={{ backgroundColor: section2data.color }}>
                      <div className='max-w-7xl mx-auto lg:pt-8 px-4 lg:px-0'>
                          <div className='grid grid-cols-1 sm:grid-cols-2'>
                              <div className='flex items-center'>
                                  <Image src={section2data.img1} width={400} height={0} alt=' logo' />
                              </div>
                              <div>
                                  <Image src={section2data.img2} width={600} height={400} alt=' image' className=' ' />
                              </div>
                          </div>
                      </div>
                  </div> */}

      {/* <section className='pt-10 px-0 max-w-7xl mx-auto '>
        <div className="text-left pt-6">
          <p className="text-sm font-semibold text-[#24576C] tracking-widest uppercase">
            WHAT IS
          </p>
          <h3 className="mt-2 pb-6 text-3xl font-bold text-[#175369] sm:text-4xl">
            Aadhaar Enabled Payment System
          </h3>
        </div>
      </section> */}
      {/* <ServicesSection3 data={aepsData} /> */}
      <AepsService />
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0289ad]">
                Start your AEPS journey
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0C3D4C] sm:text-4xl">
                Turn your shop into a trusted Aadhaar banking point
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                With the required account verification and compatible equipment, your existing shop
                can help nearby customers withdraw cash, check balances, and complete eligible
                Aadhaar-based banking services.
              </p>
            </div>
=======
export const metadata = {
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
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0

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
<<<<<<< HEAD
      </section>
      <HowItWorks1 />
      <ComplianceSection />
      {/* <AepsAdvantages /> */}
      {/* <AepsFeatures /> */}
      {/* <Aepskeyfeatures /> */}
      {/* <EligibilityAeps data={aepsData}/> */}
      <EligibilityAeps data={aepsData2} />

      <Video />

      <Aepstransaction />

      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="overflow-hidden rounded-3xl border border-[#d7e9ed] bg-white shadow-[0_10px_28px_rgba(12,61,76,0.06)]">
            <div className="border-b border-[#d7e9ed] bg-[#eef8fa] px-6 py-5 sm:px-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                AePS Operations Matrix
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                What customers can do with Aadhaar biometric banking
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Service</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">What Is Needed</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Debit Card / PIN</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Output / Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Cash Withdrawal", "Aadhaar No., Bank Name, Fingerprint", "Not required", "Cash + RRN transaction receipt"],
                    ["Balance Enquiry", "Aadhaar No., Bank Name, Fingerprint", "Not required", "Current available balance + RRN"],
                    ["Mini Statement", "Aadhaar No., Bank Name, Fingerprint", "Not required", "Recent ledger entries (bank-supported)"],
                    ["Cash Deposit (select banks)", "Aadhaar No., Bank Name, Fingerprint", "Not required", "Deposit confirmation + RRN"],
                  ].map(([svc, need, card, out]) => (
                    <tr key={svc} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">{svc}</th>
                      <td className="px-6 py-4 text-slate-600">{need}</td>
                      <td className="px-6 py-4 font-semibold text-emerald-700">{card}</td>
                      <td className="px-6 py-4 text-slate-600">{out}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              [
                "Biometric Device Readiness",
                "Keep your UIDAI-approved RD-service scanner clean, firmware updated, and connected through a reliable OTG/USB cable to minimise scan failures.",
              ],
              [
                "Timeout & Pending Safety",
                "If a withdrawal returns Timeout or Pending, never hand out cash until final status confirms Success—share the bank RRN so customers can track auto-reversal.",
              ],
              [
                "Privacy & Consent First",
                "Always obtain customer consent before capturing biometric data and never record Aadhaar numbers or fingerprints on paper or personal phones.",
              ],
            ].map(([title, text]) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                Who benefits from AePS services?
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                <li><strong className="text-[#0C3D4C]">Customers:</strong> Access cash withdrawals, balance enquiries, and mini statements using Aadhaar + fingerprint without carrying a debit card.</li>
                <li><strong className="text-[#0C3D4C]">Local Retailers:</strong> Expand neighbourhood shops into convenient assisted banking counters with compliant RD devices.</li>
                <li><strong className="text-[#0C3D4C]">Distributors:</strong> Onboard and support regional retail networks operating under applicable partner and KYC rules.</li>
              </ul>
            </article>
            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                Important limits &amp; regulatory reminders
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                <li>Daily withdrawal limits, bank support, and authentication rules are governed by NPCI, UIDAI, and the customer&apos;s issuing bank.</li>
                <li>Customers must link Aadhaar with their active bank account (and ensure AEPS access is enabled by their bank) before transacting.</li>
                <li>Always issue a receipt displaying the bank RRN and verify Success status before handing out cash.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <ContactBanner />
      <FAQ
        faqs={faqs}
        subheading="Find answers to common questions about AePS services, transactions and support."
      />
    </>
=======
      </div>
    </section>
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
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
