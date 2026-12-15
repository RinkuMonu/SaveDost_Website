"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { ClipboardCopy } from "./ClipboardCopy";

export function courierFriendlyMessage(error) {
  const code = String(error?.code || "").toUpperCase();
  const msg = String(error?.message || "");
  const status = Number(error?.status);
  const low = msg.toLowerCase();
  if (code === "SERVICE_NOT_CONFIGURED" || low.includes("not configured") || low.includes("service is not configured")) {
    return "Courier service is not available right now. Please try again later.";
  }
  if (code === "COURIER_PROVIDER_UNAVAILABLE" || low.includes("provider unavailable") || low.includes("service is not available")) {
    return "Courier service is not available right now. Please try again later.";
  }
  if (code === "COURIER_NOT_SERVICEABLE" || low.includes("not serviceable")) {
    return "This route is not serviceable right now. Please check the pickup and delivery pincodes.";
  }
  if (code === "PINCODE_INVALID") return "Please enter a valid 6-digit pincode.";
  if (code === "PINCODE_NOT_FOUND") return "Pincode not found. Please enter a valid pincode.";
  if (code === "WEIGHT_EXCEEDED") return "Parcel weight exceeds the allowed limit for this route.";
  if (code === "DECLARATION_REQUIRED") return "Please accept the prohibited-items declaration to continue.";
  if (code === "COURIER_RATE_CHANGED") return "The courier rate has changed. Please confirm the new price.";
  if (code === "INSUFFICIENT_BALANCE") return "Insufficient wallet balance. Please add money and try again.";
  if (code === "KYC_REQUIRED") return "Complete your KYC to book a shipment.";
  if (status === 429 || low.includes("rate limit") || low.includes("too many requests")) return "Too many requests. Please wait a moment and try again.";
  if (status === 503 || low.includes("temporarily unavailable")) return "The service is temporarily unavailable. Please try again shortly.";
  return msg || "Something went wrong. Please try again.";
}

export function CourierErrorBox({ title, description, error, onRetry, retryLabel }) {
  const [tech, setTech] = useState(false);
  const friendly = error ? courierFriendlyMessage(error) : (description || "Something went wrong.");
  const code = error?.code || error?.status;
  const requestId = error?.data?.requestId;
  return (
    <div className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="shrink-0 p-2 rounded-full bg-[#FEE2E2] text-[#EF4444]">!</div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-[#0C3D4C]">{title || "Something went wrong"}</h3>
          <p className="mt-1 text-sm text-[#6B7280]">{friendly}</p>
          {onRetry && (
            <button type="button" onClick={onRetry} className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A3044] transition-colors">
              {retryLabel || "Try again"} <RefreshCw size={16} className="animate-spin" />
            </button>
          )}
        </div>
      </div>
      {(code || requestId) && (
        <div className="mt-4 pt-3 border-t border-[#FECACA]">
          <button type="button" onClick={() => setTech((t) => !t)} className="text-xs font-semibold text-[#0C3D4C] underline underline-offset-4 hover:text-[#0A3044]">
            Technical details
          </button>
          {tech && (
            <div className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#f8fafc] p-3 text-xs leading-relaxed">
              <div className="mb-1"><span className="text-[#6B7280]">Code: </span><span className="font-mono text-slate-700">{code || "—"}</span></div>
              {requestId && (
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-[#6B7280]">Request ID: </span>
                  <span className="font-mono text-slate-700 truncate max-w-xs">{requestId}</span>
                  <ClipboardCopy value={String(requestId)} />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default CourierErrorBox;
