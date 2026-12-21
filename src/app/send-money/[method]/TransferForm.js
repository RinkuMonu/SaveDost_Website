"use client";

import { useState } from "react";
import Link from "next/link";
import PaymentAppModal from "../../../../components/payments/PaymentAppModal";
import { ArrowLeft, Smartphone, AtSign, ShieldCheck } from "lucide-react";

export default function TransferForm({ method }) {
  const isMobile = method === "mobile";
  const Icon = isMobile ? Smartphone : AtSign;

  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [review, setReview] = useState(false);
  const [showPaymentApp, setShowPaymentApp] = useState(false);

  const validRecipient = isMobile
    ? /^\d{10}$/.test(recipient)
    : /^[\w.-]{2,256}@[\w.-]{2,64}$/.test(recipient.trim());

  const validAmount =
    /^\d+(\.\d{1,2})?$/.test(amount) &&
    Number(amount) > 0 &&
    Number.isFinite(Number(amount));

  const formattedAmount = Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <main className="min-h-screen bg-[#f0f8fa] px-4 py-10">
      <div className="mx-auto max-w-lg">

        <Link
          href="/send-money"
          className="mb-6 inline-flex items-center gap-2 font-semibold text-[#0b3d4b]"
        >
          <ArrowLeft size={18} /> Back to Send Money
        </Link>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-50 text-[#00758b]">
            <Icon size={28} />
          </div>

          <h1 className="text-2xl font-bold text-[#0b3d4b]">
            {isMobile ? "Send to Mobile Number" : "Send to UPI ID"}
          </h1>

          <p className="mb-6 mt-2 text-sm text-gray-500">
            Enter recipient details to review your payment.
          </p>

          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (validRecipient && validAmount) setReview(true);
            }}
          >
            <div>
              <label htmlFor="recipient" className="mb-2 block font-semibold">
                {isMobile ? "Mobile Number" : "UPI ID"}
              </label>

              <input
                id="recipient"
                type="text"
                inputMode={isMobile ? "numeric" : "text"}
                maxLength={isMobile ? 10 : 321}
                autoComplete="off"
                value={recipient}
                onChange={(e) => {
                  setRecipient(isMobile
                    ? e.target.value.replace(/\D/g, "")
                    : e.target.value);
                  setReview(false);
                }}
                placeholder={isMobile ? "Enter 10-digit mobile number" : "example@upi"}
                className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-cyan-600"
                required
              />

              {recipient && !validRecipient && (
                <p className="mt-1 text-sm text-red-600">
                  Enter a valid {isMobile ? "mobile number" : "UPI ID format"}.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="amount" className="mb-2 block font-semibold">
                Enter Amount (₹)
              </label>

              <input
                id="amount"
                type="text"
                inputMode="decimal"
                maxLength={12}
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setReview(false);
                }}
                placeholder="0.00"
                className="w-full rounded-xl border border-gray-300 p-4 text-2xl font-bold outline-none focus:border-cyan-600"
                required
              />
            </div>

            <div>
              <label htmlFor="note" className="mb-2 block font-semibold">
                Payment Note (Optional)
              </label>

              <input
                id="note"
                value={note}
                maxLength={100}
                onChange={(e) => {
                  setNote(e.target.value);
                  setReview(false);
                }}
                placeholder="Add a note"
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

            <button
              type="submit"
              disabled={!validRecipient || !validAmount}
              className="w-full rounded-xl bg-[#00758b] py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Review Payment
            </button>
          </form>

          {review && (
            <div className="mt-6 rounded-xl border border-cyan-200 bg-cyan-50 p-5">

              <h2 className="font-bold text-[#0b3d4b]">
                Payment Summary
              </h2>

              <p className="my-4 text-3xl font-bold text-[#00758b]">
                ₹{formattedAmount}
              </p>

              <p className="break-all text-sm">
                Recipient: {isMobile ? "+91 " : ""}{recipient}
              </p>

              <p className="mt-2 text-sm">
                Recipient verification: Pending
              </p>

              <p className="mt-2 text-sm">
                Payment Method: UPI
              </p>

              {note && <p className="mt-2 break-words text-sm">Note: {note}</p>}

              <button
                type="button"
                disabled={!validRecipient || !validAmount || !review}
                onClick={() => setShowPaymentApp(true)}
                className="mt-5 w-full rounded-xl bg-[#00758b] py-3 font-bold text-white disabled:opacity-50"
              >
                Pay Now
              </button>

              <p className="mt-3 text-center text-xs text-gray-600">
                Continue in the finUnique app to complete your payment.
                No money has been transferred.
              </p>
            </div>
          )}

          <div className="mt-6 flex items-center gap-2 rounded-xl bg-gray-50 p-3 text-xs text-gray-600">
            <ShieldCheck size={22} />
            Recipient verification and secure payment authorization are required.
          </div>

        </div>
      </div>
      <PaymentAppModal
        open={showPaymentApp}
        onClose={() => setShowPaymentApp(false)}
        service="Send Money"
      />
    </main>
  );
}
