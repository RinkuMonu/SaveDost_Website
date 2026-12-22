"use client";

import React from "react";
import ServiceBanner from "../../../components/ServiceBanner";
import Image from "next/image";
import WhyMicroATM from "../../../components/Bike Insurance/Whymatm";
import FAQ from "../../../components/Bike Insurance/FAQ";
import useReveal from "../../../components/useReveal";

import MatmFeatureImage from "../../../components/MatmFeatureImage";
import CardMotion from "../../../components/CardMotion";

const WrenchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="matm-feature-icon h-6 w-6">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
  </svg>
);

const TagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="matm-feature-icon h-6 w-6">
    <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"></path>
    <path d="M7 7h.01"></path>
  </svg>
);

const RefreshCwIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="matm-feature-icon h-6 w-6">
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
    <path d="M21 3v5h-5"></path>
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
    <path d="M3 21v-5h5"></path>
  </svg>
);

const PackageCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="matm-feature-icon h-6 w-6">
    <path d="m16 16 2 2 4-4"></path>
    <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"></path>
    <path d="M16.5 9.4 7.55 4.24"></path>
    <path d="M3.29 7 12 12l8.71-5"></path>
    <path d="M12 22V12"></path>
  </svg>
);

function Page() {
  const { ref: sectionRef, isVisible } = useReveal({ threshold: 0.2, rootMargin: "0px 0px -10% 0px", once: true });

  const data = {
    id: 1,
    subheading: "Micro ATM",
    heading: "Chhoti Machine, Badi Banking power!",
    description:
      "Withdraw cash, transfer money, and check your balance easily using secure Aadhaar-based banking, anytime, anywhere.",
    bgImage: "/image/matmbg.png",
  };

  const matmData = {
    subheading: "mATM",
    heading: "Instant Banking at Your Location",
    description:
      "mATM enables customers to perform basic banking transactions using a debit card and secure authentication. Easily withdraw cash, check account balance, and complete quick transactions through authorized service points, making banking simple, fast, and accessible everywhere.",
  };

  const section2data = {
    title: "Micro ATM",
    img2: "/image/matm22.png",
    color: "#F7FFDE",
  };

  const features = [
    { icon: <WrenchIcon />, title: "Clear & Transparent Process", description: "Enjoy straightforward commission plans with timely and reliable settlements.", image: "/image/matmimg2.jpg", imagePosition: "center left" },
    { icon: <RefreshCwIcon />, title: "Easy & Fast Onboarding", description: "Get started quickly with a smooth activation process operating directly from your shop.", image: "/image/matmimg2.jpg", imagePosition: "center center" },
    { icon: <TagIcon />, title: "Cost-Effective Micro ATM Solutions", description: "Access Micro ATM devices at an affordable price of just \u20B91,300 + GST, making digital banking simple and accessible.", image: "/image/matmimg2.jpg", imagePosition: "center right" },
    { icon: <PackageCheckIcon />, title: "Round-the-Clock Support", description: "Our dedicated team is available 24/7 to help you whenever you need assistance.", image: "/image/matmimg2.jpg", imagePosition: "top center" },
    { icon: <TagIcon />, title: "Reliable & Secure Technology", description: "Experience smooth and safe digital transactions powered by cutting-edge technology.", image: "/image/matmimg2.jpg", imagePosition: "bottom center" },
    { icon: <PackageCheckIcon />, title: "Trusted Nationwide", description: "Join thousands of retailers and distributors across India who trust finUnique for seamless banking services.", image: "/image/matmimg2.jpg", imagePosition: "30% 40%" },
  ];

  const faqs = [
    { question: "What is mATM (Micro ATM)?", answer: "Micro ATM is a compact handheld card-reading terminal used by local service counters to offer debit-card-based cash withdrawal, balance enquiry, and mini statements." },
    { question: "What do customers need for an mATM transaction?", answer: "Customers need an active debit/ATM card linked to a bank account and must enter their private 4-digit card PIN directly on the device keypad." },
    { question: "How is mATM different from AePS?", answer: "mATM uses a physical debit/ATM card and PIN on a card reader, whereas AePS uses an Aadhaar number and biometric fingerprint scanner." },
    { question: "Is it safe to use mATM?", answer: "Yes, eligible transactions use EMV chip/card authentication and encrypted PIN entry. Never hand over your written PIN or let anyone view you entering it." },
    { question: "What are the transaction limits?", answer: "Withdrawal limits depend on the customer's issuing bank card, daily ATM cap, merchant cash availability, and active partner configuration." },
    { question: "What if a transaction fails after debit?", answer: "Do not hand over cash on Failed or Pending statuses. Save the RRN/receipt—eligible debits generally reverse per bank settlement timelines." },
    { question: "Which services can retailers offer with an mATM device?", answer: "Supported terminals typically enable cash withdrawal, balance enquiry, and mini statements with digital/printed transaction receipts." },
    { question: "Does a retailer need internet connectivity to run mATM?", answer: "Yes, a stable mobile data or Wi-Fi connection paired via Bluetooth/USB to the companion app is required for live bank authorisation." },
    { question: "Why should customers always ask for an mATM receipt?", answer: "The receipt records the date, masked card digits, amount, status, and RRN reference needed to track or dispute any delayed debit." },
  ];

  return (
    <>
      <ServiceBanner data={data} />
      <div style={{ backgroundColor: section2data.color }}>
        <div className="max-w-7xl mx-auto lg:pt-8 lg:px-0 ">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="flex items-center">
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-aboreto text-4xl md:text-5xl lg:text-6xl font-medium">
                  {section2data.title}
                </span>
              </div>
            </div>
            <div className="flex">
              <Image src={section2data.img2} width={500} height={200} alt=" image" className="ml-auto" />
            </div>
          </div>
        </div>
      </div>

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

      {/* finUnique mATM Services & Benefits */}
      <section className="bg-[#F8FAFC] py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
              finUnique Micro ATM (mATM)
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0C3D4C] sm:text-3xl">
              Turn Your Shop Into a Mini-ATM &amp; Earn Commission
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
              Offer instant debit-card cash withdrawals and balance enquiries to customers in your neighborhood using a compact finUnique mATM device.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "All Debit Cards Supported", desc: "Accepts RuPay, Visa, and Mastercard debit cards from any Indian bank." },
              { title: "Instant Cash Withdrawal", desc: "Customers can withdraw cash securely with chip & PIN verification in seconds." },
              { title: "Balance Enquiry", desc: "Check bank account balance on the spot with instant digital/printed receipts." },
              { title: "Attractive Merchant Earnings", desc: "Earn instant commission on every mATM transaction with fast wallet settlement." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <h3 className="text-base font-semibold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
  );
}

export default Page;
