"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, Camera, FileText, IdCard } from "lucide-react";

const documents = [
  {
    icon: IdCard,
    title: "Identity & contact",
    text: "Keep the identity, address, and contact details requested for the policy or claim.",
  },
  {
    icon: FileText,
    title: "Policy or asset records",
    text: "Policy number and relevant vehicle, trip, loan, or other insured-item records, as applicable.",
  },
  {
    icon: Camera,
    title: "Bills & supporting evidence",
    text: "Keep repair estimates, invoices, medical bills, or incident evidence if relevant to your claim.",
  },
  {
    icon: BadgeCheck,
    title: "Insurer-specific forms",
    text: "Complete claim forms and provide additional documents requested for your policy and claim type.",
  },
];

export default function InsuranceDocumentsSection() {
  return (
    <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.82fr_1.18fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
            Policy & Claim Documents
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0C3D4C] sm:text-4xl">
            Know which records may be requested
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Requirements differ by insurer, product, and claim. These are common examples, not a
            complete list—confirm the exact requirements with your insurer before submitting.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#026381] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0C3D4C]"
          >
            Request Assistance <ArrowRight size={17} />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {documents.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-[0_8px_22px_rgba(12,61,76,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#027f9f]/40 hover:shadow-[0_14px_30px_rgba(12,61,76,0.12)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                <Icon size={22} />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
