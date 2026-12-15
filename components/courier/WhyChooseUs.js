"use client";

import { ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { Card } from "../ui";

const FEATURES = [
  { icon: ShieldCheck, title: "Secure wallet payment", description: "Pay directly from your SaveDost wallet. No cards, no extra charges." },
  { icon: Truck, title: "Live tracking", description: "Track your parcel in real time from pickup to delivery." },
  { icon: RefreshCw, title: "Instant refund on cancel", description: "Cancelled shipments are refunded to your wallet immediately." },
];

export default function WhyChooseUs() {
  return (
    <section className="mt-8 grid gap-4 sm:grid-cols-3">
      {FEATURES.map(({ icon: Icon, title, description }) => (
        <Card key={title} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f0fafb] text-[#0C3D4C] mb-3"><Icon size={22} /></div>
          <p className="font-semibold text-[#173558]">{title}</p>
          <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">{description}</p>
        </Card>
      ))}
    </section>
  );
}
