<<<<<<< HEAD
import Link from "next/link";
import { ArrowRight, BarChart3, Code2, FileCheck2, Landmark, Layers, Zap } from "lucide-react";
=======
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
import LeadServicePage from "../../../components/leads/LeadServicePage";
import BankingServicesGuide from "../../../components/leads/BankingServicesGuide";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Banking Services | Finunique",
  description:
<<<<<<< HEAD
    "Explore and apply for Savings Account, Demat Account, Fixed Deposit, and Connected Banking services with KYC guidance, comparisons, calculators, and FAQs.",
};

const connectedBankingFeatures = [
  {
    icon: Layers,
    title: "Multi-Bank Unified Dashboard",
    desc: "Connect and manage existing current accounts across partner banks from a single finUnique interface.",
  },
  {
    icon: Zap,
    title: "Direct IMPS, NEFT & RTGS Payouts",
    desc: "Execute vendor payments, salary disbursements, and transfers directly from connected accounts.",
  },
  {
    icon: Landmark,
    title: "Smart Current & Virtual Accounts",
    desc: "Open digital business current accounts and allocate unique Virtual Bank Accounts (VBAs) for collections.",
  },
  {
    icon: FileCheck2,
    title: "Automated Reconciliation",
    desc: "Match incoming IMPS, NEFT, RTGS, and UPI payments against invoices or orders automatically.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Statements & Insights",
    desc: "Access live cash-flow visibility, categorized spend reports, and downloadable account statements.",
  },
  {
    icon: Code2,
    title: "ERP & Accounting Integration",
    desc: "Connect banking and transaction logs with ERP or accounting software via supported APIs.",
  },
];

=======
    "Explore and apply for Savings Account, Demat Account, and Fixed Deposit services with KYC guidance, comparisons, calculators, and FAQs.",
};

>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
export default function BankingServicesPage() {
  return (
    <>
      <LeadServicePage productType="BANKING" />
      <BankingServicesGuide />
<<<<<<< HEAD
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                Connected Banking
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                Unify business bank accounts, payouts &amp; reconciliation
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Built for startups, SMEs, and enterprises managing multiple current accounts and
                recurring payouts.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0C3D4C] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#026381]"
              >
                Get Connected Banking
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/payouts"
                className="inline-flex items-center rounded-xl border border-[#d7e9ed] bg-[#f7fbfc] px-4 py-2.5 text-xs font-bold text-[#0C3D4C] hover:border-[#0289ad]"
              >
                Explore Payouts
              </Link>
            </div>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {connectedBankingFeatures.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#dff3f7] text-[#026381]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
=======
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
    </>
  );
}
