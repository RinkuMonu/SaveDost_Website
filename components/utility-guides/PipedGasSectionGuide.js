"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ChevronDown,
  Flame,
  Gauge,
  ReceiptText,
  ShieldAlert,
} from "lucide-react";

const photos = "/utility-bills/gas/real/";

const faqs = [
  [
    "Where can I find my BP number?",
    "Look for the Business Partner number, consumer number or customer account ID on your latest PNG bill. Use the identifier requested by your selected provider.",
  ],
  [
    "Is piped gas the same as LPG cylinder booking?",
    "No. PNG is supplied through a piped network and billed against your gas connection. LPG is generally purchased in cylinders through a distributor.",
  ],
  [
    "Why does my gas bill show an estimated reading?",
    "A provider may estimate consumption when an actual meter reading is unavailable. Check its meter submission and billing correction procedure.",
  ],
  [
    "How do I understand the units on a PNG bill?",
    "Compare the previous and current meter readings. Your invoice may use Standard Cubic Metres (SCM), along with the provider's applicable conversion or billing basis.",
  ],
  [
    "Why is my bill higher even if my cooking routine has not changed?",
    "Check the billing period, reading type, tariff changes, previous dues and any fixed or additional charges. Contact the provider if the calculation appears incorrect.",
  ],
  [
    "What if the account details do not match my gas connection?",
    "Do not proceed with payment. Recheck your provider and customer identifier on the original invoice.",
  ],
  [
    "What if a payment is pending?",
    "Check your transaction reference and bill history before attempting another payment. If the status remains unclear, contact payment support and the provider.",
  ],
  [
    "What should I do if I suspect a gas leak?",
    "Leave the affected area immediately. Do not use flames, electrical switches or phones near the leak. From a safe location, call your gas provider's emergency helpline. Never attempt repairs yourself.",
  ],
];

function GasPhoto({ file, alt, className = "" }) {
  return (
    <div className={"relative overflow-hidden " + className}>
      <Image
        src={photos + file + ".jpg"}
        alt={alt}
        fill
        sizes="(max-width: 768px) 90vw, 50vw"
        className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-[1.035]"
      />
    </div>
  );
}

