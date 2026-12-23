import Link from "next/link";
import ContactBanner from "../../../../components/ContactBanner";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, CreditCard, Smartphone, Wallet } from "lucide-react";

export const metadata = {
  title: "Wallet Top-Up & Add Money Guide | finUnique",
  description: "Learn how to add money to your finUnique wallet using UPI, net banking, or cards, and what to do if a top-up is pending.",
};

export default function AddMoneyGuidePage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-[#0C3D4C] via-[#0a4b5e] to-[#026381] px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#b9e6f2]">
            <Link href="/wallet" className="hover:text-white transition">Wallet</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="font-semibold text-white">Wallet Top-Up &amp; Add Money Guide</span>
          </nav>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Wallet Top-Up &amp; Add Money Guide
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#d9f1f7] sm:text-base">
            Understand supported funding channels, instant credit timelines, and how failed or pending debits are reconciled.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-3">
          {[
            { icon: Smartphone, title: "UPI Apps & QR", text: "Add funds instantly using any UPI-enabled app with zero or minimal convenience fee depending on your plan." },
            { icon: Wallet, title: "Net Banking", text: "Transfer directly from supported retail or corporate bank accounts for higher single-transaction top-ups." },
            { icon: CreditCard, title: "Debit & Credit Cards", text: "Fund your wallet via supported cards. Note that card-network processing fees may apply per partner terms." },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-7xl rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6">
          <h3 className="text-lg font-extrabold text-[#0C3D4C]">What if money is debited but wallet balance is not updated?</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Wait 15–30 minutes for bank/gateway status sync before retrying.",
              "Check your Wallet Transaction History for a Pending or Failed status.",
              "Note the gateway reference ID or bank UTR before contacting support.",
              "Failed transactions are typically auto-reversed to your source bank within 3–5 business days.",
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-2 rounded-xl border border-[#e3f0f3] bg-white p-3.5 text-xs leading-5 text-slate-600">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#65ae31]" aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e3f0f3] pt-5">
            <Link href="/wallet" className="inline-flex items-center gap-2 text-sm font-bold text-[#026381] hover:text-[#0C3D4C]">
              <ArrowLeft size={16} aria-hidden="true" /> Back to Wallet
            </Link>
            <Link href="/wallet/kyc-limits" className="inline-flex items-center gap-2 rounded-xl bg-[#0289ad] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#026381]">
              Next: Wallet Limits &amp; KYC <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <ContactBanner />
    </main>
  );
}
