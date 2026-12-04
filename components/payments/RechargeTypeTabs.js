"use client";

import Link from "next/link";

const tabs = [
  { href: "/service-payment/mobile", label: "Mobile", slug: "mobile" },
  { href: "/service-payment/dth", label: "DTH", slug: "dth" },
  { href: "/service-payment/recharge-history", label: "History", slug: "history" },
];

export default function RechargeTypeTabs({ active }) {
  return (
    <div className="mt-3 flex w-full gap-2 rounded-xl bg-[#eef7fa] p-1">
      {tabs.map((tab) => {
        const isActive = active === tab.slug;
        return (
          <Link
            key={tab.slug}
            href={tab.href}
            className={`flex-1 rounded-lg px-3 py-2 text-center text-xs font-semibold transition ${
              isActive
                ? "bg-white text-[#026381] shadow-sm"
                : "text-slate-500 hover:text-[#026381]"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
