"use client";

import { useState } from "react";
import api from "../../lib/api";
import { PackageCheck, MapPin, Scale, Truck } from "lucide-react";

export default function CourierPage() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const check = async (event) => {
    event.preventDefault();
    setError("");
    setResult(null);
    if (!/^\d{6}$/.test(origin) || !/^\d{6}$/.test(destination) || Number(weight) <= 0) {
      setError("Enter valid 6-digit pincodes and a parcel weight.");
      return;
    }
    setBusy(true);
    try {
      const response = await api.courier.serviceability({
        pickupPincode: origin,
        deliveryPincode: destination,
        weightKg: Number(weight),
      });
      setResult(response?.data || response);
    } catch (requestError) {
      setError(requestError?.message || "Unable to check courier serviceability.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-[620px] bg-[#f4f8fa] px-4 py-10 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 rounded-[28px] bg-[#0C3D4C] p-6 text-white sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#84d5eb]">
              Courier service
            </p>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Send parcels across India</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
              Check pickup and delivery serviceability, enter parcel details, compare options, and
              track your shipment.
            </p>
          </div>
          <form onSubmit={check} className="rounded-2xl bg-white p-5 text-[#0C3D4C] sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-bold">
                Pickup pincode
                <input
                  value={origin}
                  onChange={(event) => setOrigin(event.target.value.replace(/\D/g, "").slice(0, 6))}
                  inputMode="numeric"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#cfe3e8] px-3"
                  placeholder="110001"
                />
              </label>
              <label className="text-sm font-bold">
                Delivery pincode
                <input
                  value={destination}
                  onChange={(event) =>
                    setDestination(event.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  inputMode="numeric"
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-[#cfe3e8] px-3"
                  placeholder="400001"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm font-bold">
              Parcel weight (kg)
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={weight}
                onChange={(event) => setWeight(event.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#cfe3e8] px-3"
                placeholder="1"
              />
            </label>
            {error && (
              <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
                {error}
              </p>
            )}
            {result && (
              <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">
                Serviceability result received. Review available pickup and delivery options.
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="mt-5 min-h-11 w-full rounded-xl bg-[#026381] px-5 text-sm font-bold text-white disabled:opacity-60"
            >
              {busy ? "Checking..." : "Check serviceability"}
            </button>
          </form>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [MapPin, "Location coverage", "Check pickup and delivery pincodes."],
            [Scale, "Parcel details", "Enter weight and shipment information accurately."],
            [Truck, "Courier options", "Compare available courier partners and service levels."],
            [PackageCheck, "Tracking", "Keep the shipment reference to track delivery progress."],
          ].map(([Icon, title, text]) => (
            <article key={title} className="rounded-2xl border border-[#d9e8ec] bg-white p-5">
              <Icon size={22} className="text-[#026381]" />
              <h2 className="mt-3 font-extrabold text-[#0C3D4C]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
