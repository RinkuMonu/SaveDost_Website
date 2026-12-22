import Link from "next/link";
import ContactBanner from "../../../../components/ContactBanner";
import { ArrowLeft, ArrowRight, Banknote, ChevronRight, Clock } from "lucide-react";

export const metadata = {
  title: "Settlements & Bank Transfers | finUnique",
  description: "Learn how wallet-to-bank payouts work, IMPS/NEFT timelines, and how to track UTR references.",
};

export default function SettlementsGuidePage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#0a4b5e] to-[#026381] px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#b9e6f2]">
            <Link href="/wallet" className="hover:text-white transition">Wallet</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="font-semibold text-white">Settlements &amp; Bank Transfers</span>
          </nav>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Settlements &amp; Bank Transfers
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#d9f1f7] sm:text-base">
            Track how funds move from your digital wallet to your verified bank account using IMPS or NEFT.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
              <Banknote size={21} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">IMPS vs NEFT Settlements</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              IMPS settlements are typically processed within seconds to a few minutes 24x7, while NEFT settlements clear in half-hourly banking batches.
            </p>
          </article>
          <article className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
              <Clock size={21} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-xl font-extrabold text-[#0C3D4C]">Tracking with UTR Numbers</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Every completed bank settlement generates a Unique Transaction Reference (UTR). Share this UTR with your bank if a credit takes longer than expected.
            </p>
          </article>
        </div>

        <div className="mx-auto mt-10 max-w-7xl flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6">
          <Link href="/wallet" className="inline-flex items-center gap-2 text-sm font-bold text-[#026381] hover:text-[#0C3D4C]">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Wallet
          </Link>
          <Link href="/wallet/security-guide" className="inline-flex items-center gap-2 rounded-xl bg-[#0289ad] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#026381]">
            Next: Wallet Security <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <ContactBanner />
    </main>
  );
}
