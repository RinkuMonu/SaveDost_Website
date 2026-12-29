import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  AlertCircle,
  BadgeCheck,
  Building2,
  CheckCircle2,
  CreditCard,
  FileSearch,
  Landmark,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Store,
  UsersRound,
} from "lucide-react";

const originalPageMetadata = {
  title: "BBPS Services | finUnique",
  description:
    "Explore Bharat Bill Payment System (BBPS) categories, transaction lifecycle, digital receipts, complaint handling, and dispute resolution with finUnique.",
};
import WhatIsBBPS from "../../../components/bbps/WhatIsBBPS";
import HowItWorks from "../../../components/bbps/HowItWorks";
import BBPSFeatures from "../../../components/bbps/BBPSFeatures";
import FAQ from "../../../components/Bike Insurance/FAQ";
import AllServices from "../../../components/bbps/AllServices";
import BBPSExtendedSections from "../../../components/bbps/BBPSExtendedSections";
import ContactBanner from "../../../components/ContactBanner";

function page() {
  const logos = [
    { src: "/bank/instantpay.png", width: 120, height: 60 },
    { src: "/bank/nsdl.png", width: 150, height: 70 },
    { src: "/bank/paysprint.png", width: 100, height: 50 },
    // { src: "/bank/irctc.png", width: 70, height: 60 },
    { src: "/bank/ISERVEU-MAIN-LOGO.png", width: 150, height: 70 },
  ];

  const data = {
    id: 1,
    subheading: "BHARAT BILL PAYMENT SYSTEM",
    heading: "Pay Everyday Bills with Greater Convenience",
    description:
      "Explore a unified bill-payment experience for eligible utility and recurring bills through supported payment channels.",
    bgImage: "/bbps/bbpsbg.png",
    centerImage: "/bill-payments/custom/bbps-counter.jpg",
  };

  const faqs = [
    {
      question: "What is BBPS?",
      answer:
        "BBPS is a secure bill payment system by NPCI that lets you pay all types of bills through banks, apps, and agent outlets.",
    },
    {
      question: "How do I know if my biller is available?",
      answer:
        "Supported billers appear in the list while selecting a biller. Most utilities, telecom, DTH, broadband, and loan billers are already covered.",
    },
    {
      question: "Is paying bills online safe?",
      answer:
        "Yes. BBPS uses NPCI-backed secure systems and provides instant digital receipts for every payment.",
    },
    {
      question: "What if my payment fails?",
      answer:
        "You’ll see the payment status instantly. If needed, refunds or reversals are processed as per BBPS guidelines.",
    },
    {
      question: "How do I get a receipt?",
      answer:
        "A digital receipt with a unique transaction ID is generated instantly and can be viewed anytime in payment history.",
    },
    {
      question: "Where can I use BBPS?",
      answer:
        "You can pay bills via BBPS using banks, authorized agents, and popular payment apps.",
    },
    {
      question: "Can a shop or business use BBPS bill payments?",
      answer:
        "Yes. Retailers and businesses can use supported bill-payment services for customer utility payments or business obligations, subject to account access and availability.",
    },
    {
      question: "How can businesses keep payment records?",
      answer:
        "Successful payments provide transaction details and digital receipts. Keep these records using the available payment history for reconciliation and support.",
    },
    {
      question: "What can a local digital service counter offer?",
      answer:
        "Depending on availability and verification, a shop or service counter can assist customers with bill payments, recharges, banking support, travel bookings, and other eligible finUnique services.",
    },
    {
      question: "Who can start a Digi Kendra-style digital service counter?",
      answer:
        "Retailers, shop owners, distributors, and local entrepreneurs who can complete required verification and follow applicable service rules may be able to offer supported services.",
    },
    {
      question: "Is the Digi Kendra opportunity available to every customer?",
      answer:
        "Availability and eligibility depend on the selected service, account verification, location, and applicable provider requirements.",
    },
  ];
  return (
    <>
      <div className="relative flex flex-col md:flex-row items-center justify-between ">
        <div
          className="absolute inset-0 bg-cover bg-center hidden md:block"
          style={{ backgroundImage: `url(${data?.bgImage})` }}
        ></div>
        <div className=" z-10 mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 w-full space-y-6 md:space-y-0 items-center">
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl px-4 py-8 sm:px-10 sm:py-10 lg:py-16">
              <div className=" z-10">
                <p className="text-sm font-bold uppercase tracking-widest text-[#0C3D4C]">
                  {data?.subheading}
                </p>
                <h2 className="mt-2 text-3xl font-bold leading-tight text-[#0C3D4C] sm:text-4xl md:text-5xl">
                  {data.heading}
                </h2>
                <p className="mt-4 my-8 text-base text-[#5D5D5D] max-w-md">{data.description}</p>
                <Link href="/service-payment/electricity" className="pan-hero-button">
                  Pay a Bill
                </Link>
              </div>
            </div>

            <div className="w-full  flex justify-center items-end">
              {data.centerImage && (
                <Image
                  src={data.centerImage}
                  alt="center image"
                  width={380}
                  height={500}
                  className="md:pt-4 lg:pt-16 w-auto h-auto max-h-[70vh] object-contain z-20"
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#FFE9DE] relative pt-20 overflow-visible">
        <div className="max-w-7xl mx-auto px-4 lg:px-4 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 ">
            <div className="relative z-10 ">
              <Image src="/bbps/bbps.png" alt="logo-bbps" width={400} height={400} />
            </div>
            <div className="hidden md:block relative h-[200px] mt-10 md:mt-0 ">
              <div className="bg-[#E6F6FF] border-8 border-white absolute -top-44  left-10 md:right-1/2 rounded-xl w-[220px] h-[240px] z-20 shadow-lg overflow-visible">
                <Image
                  src="/bbps/bbps2.png"
                  alt="logo-bbps"
                  fill
                  className="object-cover scale-105 top-0 left-0"
                  style={{ objectPosition: "center" }}
                />
              </div>
              <div className="bg-[#E6F6FF] border-8 border-white rounded-xl absolute -top-28 right-10 md:right-8 w-[220px] h-[240px] z-20 shadow-md overflow-visible">
                <Image
                  src="/bbps/bbps3.png"
                  alt="logo-bbps"
                  fill
                  className="object-cover right-0"
                  style={{ objectPosition: "right" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <WhatIsBBPS />
      <section className="bg-[#eef7f9] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
                Digital service counter for retailers
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0C3D4C] sm:text-4xl">
                Turn your shop into a trusted local Digi Kendra
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                Help nearby customers complete everyday digital needs from one familiar service
                counter. Shops, distributors, and local entrepreneurs can combine supported bill
                payments, recharges, banking assistance, and other eligible services in a simple,
                transparent workflow.
              </p>
              <Link
                href="/bill-payments"
                className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-[#026381] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#0C3D4C]"
              >
                Explore bill payments
                <ReceiptText size={17} className="transition group-hover:scale-110" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Store,
                  title: "Your existing shop, more useful",
                  text: "Serve customers for eligible utilities and everyday digital services without sending them to another location.",
                },
                {
                  icon: Smartphone,
                  title: "Multiple essential services",
                  text: "Support recharges, bill payments, FASTag, travel, and other available services through verified digital journeys.",
                },
                {
                  icon: Landmark,
                  title: "Accessible local assistance",
                  text: "Make banking and payment assistance easier for customers who prefer guided help at a trusted neighbourhood counter.",
                },
                {
                  icon: UsersRound,
                  title: "Build repeat customer visits",
                  text: "Offer relevant services in one place and provide clear status updates, references, and digital records.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-[#d4e8ed] bg-white p-5 shadow-[0_10px_28px_rgba(12,61,76,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#8dcbd8] hover:shadow-[0_18px_36px_rgba(12,61,76,0.12)]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e2f3f6] text-[#026381] transition duration-300 group-hover:bg-[#026381] group-hover:text-white">
                    <Icon size={21} />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <AllServices />

      {/* BBPS Categories Matrix, Transaction Lifecycle & Dispute Resolution */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="overflow-hidden rounded-2xl border border-[#d7e9ed] shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-5 sm:px-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                BBPS Bill Directory
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Supported BBPS bill categories at a glance
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Availability depends on participating billers in the active network directory.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Category Group</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Example Bills</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Common Identifier Needed</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Typical Mode</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Utilities", "Electricity, Water, Piped Gas, Prepaid Meter", "Consumer No., CA No., K-No., BP No.", "Fetch & Pay"],
                    ["Telecom & Media", "Mobile Postpaid, Broadband, Landline, DTH, Cable TV", "Mobile / Landline / Account / Subscriber ID", "Fetch or Direct Top-up"],
                    ["Transit & Mobility", "FASTag Recharge, NCMC Card", "Vehicle Registration / Card Number", "Validate & Recharge"],
                    ["Financial & Insurance", "Loan EMI, Credit Card Bill, Life/Health Premiums", "Loan Account, Card Last Digits, Policy No.", "Fetch & Pay"],
                    ["Civic & Community", "Municipal Taxes, Housing Society, Education Fees", "Property ID, Flat/Member ID, Student ID", "Fetch & Pay"],
                    ["Fuel & Refills", "LPG Cylinder Booking", "17-digit LPG ID / Registered Mobile", "Validate & Book"],
                  ].map(([group, examples, idNeeded, mode]) => (
                    <tr key={group} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-4 font-extrabold text-[#0C3D4C]">{group}</th>
                      <td className="px-6 py-4 text-slate-600">{examples}</td>
                      <td className="px-6 py-4 text-slate-600">{idNeeded}</td>
                      <td className="px-6 py-4 whitespace-nowrap font-semibold text-[#026381]">{mode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Standardised Bill Verification",
                text: "Verify the registered consumer name, bill cycle, and payable total on fetch-enabled BBPS billers before confirming payment.",
              },
              {
                icon: ReceiptText,
                title: "Traceable Digital Receipts",
                text: "Every confirmed payment produces a unique reference ID stored in history for tax claims, audits, tenant proof, or biller follow-up.",
              },
              {
                icon: FileSearch,
                title: "Pending Transaction Safety",
                text: "If a bill shows Pending, avoid paying twice immediately—track settlement status first or raise a reference-linked query.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-[24px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <BadgeCheck size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                    BBPS transaction &amp; receipt lifecycle
                  </h3>
                  <p className="text-xs text-slate-500">Every bill payment follows a verifiable flow</p>
                </div>
              </div>
              <ol className="mt-5 grid gap-3 text-sm leading-6 text-slate-600">
                {[
                  ["1. Biller & Input Validation", "Choose the exact registered biller and enter the customer/account ID."],
                  ["2. Bill Fetch & Review", "Check customer name, due date, bill number, and payable amount before authorisation."],
                  ["3. Secure Payment Settlement", "Pay via supported digital channel; BBPS routes the credit to the biller network."],
                  ["4. Digital Receipt & Reference", "Receive a transaction ID / BBPS reference you can save, share, or use for reconciliation."],
                ].map(([title, desc]) => (
                  <li key={title} className="rounded-xl border border-[#d9edf2] bg-white p-4">
                    <p className="font-extrabold text-[#0C3D4C]">{title}</p>
                    <p className="mt-1 text-slate-600">{desc}</p>
                  </li>
                ))}
              </ol>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-[#f7fbfc] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <AlertCircle size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                    Complaint handling &amp; dispute resolution
                  </h3>
                  <p className="text-xs text-slate-500">Standardised escalation for peace of mind</p>
                </div>
              </div>
              <div className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
                <div className="rounded-xl border border-[#d9edf2] bg-white p-4">
                  <p className="font-extrabold text-[#0C3D4C]">Transaction Complaints</p>
                  <p className="mt-1">
                    Covers debited-but-failed, pending status, duplicate payment, or delayed credit
                    to your biller account. Always share your BBPS/transaction reference ID.
                  </p>
                </div>
                <div className="rounded-xl border border-[#d9edf2] bg-white p-4">
                  <p className="font-extrabold text-[#0C3D4C]">Biller / Service Complaints</p>
                  <p className="mt-1">
                    Covers wrong bill amount, incorrect meter reading, or disconnection inquiries
                    raised with the utility board itself (keep your paid digital receipt ready).
                  </p>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-[#0C3D4C] p-4 text-white">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#91d05a]" aria-hidden="true" />
                  <p className="text-xs leading-5 text-white/85">
                    Need help with an unresolved bill payment? Visit{" "}
                    <Link href="/contact" className="font-bold text-[#9de4ef] underline">
                      Contact Us
                    </Link>{" "}
                    or read our{" "}
                    <Link href="/grievance-redressal-policy" className="font-bold text-[#9de4ef] underline">
                      Grievance Redressal Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <BBPSExtendedSections />

      <div className="w-full bg-[#f3f9fb]">
        <FAQ
          faqs={faqs.slice(0, 7)}
          subheading="Find answers to common questions about BBPS bill payments and support."
        />
      </div>
      <ContactBanner />
    </>
  );
}

export default page;

export const metadata = buildApprovedPageMetadata("/bbps", originalPageMetadata);
