"use client";

import {
  Wifi,
  Sun,
  Landmark,
  QrCode,
  CreditCard,
  Link,
  Building2,
  PiggyBank,
  Layout,
  Check,
  Volume2,
} from "lucide-react";
import { normalizeSubTypes, toArray } from "./leadConstants";

const SUBTYPE_ICONS = {
  AIRTEL: Wifi,
  JIO: Wifi,
  ROOFTOP_HOME: Sun,
  SOCIETY: Sun,
  COMMERCIAL: Sun,
  SAVINGS_ACCOUNT: PiggyBank,
  DEMAT_ACCOUNT: Building2,
  FIXED_DEPOSIT: CreditCard,
  QR: QrCode,
  POS: CreditCard,
  PAYMENT_LINK: Link,
  PAYMENT_GATEWAY: Link,
  SOUNDBOX: Volume2,
};

export function SubTypeCards({ subTypes, selectedSubTypeValue, onSelect }) {
  const items = normalizeSubTypes(toArray(subTypes));
  if (items.length === 0) return null;

  const selectedValue = String(selectedSubTypeValue || "");
  const Icon = SUBTYPE_ICONS[selectedValue.toUpperCase()] || Layout;

  return (
    <section className="mt-8 bg-white rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
      <div className="px-6 sm:px-8 py-5 border-b border-[#F1F5F9] bg-[#F8FAFC]">
        <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider">
          Choose service type
        </h3>
      </div>
      <div className="grid gap-3 p-4 sm:p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((st) => {
          const selected = selectedValue === String(st.value);
          const Comp = SUBTYPE_ICONS[String(st.value).toUpperCase()] || Layout;
          return (
            <button
              key={st.value}
              type="button"
              role="checkbox"
              aria-checked={selected}
              onClick={() => onSelect(st.value)}
              className={`flex flex-col items-center gap-2 rounded-xl border p-4 sm:p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C3D4C] focus-visible:ring-offset-2 ${selected ? "border-[#0C3D4C] bg-[#EFF7F8]" : "border-[#F1F5F9] bg-white hover:border-[#CBD5E1]"}`}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: selected ? "#0C3D4C" : "#F1F5F9" }}
              >
                <Comp size={18} className={selected ? "text-white" : "text-[#0C3D4C]"} />
              </div>
              <span
                className={`text-sm font-semibold ${selected ? "text-[#0C3D4C]" : "text-[#173558]"}`}
              >
                {st.label}
              </span>
              {st.description && (
                <p className="text-[10px] text-slate-500 leading-tight text-center">
                  {st.description}
                </p>
              )}
              {selected && <Check size={14} className="text-[#10B981]" />}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default SubTypeCards;
