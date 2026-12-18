"use client";

import { FileText, ShieldCheck, Phone, Target, ArrowRight } from "lucide-react";
import { toArray } from "./leadConstants";

const STEP_CONFIG = [
  { title: "Apply", description: "Fill in a short form online", icon: <FileText size={18} className="text-[#0C3D4C]" /> },
  { title: "We verify", description: "We check your details and confirm your mobile", icon: <ShieldCheck size={18} className="text-[#0C3D4C]" /> },
  { title: "Partner contacts you", description: "Our partner calls to complete the process", icon: <Phone size={18} className="text-[#0C3D4C]" /> },
  { title: "Done", description: "Track your status and get cashback if offered", icon: <Target size={18} className="text-[#0C3D4C]" /> },
];

export function HowItWorks({ steps = ["Apply", "We verify", "Partner contacts you", "Done"] }) {
  const items = toArray(steps);
  if (items.length === 0) return null;
  return (
    <section className="mt-8 bg-[#F8FAFC] rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
      <div className="px-6 sm:px-8 py-5 border-b border-[#F1F5F9] bg-[#F1F5F9]">
        <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider">How it works</h3>
      </div>
      <div className="relative px-6 sm:px-8 py-6">
        <div className="hidden lg:block absolute left-6 right-6 top-[52px] h-[2px] bg-[#E2E8F0]" />
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {items.map((stepText, i) => {
            const config = STEP_CONFIG[i] || { title: stepText, description: "", icon: <FileText size={18} className="text-[#0C3D4C]" /> };
            const isLast = i === items.length - 1;
            return (
              <div key={i} className="flex flex-col items-start gap-3 relative z-10">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold border-2 bg-white shadow-sm z-10" style={{ borderColor: "#0C3D4C", color: "#0C3D4C" }}>
                    {i + 1}
                  </div>
                  {config.icon}
                </div>
                <h4 className="font-semibold text-[#173558] text-sm">{config.title}</h4>
                <p className="text-xs text-slate-600 leading-tight">{config.description}</p>
                {!isLast && (
                  <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#0C3D4C]" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
