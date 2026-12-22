import Link from "next/link";
import ContactBanner from "../../../../components/ContactBanner";
import { ArrowLeft, ArrowRight, ChevronRight, FileSpreadsheet, ReceiptText } from "lucide-react";

export const metadata = {
  title: "Reconciliation & Statements | finUnique",
  description: "How to read opening/closing balances, filter transaction logs, and export records for accounting or tax.",
};

export default function StatementsGuidePage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#0a4b5e] to-[#026381] px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#b9e6f2]">
            <Link href="/wallet" className="hover:text-white transition">Wallet</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="font-semibold text-white">Reconciliation &amp; Statements</span>
          </nav>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Reconciliation &amp; Statements
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#d9f1f7] sm:text-base">
            Keep your books clean by matching opening balances, credits, debits, and closing balances across your wallet statements.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
              <FileSpreadsheet size={21} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">Filter by Date &amp; Type</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Narrow down your wallet ledger by date range, credit/debit type, or status (Success, Pending, Reversed) for fast monthly reconciliation.
            </p>
          </article>
          <article className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
              <ReceiptText size={21} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">Save Reference IDs</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Every wallet entry carries a unique transaction ID. Archive monthly statements for GST, accounting, or audit needs.
            </p>
          </article>
        </div>

        <div className="mx-auto mt-10 max-w-7xl flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6">
          <Link href="/wallet" className="inline-flex items-center gap-2 text-sm font-bold text-[#026381] hover:text-[#0C3D4C]">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Wallet
          </Link>
          <Link href="/wallet/add-money-guide" className="inline-flex items-center gap-2 rounded-xl bg-[#0289ad] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#026381]">
            Explore Top-Up Guide <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <ContactBanner />
    </main>
  );
}
