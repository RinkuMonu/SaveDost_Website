"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X, Smartphone } from "lucide-react";

export default function PaymentAppModal({
  open,
  onClose,
  service = "Payment",
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog?.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-labelledby="payment-app-title"
      className="m-auto w-[92%] max-w-[650px] rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-slate-900/70"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 rounded-full bg-slate-100 p-2"
        >
          <X size={20} />
        </button>

        <div className="text-center">
          <Image
            src="/image/finunque_logo_new.png"
            alt="finUnique"
            width={140}
            height={100}
            className="mx-auto mb-4 h-24 w-auto object-contain"
          />

          <h2
            id="payment-app-title"
            className="text-2xl font-bold text-[#0C3D4C]"
          >
            Continue with the finUnique App
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Download the app to access {service} services.
          </p>
        </div>

        <div className="mt-6 grid items-center gap-5 rounded-2xl bg-[#f0f7fa] p-5 sm:grid-cols-2">
          <div>
            <h3 className="font-bold text-[#0C3D4C]">
              How to continue
            </h3>

            <ol className="mt-3 list-decimal space-y-3 pl-5 text-sm text-slate-700">
              <li>Open your phone camera.</li>
              <li>Scan the QR code.</li>
              <li>Download the finUnique app.</li>
              <li>Sign in and select your service.</li>
            </ol>
          </div>

          <Image
            src="/MainQR.jpeg"
            alt="Scan to download finUnique"
            width={200}
            height={200}
            className="mx-auto rounded-xl bg-white p-3"
          />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href="https://play.google.com/store/apps/details?id=com.utility.finunique"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#026381] px-5 py-3 text-center font-semibold text-white"
          >
            Google Play
          </a>

          <a
            href="https://apps.apple.com/in/app/finunique/id6760808229"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-black px-5 py-3 text-center font-semibold text-white"
          >
            App Store
          </a>
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">
          No payment has been initiated on this website. Details entered here are not transferred to the app; enter them again there.
        </p>
      </div>
    </dialog>
  );
}
