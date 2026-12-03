"use client";
import React, { useEffect, useRef, useState } from "react";
import ServiceBanner from "../../../components/ServiceBanner";
import Image from "next/image";
import WhyMicroATM from "../../../components/Bike Insurance/Whymatm";
import FAQ from "../../../components/Bike Insurance/FAQ";

const WrenchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="matm-feature-icon h-6 w-6"
  >
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
  </svg>
);

const TagIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="matm-feature-icon h-6 w-6"
  >
    <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"></path>
    <path d="M7 7h.01"></path>
  </svg>
);

const RefreshCwIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="matm-feature-icon h-6 w-6"
  >
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
    <path d="M21 3v5h-5"></path>
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
    <path d="M3 21v-5h5"></path>
  </svg>
);

const PackageCheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="matm-feature-icon h-6 w-6"
  >
    <path d="m16 16 2 2 4-4"></path>
    <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"></path>
    <path d="M16.5 9.4 7.55 4.24"></path>
    <path d="M3.29 7 12 12l8.71-5"></path>
    <path d="M12 22V12"></path>
  </svg>
);

const FeatureCard = ({ icon, title, children, delay = 0 }) => (
  <article className="matm-feature-card group h-full rounded-[16px] border border-[#dce9ee] bg-white p-5 shadow-[0_8px_24px_rgba(12,61,76,0.04)] sm:p-6" style={{ transitionDelay: `${delay}ms` }}>
    <div className="matm-feature-icon-wrap mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf6fb] text-[#026381]">
      {icon}
    </div>
    <h3 className="mb-2 text-xl font-bold text-zinc-800">{title}</h3>
    <p className="text-zinc-600">{children}</p>
  </article>
);
function Page() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const data = {
    id: 1,
    subheading: "Micro ATM",
    heading: "Chhoti Machine, Badi Banking power!",
    description:
      "Withdraw cash, transfer money, and check your balance easily using secure Aadhaar-based banking, anytime, anywhere.",
    bgImage: "/image/matmbg.png",
    // centerImage: '/image/matm-img.png',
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
    {
      icon: <WrenchIcon />,
      title: "Clear & Transparent Process",
      description: "Enjoy straightforward commission plans with timely and reliable settlements.",
      align: "right",
    },
    {
      icon: <RefreshCwIcon />,
      title: "Easy & Fast Onboarding",
      description:
        "Get started quickly with a smooth activation process operating directly from your shop.",
      align: "right",
    },
    {
      icon: <TagIcon />,
      title: "Cost-Effective Micro ATM Solutions",
      description:
        "Access Micro ATM devices at an affordable price of just ₹1,300 + GST, making digital banking simple and accessible.",
      align: "right",
    },
    {
      icon: <PackageCheckIcon />,
      title: "Round-the-Clock Support",
      description: "Our dedicated team is available 24/7 to help you whenever you need assistance.",
      align: "left",
    },
    {
      icon: <TagIcon />,
      title: "Reliable & Secure Technology",
      description:
        "Experience smooth and safe digital transactions powered by cutting-edge technology.",
      align: "left",
    },
    {
      icon: <PackageCheckIcon />,
      title: "Trusted Nationwide",
      description:
        "Join thousands of retailers and distributors across India who trust SaveDost for seamless banking services.",
      align: "left",
    },
  ];

  const faqs = [
    {
      question: "What is M.ATM?",
      answer:
        "M.ATM allows you to perform banking services like cash withdrawal, balance enquiry, and fund transfers through a mini ATM device.",
    },
    {
      question: " Do I need a bank account?",
      answer: "Yes, you need an Aadhaar-linked bank account to use M.ATM services.",
    },
    {
      question: "Is it safe to use M.ATM?",
      answer:
        "Yes, all transactions are secure and authenticated using Aadhaar or biometric verification.",
    },
    {
      question: "Can I transfer money using M.ATM?",
      answer: "Yes, you can transfer funds to other Aadhaar-linked bank accounts instantly.",
    },
    {
      question: "What are the transaction limits?",
      answer:
        "Transaction limits depend on your bank and KYC details; they are displayed before you confirm any operation.",
    },
    {
      question: "What if a transaction fails?",
      answer:
        "Failed transactions are refunded automatically, or our support team will help resolve it quickly.",
    },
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
              <Image
                src={section2data.img2}
                width={500}
                height={200}
                alt=" image"
                className="ml-auto"
              />
            </div>
          </div>
        </div>
      </div>
      <section className="bg-white py-4 md:pt-6 md:pb-16">
        <div className="bg-blue-50 shadow-lg rounded-lg max-w-6xl mx-auto px-8 lg:px-0 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
          {/* Left Column */}
          <div className="mt-6 md:mt-0 relative">
            <Image
              src="/aeps/matm3d.png"
              alt="Example image"
              width={400}
              height={400}
              className="mx-auto object-cover"
            />
          </div>

          {/* Right Column */}
          <div className="md:pl-16 py-10">
            <p className="text-base font-semibold text-[#0C3D4C] tracking-wider">
              {matmData?.subheading}
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-[#0C3D4C]">
              {matmData.heading}
            </h2>
            <p className="mt-6 text-[#5D5D5D] leading-relaxed">{matmData.description}</p>
          </div>
        </div>
      </section>

      <section ref={sectionRef} className={`matm-features-section w-full overflow-x-clip bg-white ${isVisible ? "is-visible" : ""}`}>
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 md:py-16 lg:px-8 lg:py-20">
          <div className="mb-10 text-center md:mb-12">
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
                <Image
                  src="/image/matmimg2.jpg"
                  alt="High-performance sports car"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 460px, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6">
              {features.map((feature, index) => (
                <FeatureCard
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  delay={index * 90}
                >
                  {feature.description}
                </FeatureCard>
              ))}
            </div>
          </div>
        </div>

        <style jsx>{`
          .matm-feature-image,
          .matm-feature-card {
            opacity: 0;
            will-change: transform, opacity;
            transition: opacity 600ms ease, transform 600ms ease, border-color 220ms ease, box-shadow 220ms ease;
          }

          .matm-feature-image {
            transform: translateX(-24px);
          }

          .matm-feature-card {
            transform: translateY(20px);
          }

          .matm-features-section.is-visible .matm-feature-image,
          .matm-features-section.is-visible .matm-feature-card {
            opacity: 1;
            transform: translate(0, 0);
          }

          .matm-feature-float {
            animation: matm-float 6s ease-in-out infinite;
          }

          .matm-feature-icon-wrap {
            transition: background-color 220ms ease, color 220ms ease, transform 220ms ease;
          }

          .matm-feature-icon {
            transition: color 220ms ease;
          }

          @media (hover: hover) and (pointer: fine) {
            .matm-feature-card:hover {
              transform: translateY(-4px);
              border-color: #00a8e8;
              box-shadow: 0 18px 36px rgba(12, 61, 76, 0.1);
            }

            .matm-feature-card:hover .matm-feature-icon-wrap {
              background-color: #00a8e8;
              color: #ffffff;
              transform: scale(1.03);
            }
          }

          @keyframes matm-float {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-8px);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .matm-feature-image,
            .matm-feature-card,
            .matm-feature-icon-wrap,
            .matm-feature-icon {
              transition: none !important;
              transform: none !important;
              opacity: 1 !important;
              animation: none !important;
            }
          }
        `}</style>
      </section>
      <WhyMicroATM />
      <FAQ
        faqs={faqs}
        subheading="Find answers to common questions about micro-ATM services, transactions and support."
      />
    </>
  );
}

export default Page;
