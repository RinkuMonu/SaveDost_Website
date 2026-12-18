"use client";

import { useCallback, useRef, useState } from "react";
import { Input } from "../ui";
import { Button } from "../ui";

export function LeadOTP({ mobile, onVerified, onError, busy }) {
  const [otp, setOtp] = useState("");
  const [resendBusy, setResendBusy] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const timerRef = useRef(null);

  const startTimer = useCallback(() => {
    setResendSeconds(30);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setResendSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
  }, []);

  const handleSendOtp = async () => {
    setResendBusy(true);
    try {
      const res = await fetch("/api/backend/leads/otp/send", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile }),
      });
      const data = await res.text().then((t) => { try { return t ? JSON.parse(t) : {}; } catch { return {}; } });
      if (res.ok) {
        startTimer();
      } else {
        onError?.(new Error(data?.message || "Failed to send OTP"));
      }
    } catch {
      onError?.(new Error("Network error. Please check your connection and try again."));
    } finally {
      setResendBusy(false);
    }
  };

  const handleResend = async () => {
    if (resendSeconds > 0 || resendBusy) return;
    await handleSendOtp();
  };

  const handleVerify = async () => {
    if (!otp || otp.length !== 6) return;
    try {
      const res = await fetch("/api/backend/leads/otp/verify", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, otp }),
      });
      const data = await res.text().then((t) => { try { return t ? JSON.parse(t) : {}; } catch { return {}; } });
      if (res.ok) {
        onVerified?.(data);
      } else {
        setAttemptsLeft((a) => a - 1);
        onError?.(new Error(data?.message || "Invalid OTP"));
      }
    } catch {
      onError?.(new Error("Network error. Please check your connection and try again."));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-[#6B7280]">Verify mobile</span>
        <span className="text-xs text-[#0C3D4C]">{maskPhone(mobile)}</span>
      </div>
      <div className="flex gap-2">
        <Input
          id="courier-lead-otp"
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
          placeholder="000000"
          className="flex-1"
        />
        <Button type="button" onClick={handleVerify} disabled={busy || otp.length !== 6} className="px-4">
          {busy ? <span className="animate-pulse inline-block w-3 h-3 rounded-full bg-current"></span> : "Verify"}
        </Button>
      </div>
      <div className="flex items-center justify-between gap-2">
        {resendSeconds > 0 ? (
          <span className="text-xs text-[#6B7280]">Resend in {resendSeconds}s</span>
        ) : (
          <button type="button" onClick={handleResend} disabled={resendBusy} className="text-xs font-semibold text-[#0C3D4C] hover:text-[#0A3044] disabled:opacity-50">Resend OTP</button>
        )}
        {attemptsLeft <= 0 && (
          <span className="text-xs text-[#EF4444] font-medium">Max attempts reached</span>
        )}
      </div>
    </div>
  );
}

function maskPhone(value) {
  const s = String(value || "");
  return s.length <= 4 ? s : `XXXXXX${s.slice(-4)}`;
}

export default LeadOTP;