export default function PipedGasSectionGuide() {
  const [previous, setPrevious] = useState("128.400");
  const [current, setCurrent] = useState("132.750");

  const a = Number(previous);
  const b = Number(current);

  const valid =
    previous.trim() !== "" &&
    current.trim() !== "" &&
    Number.isFinite(a) &&
    Number.isFinite(b) &&
    a >= 0 &&
    b >= a;

  return (
    <div className="mt-10 space-y-8 sm:space-y-12">

      {/* Editorial hero */}

      <section className="grid overflow-hidden rounded-[30px] bg-[#0C3D4C] text-white shadow-lg lg:grid-cols-[0.92fr_1.08fr]">

        <div className="flex flex-col justify-center p-7 sm:p-11 lg:p-14">

          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DFF3F7]">
            <Flame size={17} aria-hidden="true" />
            Domestic natural gas
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Everyday cooking. Better-managed gas bills.
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#DFF3F7] sm:text-base">
            A piped gas connection supplies natural gas directly to your home.
            With FinUnique, select your listed gas provider, verify your customer
            details and review the latest payable bill before making a payment.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">

            <a
              href="#png-meter-guide"
              className="rounded-xl bg-[#DFF3F7] px-5 py-3 text-sm font-bold text-[#0C3D4C] hover:bg-[#E3F3F6]"
            >
              Understand your bill
            </a>

            <Link
              href="/service-payment/bill-history"
              className="inline-flex items-center gap-2 rounded-xl border border-[#C6E0E7] px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              <ReceiptText size={17} />
              Bill history
            </Link>

          </div>
        </div>

        <GasPhoto
          file="kitchen"
          alt="Person cooking in a home kitchen on a gas stove"
          className="min-h-[280px] sm:min-h-[400px]"
        />
      </section>

      {/* Meter reading and invoice education */}

      <section
        id="png-meter-guide"
        className="scroll-mt-24 overflow-hidden rounded-[28px] border border-[#D7E9ED] bg-[#EAF7F9]"
      >

        <div className="grid lg:grid-cols-[0.8fr_1.2fr]">

          <GasPhoto
            file="gas-meter"
            alt="Gas supply meters and connected pipes on a building wall"
            className="min-h-[240px] lg:min-h-[520px]"
          />

          <div className="p-6 sm:p-10">

            <div className="flex items-center gap-2 text-[#28515E]">
              <Gauge size={20} />
              <p className="text-xs font-bold uppercase tracking-widest">
                Reading your gas invoice
              </p>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
              Know what you are paying for
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#28515E]">
              Your customer identifier connects the bill to your household.
              The billing period and readings explain the measured usage;
              other charges depend on your provider.
            </p>

            <dl className="mt-6 divide-y divide-[#D7E9ED]">
              {[
                [
                  "BP number / customer ID",
                  "The unique reference for your gas account. Verify it against your invoice.",
                ],
                [
                  "Meter readings",
                  "Check the opening and closing readings, meter number and whether the reading is actual or estimated.",
                ],
                [
                  "Amount payable",
                  "Review consumption charges, applicable fixed charges, taxes and any previous balance.",
                ],
              ].map(([title, desc]) => (
                <div key={title} className="py-4">
                  <dt className="font-bold text-[#0C3D4C]">{title}</dt>

                  <dd className="mt-1 text-sm leading-6 text-[#28515E]">
                    {desc}
                  </dd>
                </div>
              ))}
            </dl>

          </div>
        </div>

        {/* Interactive meter reading calculator */}

        <div className="grid gap-6 border-t border-[#D7E9ED] bg-white p-6 sm:p-8 lg:grid-cols-[1fr_1.25fr]">

          <div>

            <h3 className="text-xl font-extrabold text-[#0C3D4C]">
              Meter reading calculator
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Compare two cumulative meter readings in the same unit.
              This is a usage calculation, not an official bill estimate.
            </p>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            <label className="text-sm font-bold text-[#0C3D4C]">
              Previous reading

              <input
                type="number"
                min="0"
                step="0.001"
                value={previous}
                onChange={(e) => setPrevious(e.target.value)}
                className="mt-2 block w-full min-w-0 rounded-xl border border-[#D7E9ED] bg-[#F3F9FB] p-3 text-base font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#356A42]"
              />
            </label>

            <label className="text-sm font-bold text-[#0C3D4C]">
              Current reading

              <input
                type="number"
                min="0"
                step="0.001"
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                className="mt-2 block w-full min-w-0 rounded-xl border border-[#D7E9ED] bg-[#F3F9FB] p-3 text-base font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#356A42]"
              />
            </label>

            <div
              aria-live="polite"
              className="rounded-xl bg-[#28515E] p-4 text-white sm:col-span-2"
            >
              <p className="text-sm text-[#EAF5ED]">
                Difference in meter units
              </p>

              <p className="mt-1 text-3xl font-black">
                {valid ? (b - a).toFixed(3) : "—"}
              </p>

              {!valid && (
                <p className="mt-1 text-sm text-white">
                  Enter valid readings; the current reading must not be lower.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setPrevious("128.400");
                setCurrent("132.750");
              }}
              className="w-fit text-sm font-bold text-[#28515E] underline underline-offset-4"
            >
              Reset example
            </button>

          </div>
        </div>
      </section>

      {/* Payment process and household expense records */}

      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">

        <div className="rounded-[28px] border border-[#D7E9ED] bg-[#EAF7F9] p-6 sm:p-10">

          <h2 className="text-2xl font-extrabold text-[#28515E] sm:text-3xl">
            From invoice to payment receipt
          </h2>

          <ol className="mt-7 space-y-5">

            {[
              [
                "Choose your provider",
                "Match the provider listed on the bill with the options in the payment form above.",
              ],
              [
                "Identify the correct connection",
                "Enter the customer number or BP number and the requested mobile details.",
              ],
              [
                "Review before confirming",
                "Check the fetched bill, customer details, due date and payable amount.",
              ],
              [
                "Complete and keep the receipt",
                "Use the available payment option and retain the transaction reference after confirmation.",
              ],
            ].map(([title, desc], i) => (

              <li key={title} className="flex gap-4">

                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#026381] font-bold text-white">
                  {i + 1}
                </span>

                <div>
                  <h3 className="font-extrabold text-[#28515E]">
                    {title}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-[#28515E]">
                    {desc}
                  </p>
                </div>

              </li>
            ))}

          </ol>
        </div>

        <article className="flex flex-col overflow-hidden rounded-[28px] border border-[#D7E9ED] bg-[#EAF7F9]">

          <GasPhoto
            file="bill-records"
            alt="Person reviewing household expenses and invoices at a kitchen table"
            className="min-h-[230px] grow"
          />

          <div className="p-6 sm:p-8">

            <h3 className="text-xl font-extrabold text-[#0C3D4C]">
              Keep track of your household gas expenses
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#28515E]">
              Save your invoice and payment reference together.
              Comparing billing periods and the type of reading
              can help you understand changes in the total.
            </p>

            <Link
              href="/service-payment/bill-history"
              className="mt-4 inline-flex items-center gap-2 font-bold text-[#026381] underline underline-offset-4"
            >
              <ReceiptText size={16} />
              View bill history
            </Link>

          </div>
        </article>

      </section>

      {/* Consumer safety guidance */}

      <section
        id="gas-safety-rules"
        className="scroll-mt-24 grid overflow-hidden rounded-[28px] border border-[#C6E0E7] bg-[#EAF7F9] lg:grid-cols-[1.2fr_0.8fr]"
      >

        <div className="p-6 sm:p-10">

          <p className="flex items-center gap-2 text-sm font-bold text-[#026381]">
            <ShieldAlert size={19} />
            Gas safety at home
          </p>

          <h2 className="mt-3 text-2xl font-extrabold text-[#28515E] sm:text-3xl">
            If you suspect a gas leak
          </h2>

          <ul className="mt-5 space-y-4">

            {[
              "Move away from the affected area immediately.",
              "Avoid flames, electrical switches and phones near the suspected leak.",
              "From a safe location, call your gas provider's emergency helpline.",
              "Never attempt to repair a gas pipe or meter yourself.",
            ].map((text) => (

              <li
                key={text}
                className="flex items-start gap-3 text-sm leading-6 text-[#28515E]"
              >
                <AlertTriangle
                  size={17}
                  className="mt-1 shrink-0 text-[#026381]"
                />
                {text}
              </li>

            ))}

          </ul>

          <a
            href="https://ioagpl.com/how-to-detect-a-gas-leakage-in-a-png-pipeline/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block text-sm font-bold text-[#026381] underline underline-offset-4"
          >
            Read provider safety guidance
          </a>

        </div>

        <GasPhoto
          file="kitchen-safety"
          alt="Pots and pans on a gas stove in a domestic kitchen"
          className="min-h-[220px]"
        />

      </section>

      {/* FAQ immediately before footer */}

      <section className="rounded-[28px] border border-[#D7E9ED] bg-[#EFF3ED] p-6 sm:p-10">

        <div className="grid gap-6 lg:grid-cols-[0.65fr_1.35fr]">

          <div>

            <p className="text-xs font-bold uppercase tracking-widest text-[#026381]">
              Frequently asked questions
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0C3D4C]">
              Answers to your piped gas bill questions
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Understand your account, meter and payment details before paying.
            </p>

          </div>

          <div className="space-y-3">

            {faqs.map(([question, answer]) => (

              <details
                key={question}
                className="group rounded-xl border border-[#D7E9ED] bg-[#F3F9FB] px-4 py-4 open:border-[#0289AD] open:bg-white"
              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-[#0C3D4C]">

                  <span>{question}</span>

                  <ChevronDown
                    size={18}
                    className="shrink-0 text-[#026381] transition-transform group-open:rotate-180"
                  />

                </summary>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {answer}
                </p>

              </details>

            ))}

          </div>
        </div>
      </section>

    </div>
  );
}
