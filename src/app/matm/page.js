"use client";

import React from "react";
import ServiceBanner from "../../../components/ServiceBanner";
import Image from "next/image";
import WhyMicroATM from "../../../components/Bike Insurance/Whymatm";
import FAQ from "../../../components/Bike Insurance/FAQ";
import useReveal from "../../../components/useReveal";
import RevealCard from "../../../components/RevealCard";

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
  const [activeCard, setActiveCard] = React.useState(null);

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
    { icon: <PackageCheckIcon />, title: "Trusted Nationwide", description: "Join thousands of retailers and distributors across India who trust SaveDost for seamless banking services.", image: "/image/matmimg2.jpg", imagePosition: "30% 40%" },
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
              Benefits of Micro ATM with SaveDost
            </h2>
            <p className="text-lg text-zinc-600 mt-2 max-w-2xl mx-auto">
              We help you expand your digital services business with reliable technology, secure
              transactions, and dedicated support you can trust for everyday banking services.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-[minmax(0,42%)_minmax(0,58%)] lg:gap-12 xl:gap-14">
            <div className="matm-feature-image mx-auto w-full max-w-[460px] lg:max-w-none">
              <div className="matm-feature-float relative aspect-[4/5] w-full max-h-[320px] overflow-hidden rounded-[24px] shadow-[0_20px_50px_rgba(12,61,76,0.14)] md:max-h-none">
                <Image src="/image/matmimg2.jpg" alt="High-performance sports car" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 460px, 42vw" className="object-cover" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6">
              {features.map((feature, index) => (
                <RevealCard
                  key={feature.title}
                  image={feature.image}
                  imagePosition={feature.imagePosition}
                  active={activeCard === index}
                  onToggle={(next) => setActiveCard(next ? index : null)}
                  className="matm-feature-card group h-full rounded-[16px] border border-[#dce9ee] bg-white p-5 shadow-[0_8px_24px_rgba(12,61,76,0.04)] sm:p-6"
                  style={{ transitionDelay: `${800 + index * 120}ms` }}
                >
                  <div className="matm-feature-icon-wrap mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf6fb] text-[#026381]">
                    {feature.icon}
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-zinc-800 transition-colors duration-300">{feature.title}</h3>
                  <p className="text-zinc-600 transition-colors duration-300">{feature.description}</p>
                </RevealCard>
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

          .matm-features-section.is-visible .matm-feature-float {
            animation: matm-float 6s ease-in-out 0.8s infinite;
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

          :global(.matm-feature-card.reveal-card) {
            position: relative;
            overflow: hidden;
            isolation: isolate;
            transition: opacity 700ms ease-out, transform 500ms ease-out, border-color 250ms ease, box-shadow 500ms ease-out;
          }

          :global(.matm-feature-card .reveal-card-media) {
            position: absolute;
            inset: 0;
            z-index: 0;
            pointer-events: none;
          }

          :global(.matm-feature-card .reveal-card-img) {
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: 0;
            transform: scale(1.08);
            transition: opacity 550ms ease-out, transform 550ms ease-out;
          }

          :global(.matm-feature-card .reveal-card-overlay) {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(12, 61, 76, 0.72) 0%, rgba(12, 61, 76, 0.84) 100%);
            opacity: 0;
            transition: opacity 550ms ease-out;
          }

          :global(.matm-feature-card .reveal-card-content) {
            position: relative;
            z-index: 1;
            display: block;
          }

          :global(.matm-feature-card.is-active .reveal-card-img),
          :global(.matm-feature-card.is-active .reveal-card-overlay) {
            opacity: 1;
          }

          :global(.matm-feature-card.is-active .reveal-card-img) {
            transform: scale(1);
          }

          :global(.matm-feature-card.is-active) {
            border-color: #00a8e8;
            box-shadow: 0 16px 38px rgba(12, 61, 76, 0.18), 0 0 0 1px rgba(0, 168, 232, 0.25), 0 0 24px rgba(0, 168, 232, 0.18);
          }

          :global(.matm-feature-card.is-active h3),
          :global(.matm-feature-card.is-active p),
          :global(.matm-feature-card.is-active .matm-feature-icon-wrap) {
            color: #ffffff;
          }

          :global(.matm-feature-card.is-active .matm-feature-icon-wrap) {
            background-color: rgba(255, 255, 255, 0.16);
          }

          @media (hover: hover) and (pointer: fine) {
            :global(.matm-feature-card:hover),
            :global(.matm-feature-card:focus-visible) {
              transform: translateY(-6px) !important;
              border-color: #00a8e8;
              box-shadow: 0 16px 38px rgba(12, 61, 76, 0.18), 0 0 0 1px rgba(0, 168, 232, 0.25), 0 0 24px rgba(0, 168, 232, 0.18);
            }
            :global(.matm-feature-card:hover .reveal-card-img),
            :global(.matm-feature-card:focus-visible .reveal-card-img),
            :global(.matm-feature-card:hover .reveal-card-overlay),
            :global(.matm-feature-card:focus-visible .reveal-card-overlay) {
              opacity: 1;
            }
            :global(.matm-feature-card:hover .reveal-card-img),
            :global(.matm-feature-card:focus-visible .reveal-card-img) {
              transform: scale(1);
            }
            :global(.matm-feature-card:hover h3),
            :global(.matm-feature-card:hover p),
            :global(.matm-feature-card:hover .matm-feature-icon-wrap),
            :global(.matm-feature-card:focus-visible h3),
            :global(.matm-feature-card:focus-visible p),
            :global(.matm-feature-card:focus-visible .matm-feature-icon-wrap) {
              color: #ffffff;
            }
            :global(.matm-feature-card:hover .matm-feature-icon-wrap),
            :global(.matm-feature-card:focus-visible .matm-feature-icon-wrap) {
              background-color: rgba(255, 255, 255, 0.16);
              transform: scale(1.1) rotate(-6deg);
            }
          }

          @keyframes matm-float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }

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
            :global(.matm-feature-card .reveal-card-img),
            :global(.matm-feature-card .reveal-card-overlay) {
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
      <FAQ faqs={faqs} subheading="Find answers to common questions about micro-ATM services, transactions and support." />
    </>
  );
}

export default Page;
