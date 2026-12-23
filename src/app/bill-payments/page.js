"use client";
import React from "react";
import ServiceBanner from "../../../components/ServiceBanner";
import Image from "next/image";
import ServiceGrid from "../../../components/ServiceGrid";
import { Droplets, Lightbulb } from "lucide-react";
import BillManagement from "../../../components/BillManagement";
import FAQ from "../../../components/Bike Insurance/FAQ";
import Link from "next/link";

const UTILITY_SIGNUP_URL =
  process.env.NEXT_PUBLIC_UTILITY_SIGNUP_URL ||
  "https://utility.finuniques.in/signup";


function page() {
  const data = {
    id: 1,
    subheading: "Ek Click me hoga Bhugtan vo bhi Bina kisi Uljhan ",
    heading: "Ek System, Har Bill Ka Solution",
    description:
      "Make all your payments hassle-free using the integrated bill payment system in India. Safe, quick, and hassle-free",
    bgImage: "/image/services-bbps-bg.png",
    centerImage: "/image/service-img.png",
  };
  const faqs = [
    {
      question: "What bills can I pay here",
      answer:
        "You can pay for electricity, water, gas, broadband, DTH, mobile, credit cards, loans, and more.",
    },
    {
      question: "Is it safe to make payments?",
      answer: "Yes. All transactions are secured with encrypted payment gateways.",
    },
    {
      question: "How fast is the payment confirmed?",
      answer: "Most payments are instant, and you get real-time updates.",
    },
    {
      question: "Can I pay bills anytime?",
      answer: "You can start a bill-payment request when the service and the selected biller's system are available. Availability may vary.",
    },
    {
      question: "Can I schedule recurring payments?",
      answer: "Check the available payment options in the bill-payment flow. The website does not automatically claim to offer scheduling unless that option is shown.",
    },
    {
      question: "What if my payment fails?",
      answer:
        "If money is debited on a failed attempt, eligible reversals are processed back to the original payment source per bank and payment-network timelines, or support can assist using your reference ID.",
    },
    {
      question: "Where do I find my Consumer ID, CA Number, or BP Number?",
      answer:
        "Look at the top header of your printed or PDF utility invoice—electricity boards use Consumer/CA/K-Number, water boards use K/Connection ID, and piped gas distributors use BP/Customer Number.",
    },
    {
      question: "Should I pay my bill again if it shows Pending?",
      answer:
        "No. Wait for bank and biller confirmation before retrying so you avoid making a duplicate payment against the same billing cycle.",
    },
    {
      question: "Can I keep a digital copy of my paid bill receipt?",
      answer:
        "Yes—every successful payment records a unique transaction reference and digital receipt inside your payment/bill history for tax, rental, or verification records.",
    },
  ];
  return (
    <>
      <div
        className=" bg-no-repeat bg-cover bg-center"
        style={{ backgroundImage: `url(${data?.bgImage})` }}
      >
        <div className="max-w-7xl mx-auto space-y-6 md:space-y-0 px-4 lg:px-0">
          <div className=" py-10 lg:py-16 rounded-2xl w-full md:pl-10">
            <div className=" z-10">
              <p className="text-sm font-bold uppercase tracking-widest text-[#0C3D4C]">
                {data?.subheading}
              </p>
              <h2 className="mt-2 text-4xl md:text-5xl font-bold text-[#0C3D4C] leading-tight">
                {data.heading}
              </h2>
              <p className="mt-4 my-8 text-base text-[#5D5D5D] max-w-md">{data.description}</p>
              <Link href={UTILITY_SIGNUP_URL} className="pan-hero-button">
                Register now
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#EEF2F5] relative py-10 overflow-visible">
        <div className="max-w-7xl mx-auto px-4 lg:px-0 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 ">
            <div className="relative z-10 ">
              <Image
                src="/image/bharat-bill-pay-logo.png"
                alt="logo-bbps"
                width={400}
                height={400}
              />
            </div>
            <div className="lg:block relative md:h-[200px] mt-10 md:mt-0 ">
              <div className="absolute -top-96 left-0 rounded-xl w-[350px] md:w-[400px] lg:w-[600px] h-[604px] z-20 hidden md:block ">
                <Image
                  src="/image/service-img.png"
                  alt="center image"
                  fill
                  className="  top-0 left-0 "
                />
              </div>
              {/* <div className="bg-[#E6F6FF] border-8 border-white rounded-xl absolute -top-28 right-10 md:right-8 w-[220px] h-[240px] z-20 shadow-md overflow-visible">
                                <Image
                                    src="/bbps/bs3.png"
                                    alt="logo-bbps"
                                    fill
                                    className="object-cover right-0"
                                    style={{ objectPosition: 'right' }}
                                />
                            </div> */}
            </div>
          </div>
        </div>
      </div>

      <ServiceGrid />
      <BillManagement />

      {/* Consumer ID Reference & 4-Step Bill Flow */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="rounded-[28px] border border-[#d7e9ed] bg-[#0C3D4C] p-6 text-white sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              Simple 4-Step Process
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              How online bill fetching &amp; payment works
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01 · Choose Category", "Pick electricity, water, gas, broadband, DTH, or postpaid mobile."],
                ["02 · Select Biller", "Choose your exact state utility board or registered service provider."],
                ["03 · Verify Fetched Bill", "Confirm the displayed consumer name, due date, and payable total."],
                ["04 · Pay & Retain Receipt", "Complete payment securely and save your digital reference ID."],
              ].map(([step, text]) => (
                <article key={step} className="rounded-2xl border border-white/12 bg-white/7 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-[#91d05a]">{step}</p>
                  <p className="mt-2 text-sm leading-6 text-white/75">{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="border-b border-[#d7e9ed] bg-[#f7fbfc] px-6 py-4">
              <h2 className="text-xl font-extrabold text-[#0C3D4C]">
                Quick guide: Which number do you need for each bill?
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-[#0C3D4C] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Bill Type</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Common Identifier</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Where to Find It</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Electricity Bill", "Consumer No. / CA No. / K-No.", "Top section of printed or PDF DISCOM bill"],
                    ["Water Bill", "K-Number / Connection / RR ID", "Latest municipal water board invoice"],
                    ["Piped Gas (PNG)", "BP Number / Customer ID", "CGD welcome letter, SMS, or bi-monthly bill"],
                    ["Broadband / Landline", "Account ID / STD + Landline No.", "ISP monthly GST invoice or app profile"],
                    ["DTH / Cable TV", "Subscriber ID / VC Number", "Set-top box sticker or TV Menu/Info screen"],
                    ["LPG Cylinder", "17-digit LPG ID / Mobile No.", "Gas connection passbook (blue book) or memo"],
                  ].map(([type, id, where]) => (
                    <tr key={type} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-3.5 font-bold text-[#0C3D4C]">{type}</th>
                      <td className="px-6 py-3.5 text-slate-600">{id}</td>
                      <td className="px-6 py-3.5 text-slate-600">{where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <FAQ
        faqs={faqs}
        subheading="Find answers to common questions about utility bill payments, transaction status and support."
      />
    </>
  );
}

export default page;
