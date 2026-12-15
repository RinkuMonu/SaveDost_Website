"use client";

import { FileText, ShieldCheck, Phone, Target } from "lucide-react";
import { toArray } from "./leadConstants";

const STEP_CONFIG = [
  { title: "Apply", description: "Fill in a short form online", icon: <FileText size={20} className="text-[#0C3D4C]" /> },
  { title: "We verify", description: "We check your details and confirm your mobile", icon: <ShieldCheck size={20} className="text-[#0C3D4C]" /> },
  { title: "Partner contacts you", description: "Our partner calls to complete the process", icon: <Phone size={20} className="text-[#0C3D4C]" /> },
  { title: "Done", description: "Track your status and get cashback if offered", icon: <Target size={20} className="text-[#0C3D4C]" /> },
];

export function HowItWorks({ steps = ["Apply", "We verify", "Partner contacts you", "Done"] }) {
  const items = toArray(steps);
  if (items.length === 0) return null;
  return (
    <section className="mt-10">
      <h3 className="section-heading">How it works</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto relative">
        <div className="hidden lg:block absolute left-2 top-16 bottom-16 w-[1px] bg-[#E2E8F0]" />
        {items.map((stepText, i) => {
          const config = STEP_CONFIG[i] || { title: stepText, description: "", icon: <FileText size={20} className="text-[#0C3D4C]" /> };
          return (
            <div key={i} className="relative flex flex-col items-start gap-2 pl-8 min-h-[120px]">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold border-2 bg-white shadow-sm z-10" style={{ borderColor: "#0C3D4C", color: "#0C3D4C" }}>
                  {i + 1}
                </div>
                {config.icon}
              </div>
              <h4 className="font-semibold text-[#173558] text-sm">{config.title}</h4>
              <p className="text-xs text-slate-600 leading-tight">{config.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HowItWorks;
