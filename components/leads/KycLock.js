"use client";

import { Card } from "../ui";
import Link from "next/link";

export function KycLock() {
  return (
    <Card className="rounded-xl border border-[#FFFBEB] bg-[#FFFDF2] p-6">
      <div className="flex items-start gap-3">
        <div className="shrink-0 mt-1 text-[#D97706]">!</div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-[#0C3D4C]">KYC required</h3>
          <p className="mt-1 text-sm text-[#6B7280]">Complete your KYC before you can apply for this service.</p>
        </div>
      </div>
      <div className="mt-4">
        <Link href="/identity-checks" className="inline-flex items-center gap-2 rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-5 py-2.5 font-bold text-white text-sm hover:bg-[#0A3044]">Complete KYC</Link>
      </div>
    </Card>
  );
}
