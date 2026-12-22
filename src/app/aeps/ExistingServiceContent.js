"use client";
import React from "react";
import ServiceBanner from "../../../components/ServiceBanner";
import ServicesSection2 from "../../../components/ServicesSection2";
import ServicesSection3 from "../../../components/ServicesSection3";
import AepsService from "../../../components/AepsService";
import HowItWorks1 from "../../../components/HowItWorks1";
import ComplianceSection from "../../../components/ComplianceSection";
import AepsFeatures from "../../../components/AepsFeatures";
import EligibilityAeps from "../../../components/EligibilityAeps";
import Video from "../../../components/Video";
import Empowering from "../../../components/Empowering";
import ContactBanner from "../../../components/ContactBanner";
import AepsAdvantages from "../../../components/AepsAdvantages";
import Aepskeyfeatures from "../../../components/Aepskeyfeatures";
import Aepstransaction from "../../../components/Aepstransaction";
import Image from "next/image";
import FAQ from "../../../components/Bike Insurance/FAQ";
import {
  BadgeCheck,
  FileCheck2,
  Fingerprint,
  Landmark,
  Smartphone,
  Store,
  Wifi,
} from "lucide-react";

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

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Store,
                  title: "Establish a service point",
                  text: "Use an existing shop or local service counter where customers can receive guided assistance.",
                },
                {
                  icon: Smartphone,
                  title: "Use a compatible device",
                  text: "An Android smartphone or computer with internet access can run the supported AEPS journey.",
                },
                {
                  icon: Fingerprint,
                  title: "Set up biometric access",
                  text: "Use an RD-compatible registered fingerprint scanner approved for your AEPS account.",
                },
                {
                  icon: Wifi,
                  title: "Keep connectivity stable",
                  text: "A reliable internet connection helps complete verification and real-time transactions smoothly.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-[#d9e8ec] bg-[#f8fcfd] p-5 shadow-[0_8px_24px_rgba(12,61,76,0.05)]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e3f3f6] text-[#026381]">
                    <Icon size={21} />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-[24px] bg-[#0C3D4C] p-6 text-white sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9edff1]">
                  Registration essentials
                </p>
                <h3 className="mt-2 text-2xl font-extrabold">
                  Prepare these details before applying
                </h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: FileCheck2, text: "Aadhaar and PAN details" },
                    { icon: Landmark, text: "Bank account and IFSC" },
                    { icon: BadgeCheck, text: "Mobile verification and KYC" },
                  ].map(({ icon: Icon, text }) => (
                    <div
                      key={text}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <Icon size={20} className="shrink-0 text-[#84d5eb]" />
                      <p className="text-sm font-semibold leading-5">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-bold text-[#9edff1]">Simple activation journey</p>
                <ol className="mt-3 space-y-2 text-sm leading-6 text-white/85">
                  <li>1. Submit your application and required details.</li>
                  <li>2. Complete verification and applicable KYC.</li>
                  <li>3. Set up the approved biometric device.</li>
                  <li>4. Start eligible transactions after activation.</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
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
  );
}

export default page;
