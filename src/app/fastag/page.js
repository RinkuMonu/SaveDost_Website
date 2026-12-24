<<<<<<< HEAD
import { redirect } from "next/navigation";

export default function FastagRedirectPage() {
  redirect("/service-payment/fastag");
=======
"use client";
import React from "react";
import Image from "next/image";
import FastagBannerSection from "../../../components/FastagBanner";
import WhySaveDostFastag from "../../../components/WhyFastag";
import Process from "../../../components/Bike Insurance/Process";
import FAQ from "../../../components/Bike Insurance/FAQ";
import Link from "next/link";
import { Shield, Clock, DollarSign, FileText, Headphones, Award } from "lucide-react";
import { Search, CreditCard, CheckCircle, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { BadgeCheck, Wallet, FileCheck } from "lucide-react";

function page() {
  const fastagData = {
    subheading: "What is Fastag Recharge",
    heading: "Instant FASTag Top-Up, Hassle-Free!",
    description:
      "With FASTag recharge, you can quickly add balance to your FASTag and enjoy seamless, cashless toll payments across national highways. Easily recharge online, track your transactions in real-time, and travel without stopping at toll plazas. FASTag makes your journeys smooth, convenient, and completely stress-free.",
  };

  const processdata = {
    title1: "Simple and Fast Process",
    title2: "Recharge FASTag in 4 Easy Steps",
    desc: "Quick, secure, and hassle-free top up your FASTag and stay toll-ready in minutes.",
    steps: [
      {
        number: "1",
        icon: FileText,
        title: "Enter Vehicle Number Details",
        description:
          "Provide your vehicle number to start the FASTag recharge. Make sure the details are accurate for a smooth process.",
      },
      {
        number: "2",
        icon: Search,
        title: "Add Banking Details",
        description:
          " Enter your preferred payment method securely. We support multiple payment options for your convenience.",
      },
      {
        number: "3",
        icon: CreditCard,
        title: "Fetch the Bill",
        description:
          "Get a real-time summary of your recharge amount and details before making the payment.",
      },
      {
        number: "4",
        icon: CheckCircle,
        title: "Make the Payment",
        description:
          "Complete your FASTag recharge instantly. Once done, you’ll receive confirmation, and your FASTag is ready to use across all toll plazas.",
      },
    ],
  };
  return (
    <>
      <FastagBannerSection />
      <section className="bg-white py-4 md:pt-6 md:pb-16 my-10">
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
              {fastagData?.subheading}
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-[#0C3D4C]">
              {fastagData.heading}
            </h2>
            <p className="mt-6 text-[#5D5D5D] leading-relaxed">{fastagData.description}</p>
          </div>
        </div>
      </section>
      <Process processdata={processdata} />
      <WhySaveDostFastag />

      {/* FASTag Status Guide & Highway Checklist */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="rounded-[28px] border border-[#d7e9ed] bg-white p-6 shadow-[0_14px_35px_rgba(12,61,76,0.06)] sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                  Tag Health &amp; Compliance
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                  Active vs Low Balance vs Blacklisted FASTag
                </h2>
              </div>
              <Link
                href="/service-payment/fastag"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#026381] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0C3D4C]"
              >
                Recharge FASTag Now
              </Link>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-emerald-900">
                <CheckCircle2 size={21} aria-hidden="true" />
                <h3 className="mt-3 text-base font-extrabold">Active</h3>
                <p className="mt-1.5 text-sm leading-6 opacity-90">
                  Sufficient balance and verified KYC allow smooth RFID passage across NETC toll
                  plazas.
                </p>
              </article>
              <article className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-amber-900">
                <AlertTriangle size={21} aria-hidden="true" />
                <h3 className="mt-3 text-base font-extrabold">Low Balance</h3>
                <p className="mt-1.5 text-sm leading-6 opacity-90">
                  Balance dropped below issuer minimum. Recharge 30–60 minutes before reaching a
                  toll plaza so NETC servers sync in time.
                </p>
              </article>
              <article className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 text-rose-900">
                <XCircle size={21} aria-hidden="true" />
                <h3 className="mt-3 text-base font-extrabold">Blacklisted / Inactive</h3>
                <p className="mt-1.5 text-sm leading-6 opacity-90">
                  Triggered by negative balance, outdated KYC, or multiple active tags on one RC.
                  Clear dues and update KYC with your issuer bank.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <FAQ
        faqs={[
          {
            question: "How do I find which bank issued my FASTag?",
            answer:
              "Check the bank logo printed on your windscreen FASTag sticker, search old SMS alerts for 'FASTag', or review previous recharge statements.",
          },
          {
            question: "How can I check my remaining FASTag balance?",
            answer:
              "Use your issuer bank's mobile app, portal, SMS alerts, or missed-call service. Many highway plaza lane displays also show the balance briefly after crossing.",
          },
          {
            question: "What does 'One Vehicle, One FASTag' mean?",
            answer:
              "NHAI allows only one active FASTag per vehicle registration number to avoid double toll deductions. Older duplicate tags on the same vehicle can be deactivated.",
          },
          {
            question: "How early should I recharge before starting a highway trip?",
            answer:
              "Top up at least 30–60 minutes ahead of reaching a toll plaza so the updated balance syncs smoothly across NETC and lane servers.",
          },
          {
            question: "Can I move my FASTag sticker to another car?",
            answer:
              "No. Each tag is mapped to one vehicle registration number and class. Moving it to another vehicle can trigger incorrect charges or blacklisting.",
          },
          {
            question: "What if a toll plaza deducts money twice for the same crossing?",
            answer:
              "Raise a dispute directly with your FASTag issuer bank using the SMS debit alerts, plaza name, timestamp, and transaction reference IDs.",
          },
          {
            question: "Should I close my FASTag before selling my vehicle?",
            answer:
              "Yes. Close the tag through your issuer bank before handover so any eligible deposit/balance returns to you and the buyer registers a new tag.",
          },
          {
            question: "What if my FASTag recharge fails after money is deducted?",
            answer:
              "Avoid recharging twice immediately. Check your transaction status—failed debits are reversed back to your original payment source per bank timelines.",
          },
        ]}
        subheading="Essential answers about FASTag balance checks, issuer banks, blacklisting, and highway rules."
      />
    </>
  );
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
}
