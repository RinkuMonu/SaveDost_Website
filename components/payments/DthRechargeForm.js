"use client";

import Image from "next/image";
import { useState } from "react";
import PaymentAppModal from "./PaymentAppModal";
import { usePaymentQr } from "./usePaymentQr";
import { DTH_OPERATOR_ORDER } from "./rechargeShared";

export default function DthRechargeForm({ slug }) {
  const { qrOpen, qrService, openQr, closeQr } = usePaymentQr();
  const [operator, setOperator] = useState(DTH_OPERATOR_ORDER[0] || "");
  const [subscriberId, setSubscriberId] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!subscriberId.trim() || !amount.trim()) return;
    openQr("DTH Recharge");
  };

  return (
    <>
      <div className="dthRechargeForm w-full max-w-[450px] rounded-[22px] border border-[#d9edf2] bg-white p-5 shadow-[0_16px_38px_rgba(12,61,76,0.12)] sm:p-6 lg:max-w-none lg:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#026381]">
            finUnique Payments
          </p>
          <Image
            src="/image/bharat-logo.webp"
            alt="Bharat Connect"
            width={1280}
            height={512}
            className="dthRechargeLogo h-auto w-20 shrink-0 object-contain sm:w-24"
          />
        </div>
        <h1 className="mt-2 text-xl font-extrabold tracking-tight text-[#0C3D4C]">Recharge Your DTH</h1>

        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-500">Subscriber ID</span>
            <input
              id={`${slug || "dth"}-subscriber-id`}
              name="subscriberId"
              type="text"
              placeholder="Enter subscriber ID"
              aria-label="Subscriber ID"
              value={subscriberId}
              onChange={(event) => setSubscriberId(event.target.value)}
              className="h-12 w-full rounded-xl border border-[#cfe5eb] bg-[#f7fafb] px-[14px] text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-500">DTH Operator</span>
            <select
              id={`${slug || "dth"}-operator`}
              name="operator"
              aria-label="DTH Operator"
              value={operator}
              onChange={(event) => setOperator(event.target.value)}
              className="h-12 w-full rounded-xl border border-[#cfe5eb] bg-[#f7fafb] px-[14px] text-sm text-slate-700 outline-none transition focus:border-[#00a8e8] focus:ring-[#00a8e8]/15"
            >
              {DTH_OPERATOR_ORDER.map((item) => (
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
                id={`${slug || "dth"}-amount`}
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
            disabled={!subscriberId.trim() || !amount.trim()}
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
