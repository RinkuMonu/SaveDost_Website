"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, WalletCards } from "lucide-react";

export default function CourierHero({ walletBalance, kyc }) {
  const verified = ["min", "full"].includes(String(kyc?.level || "").toLowerCase()) || String(kyc?.status || kyc?.kycStatus || "").toLowerCase() === "verified";
  const balance = walletBalance == null ? null : Number(walletBalance);
  const formatINR = (amount) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(amount) || 0);
  return (
    <section className="relative overflow-hidden rounded-[30px] bg-[linear-gradient(135deg,#026381_0%,#0C3D4C_100%)] text-white p-5 sm:p-7 lg:p-9 shadow-sm">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_3s_infinite] pointer-events-none"></div>
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex flex-col">
          <p className="text-xs font-bold uppercase tracking-widest text-[#7dd3fc]">SaveDost Courier</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Courier</h1>
          <p className="mt-2 text-sm text-white/90 max-w-xl leading-relaxed">Send parcels anywhere in India. Compare couriers, book in minutes, track live.</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full lg:w-auto">
          <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm backdrop-blur-sm">
            <WalletCards size={16} />
            <span>{balance == null ? "—" : formatINR(balance)}</span>
            <span className="text-xs text-white/60">Wallet balance</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm backdrop-blur-sm">
            <ShieldCheck size={16} />
            <span className={verified ? "text-[#7dd3fc]" : "text-[#fca5a5]"}>{verified ? "KYC Verified" : "KYC Pending"}</span>
            {!verified && <Link href="/identity-checks" className="text-xs font-bold underline underline-offset-4 hover:text-white">Complete KYC</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
