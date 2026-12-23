"use client";

import { useState } from "react";
import PaymentAppModal from "./PaymentAppModal";

export default function MergedServiceAppCTA({ service, buttonText }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="mx-auto my-8 max-w-7xl px-4">
      <div className="rounded-2xl bg-[#0C3D4C] px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-bold">
          Continue with the FinUnique App
        </h2>
        <p className="mt-3 text-sm text-white/90">
          Scan the QR code to download the app and access available services.
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-5 rounded-xl bg-white px-6 py-3 font-semibold text-[#0C3D4C] hover:bg-slate-100"
        >
          {buttonText || "Open FinUnique App"}
        </button>
        <PaymentAppModal
          open={open}
          onClose={() => setOpen(false)}
          service={service}
        />
      </div>
    </section>
  );
}
