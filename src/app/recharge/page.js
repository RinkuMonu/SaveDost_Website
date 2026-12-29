import React from "react";
import Image from "next/image";
import Link from "next/link";
import ServicesSection3 from "../../../components/ServicesSection3";
import ContactBanner from "../../../components/ContactBanner";
import { IoMdDownload } from "react-icons/io";
import RechargeInfo from "../../../components/RechargeInfo";
import RechargeServicesSection from "../../../components/Rechargesbillpayments";
import { ArrowRight, CheckCircle2, Clock3, ShieldCheck, XCircle } from "lucide-react";

function page() {
  const data = {
    id: 1,
    subheading: "RECHARGE",
    heading: "Mobile Recharge Bina Tension",
    description:
      "Fill up your mobile immediately with finUnique! Get the most popular plans and offers of all the major operators. Quick, safe, and dependable mobile recharge services.",
    bgImage: "/recharge/rbg.png",
    centerImage: "/MainQR.jpeg",
  };

  const aepsData = {
    subheading: "Mobile Recharge",
    heading: "Service Bina Interruption, Recharge Bina Tension.",
    description:
      "Be in touch with convenient mobile top-ups on finUnique. Top up your prepaid account or postpaid bills within seconds using our secure system. Activate instantly and the top plans of all major operators.",
    features: [
      "Receive unique cashback and discounts on all recharges. We have a 24/7 service, so you will never experience a shortage of time or even data. Fuss-free, quick, and convenient recharge services for all your mobile requirements.",
      "Install the finUnique app to have a smooth recharge and bill payment. Feel the ease of recharging at any time and location with a few taps on your phone.",
    ],
  };

  const logos = [
    { name: "VI", src: "/recharge/r2.png" },
    { name: "Airtel", src: "/recharge/r3.png" },
    { name: "Jio", src: "/recharge/r4.png" },
    { name: "BSNL", src: "/recharge/r6.png" },
  ];

  return (
    <>
      <div className="relative flex flex-col md:flex-row items-center justify-between pt-10">
        <div
          className="absolute inset-0 bg-cover bg-center hidden md:block"
          style={{ backgroundImage: `url(${data?.bgImage})` }}
        ></div>
        <div className=" z-10 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 w-full space-y-6 md:space-y-0 items-center">
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl px-4 py-8 sm:px-10 sm:py-10 lg:py-16">
              <div className=" z-10">
                <p className="text-sm font-bold uppercase tracking-widest text-white">
                  {data?.subheading}
                </p>
                <h2 className="mt-2 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                  {data.heading}
                </h2>
                <p className="mt-4 my-8 text-base text-white max-w-md">{data.description}</p>
                <Link
                  href="https://play.google.com/store/apps/details?id=com.utility.finunique"
                  target="blank"
                  className="pan-hero-button gap-2"
                >
                  Download App <IoMdDownload className="text-2xl animate-bounce" />
                </Link>
              </div>
            </div>

            <div className="h-full pt-16 relative hidden md:block">
              <Image
                src={data.centerImage}
                height={300}
                width={300}
                alt="center image"
                className="flex items-center justify-center absolute right-30 z-10"
              />
              <Image
                src="/recharge/br.png"
                height={300}
                width={300}
                alt="center image"
                className="flex items-center justify-center absolute top-5 right-15 animate-pulse"
              />
              <Image
                src="/recharge/br.png"
                height={300}
                width={300}
                alt="center image"
                className="flex items-center justify-center absolute right-45 bottom-5 animate-pulse"
              />
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white pt-16">
        <div className="max-w-7xl mx-auto px-4 ">
          <h2 className="text-2xl md:text-4xl font-bold text-[#0C3D4C] mb-10">
            Our Trusted Prepaid Partners
          </h2>
          <div className="flex flex-wrap gap-6 md:gap-12">
            {logos.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center justify-center w-32 h-32  border-2 border-blue-400 rounded-full bg-white transition-transform hover:scale-105"
              >
                <Image
                  src={partner.src}
                  width={100}
                  height={100}
                  alt={`${partner.name} logo`}
                  className="max-h-12  object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <RechargeServicesSection />
      <ServicesSection3 data={aepsData} />

      <RechargeInfo />

      {/* Recharge & Bills Quick Hub + FAQs */}
      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-12">
          <div>
            <div className="max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Explore Recharge &amp; Bills
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Jump directly to the recharge or utility service you need
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Supported services cover prepaid and postpaid mobile, television, highway tolls,
                and everyday household utility bills inside one account.
              </p>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Mobile Recharge", "Prepaid plans & postpaid bills for Jio, Airtel, Vi & BSNL.", "/service-payment/mobile"],
                ["DTH Recharge", "Renew set-top boxes with your Subscriber / VC ID.", "/service-payment/dth"],
                ["FASTag Recharge", "Add highway toll balance by issuer bank & vehicle no.", "/service-payment/fastag"],
                ["Electricity Bill", "Fetch state DISCOM bills or check smart meters.", "/service-payment/electricity"],
                ["Water Bill", "Clear municipal water & sewerage dues online.", "/service-payment/water"],
                ["Piped Gas Bill", "Pay bi-monthly PNG invoices by BP number.", "/service-payment/piped-gas"],
                ["Broadband / Landline", "Keep fiber, DSL, and landline accounts active.", "/service-payment/broadband"],
                ["Book LPG Cylinder", "Place domestic refill requests with Indane, Bharat & HP.", "/service-payment/cylinder"],
              ].map(([title, desc, href]) => (
                <Link
                  key={title}
                  href={href}
                  className="group rounded-2xl border border-[#d7e9ed] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#0289ad] hover:shadow-md"
                >
                  <h3 className="text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">{desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0289ad]">
                    Open service <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-emerald-900">
              <CheckCircle2 size={21} aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold">Successful Recharge</h3>
              <p className="mt-1.5 text-sm leading-6 opacity-90">
                Save your transaction ID and confirm the operator SMS showing updated validity,
                balance, or bill settlement.
              </p>
            </article>
            <article className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-amber-900">
              <Clock3 size={21} aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold">Pending Status</h3>
              <p className="mt-1.5 text-sm leading-6 opacity-90">
                Avoid recharging twice immediately. Check{" "}
                <Link href="/service-payment/recharge-history" className="font-bold underline">
                  Recharge History
                </Link>{" "}
                until the bank/operator confirms final status.
              </p>
            </article>
            <article className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 text-rose-900">
              <XCircle size={21} aria-hidden="true" />
              <h3 className="mt-3 text-base font-extrabold">Failed After Debit</h3>
              <p className="mt-1.5 text-sm leading-6 opacity-90">
                Eligible failed debits are reversed to your original payment source per bank and
                payment-network settlement timelines.
              </p>
            </article>
          </div>

          <div className="rounded-[28px] border border-[#dededb] bg-[#EEF4F8] p-6 sm:p-10">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              <ShieldCheck size={16} aria-hidden="true" />
              Recharge Hub FAQs (7)
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C]">
              Common questions about online recharges
            </h2>
            <div className="mt-6 divide-y divide-[#dededb] border-y border-[#dededb]">
              {[
                ["Which mobile operators are supported for prepaid and postpaid recharges?", "Supported mobile operators include Jio, Airtel, Vi, and BSNL for eligible prepaid plans and postpaid bill payments."],
                ["Can I recharge DTH and FASTag from the same Recharge & Bills section?", "Yes. Choose DTH Recharge using your Subscriber/VC ID or FASTag Recharge using your vehicle registration number and issuer bank."],
                ["How do I avoid selecting the wrong operator after porting my mobile number?", "Ported (MNP) numbers retain old prefixes—always select your current active telecom operator manually before paying."],
                ["Where can I review past recharge transactions?", "Visit Recharge History under your account to view dates, operators, amounts, statuses, and unique transaction references."],
                ["What should I check before confirming any recharge?", "Verify every digit of the mobile number, Subscriber ID, or vehicle number, the chosen operator/bank, and the exact plan or bill amount."],
                ["What if money was deducted but my recharge shows Pending?", "Do not submit a second recharge right away. Wait for status settlement or contact support with your transaction ID."],
                ["Can a completed recharge sent to the wrong account be reversed online?", "Generally no—once an operator applies credit to an active number or ID, reversal is typically unavailable. Double-check details before paying."],
                ["Are live recharge prices or promotional offers fixed?", "No. Telecom, DTH, and utility plan availability and pricing are set by each respective provider and may change without notice."],
              ].slice(0, 7).map(([q, a]) => (
                <details key={q} className="group px-1 open:bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left font-bold text-[#102b3f]">
                    {q}
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#c9b88d] text-lg text-[#75612f] group-open:bg-[#75612f] group-open:text-white">+</span>
                  </summary>
                  <p className="pb-6 pr-10 text-sm leading-7 text-[#53616b]">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
}

export default page;
