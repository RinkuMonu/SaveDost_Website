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
    { question: "What is M.ATM?", answer: "M.ATM allows you to perform banking services like cash withdrawal, balance enquiry, and fund transfers through a mini ATM device." },
    { question: " Do I need a bank account?", answer: "Yes, you need an Aadhaar-linked bank account to use M.ATM services." },
    { question: "Is it safe to use M.ATM?", answer: "Yes, all transactions are secure and authenticated using Aadhaar or biometric verification." },
    { question: "Can I transfer money using M.ATM?", answer: "Yes, you can transfer funds to other Aadhaar-linked bank accounts instantly." },
    { question: "What are the transaction limits?", answer: "Transaction limits depend on your bank and KYC details; they are displayed before you confirm any operation." },
    { question: "What if a transaction fails?", answer: "Failed transactions are refunded automatically, or our support team will help resolve it quickly." },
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

      <FAQ faqs={faqs} subheading="Find answers to common questions about micro-ATM services, transactions and support." />
    </>
  );
}

export default Page;
