"use client";

import Image from "next/image";
import { useState } from "react";
import PaymentAppModal from "./PaymentAppModal";
import { usePaymentQr } from "./usePaymentQr";
import { MOBILE_OPERATOR_ORDER } from "./rechargeShared";

export default function MobileRechargeForm({ slug }) {
  const { qrOpen, qrService, openQr, closeQr } = usePaymentQr();
  const [mode, setMode] = useState("Prepaid");
  const [mobile, setMobile] = useState("");
  const [operator, setOperator] = useState(MOBILE_OPERATOR_ORDER[0] || "");
  const [amount, setAmount] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!mobile.trim() || !amount.trim()) return;
    openQr("Mobile Recharge");
  };

  return (
    <>
      <div className="w-full max-w-[450px] rounded-[22px] border border-[#d9edf2] bg-white p-5 shadow-[0_16px_38px_rgba(12,61,76,0.12)] sm:p-6 lg:max-w-none lg:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#026381]">
            finUnique Payments
          </p>
          <Image
            src="/image/bharat-logo.webp"
            alt="Bharat Connect"
            width={1280}
            height={512}
            className="h-auto w-20 shrink-0 object-contain sm:w-24"
          />
        </div>
        <h1 className="mt-2 text-xl font-extrabold tracking-tight text-[#0C3D4C]">Recharge or Pay Mobile Bill</h1>

        <div className="mt-4 flex gap-5">
          {["Prepaid", "Postpaid"].map((item) => (
            <label
              key={item}
              htmlFor={`${slug || "mobile"}-mode-${item}`}
              className="native-choice-label flex items-center gap-2 text-sm text-slate-700"
            >
              <input
                id={`${slug || "mobile"}-mode-${item}`}
                type="radio"
                name="payment-mode"
                value={item}
                checked={mode === item}
                onChange={() => setMode(item)}
                className="native-choice"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>

        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-500">Mobile Number</span>
            <input
              id={`${slug || "mobile"}-mobile`}
              name="mobile"
              type="text"
              inputMode="numeric"
              placeholder="Enter 10-digit mobile number"
              aria-label="Mobile Number"
              value={mobile}
              onChange={(event) => setMobile(event.target.value)}
              className="h-12 w-full rounded-xl border border-[#cfe5eb] bg-[#f7fafb] px-[14px] text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-500">Operator</span>
            <select
              id={`${slug || "mobile"}-operator`}
              name="operator"
              aria-label="Mobile Operator"
              value={operator}
              onChange={(event) => setOperator(event.target.value)}
              className="h-12 w-full rounded-xl border border-[#cfe5eb] bg-[#f7fafb] px-[14px] text-sm text-slate-700 outline-none transition focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"
            >
              {MOBILE_OPERATOR_ORDER.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-500">Amount</span>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[14px] top-1/2 -translate-y-1/2 text-sm text-slate-500"
              >
                {"\u20B9"}
              </span>
              <input
                id={`${slug || "mobile"}-amount`}
                name="amount"
                type="text"
                inputMode="numeric"
                placeholder="Enter amount"
                aria-label="Amount"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                className="h-12 w-full rounded-xl border border-[#cfe5eb] bg-[#f7fafb] pl-9 pr-[14px] text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"
              />
            </div>
          </label>

          <button
            type="submit"
            disabled={!mobile.trim() || !amount.trim()}
            className="mt-1 w-full rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(2,99,129,0.24)] transition disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-0.5 hover:from-[#18b6ec] hover:to-[#0C3D4C]"
          >
            Proceed to Recharge
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] leading-4 text-slate-400">
          Secure payments powered by FinUnique. Your details are protected.
        </p>
      </div>

      <PaymentAppModal open={qrOpen} onClose={closeQr} service={qrService} />
    </>
  );
}
