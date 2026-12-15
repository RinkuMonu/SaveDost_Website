"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api, makeIdempotencyKey } from "../../lib/api";
import { Input } from "../ui";
import { OtpInput } from "../ui/OtpInput";
import { mobileMessage, nameMessage, emailMessage } from "./leadValidation";

export function DetailsStep({ form, handleInput, otpRequired, handleOtpVerified, onError, fieldErrors = {} }) {
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);
  const [attemptsLeft, setAttemptsLeft] = useState(null);
  const [otpBusy, setOtpBusy] = useState(false);
  const [otpError, setOtpError] = useState(null);
  const timerRef = useRef(null);
  const idemRef = useRef(null);

  useEffect(() => {
    if (resendSeconds > 0) {
      timerRef.current = setInterval(() => setResendSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [resendSeconds]);

  const canResend = resendSeconds === 0 && !otpBusy;

  const sendOtp = useCallback(async () => {
    if (!form.mobile || !/^[6-9]\d{9}$/.test(form.mobile)) { onError("Enter a valid mobile number."); return; }
    setOtpError(null);
    setOtpBusy(true);
    try {
      const res = await api.leads.sendLeadOtp({ mobile: form.mobile, purpose: "lead_application" });
      const data = res?.data || res || {};
      if (data.otpSent || res.ok || data.success) {
        setOtpSent(true);
        setResendSeconds(30);
        idemRef.current = makeIdempotencyKey("lead-otp");
        onError(null);
      } else {
        setOtpError(data?.message || "Could not send OTP.");
      }
    } catch (err) {
      setOtpError(err?.message || "Could not send OTP. Try again.");
    } finally {
      setOtpBusy(false);
    }
  }, [form.mobile, onError]);

  const verifyOtp = useCallback(async () => {
    if (!/^\d{6}$/.test(otp)) { setOtpError("Enter the 6-digit OTP."); return; }
    setOtpError(null);
    setOtpBusy(true);
    try {
      const res = await api.leads.verifyLeadOtp({ mobile: form.mobile, otp });
      const data = res?.data || res || {};
      if (data.verified || data.success || res.ok) {
        setOtpSent(true);
        handleOtpVerified();
        onError(null);
      } else {
        const attempts = data?.attemptsLeft != null ? data.attemptsLeft : null;
        setAttemptsLeft(attempts);
        setOtpError(data?.message || "Invalid OTP.");
      }
    } catch (err) {
      const attempts = err?.data?.attemptsLeft != null ? err.data.attemptsLeft : null;
      setAttemptsLeft(attempts);
      setOtpError(err?.message || "OTP verification failed.");
    } finally {
      setOtpBusy(false);
    }
  }, [otp, form.mobile, handleOtpVerified, onError]);

  const nameErr = nameMessage(form.name);
  const mobileErr = mobileMessage(form.mobile);
  const emailErr = emailMessage(form.email);

  return (
    <div className="space-y-4">
      <Input id="lead-name" label="Full name" value={form.name} onChange={(e) => handleInput("name", e.target.value)} error={nameErr || fieldErrors.name} required />
      <Input id="lead-mobile" label="Mobile number" type="tel" value={form.mobile} onChange={(e) => handleInput("mobile", e.target.value)} error={mobileErr || otpError || fieldErrors.mobile} required placeholder="9876543210" />
      <Input id="lead-email" label="Email address" type="email" value={form.email} onChange={(e) => handleInput("email", e.target.value)} error={emailErr || fieldErrors.email} />

      {otpRequired && (
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
          <h4 className="text-sm font-semibold text-[#0C3D4C] mb-3">Verify mobile</h4>
          {!otpSent ? (
            <div className="flex items-center gap-2 mb-3">
              <button type="button" disabled={!canResend} onClick={sendOtp} className="rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50 disabled:pointer-events-none hover:bg-[#0A3044]">
                {otpBusy ? "Sending…" : "Send OTP"}
              </button>
              {!canResend && !otpBusy && <span className="text-xs text-[#6B7280]">Resend in {resendSeconds}s</span>}
            </div>
          ) : null}
          {otpSent && (
            <div className="space-y-3">
              <OtpInput value={otp} onChange={setOtp} length={6} disabled={otpBusy} />
              <button type="button" disabled={otpBusy || !/^\d{6}$/.test(otp)} onClick={verifyOtp} className="w-full rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50 disabled:pointer-events-none hover:bg-[#0A3044]">
                {otpBusy ? "Verifying…" : "Verify OTP"}
              </button>
              {attemptsLeft != null && attemptsLeft < 10 && (
                <p className="text-xs text-[#6B7280]">Attempts left: {attemptsLeft}</p>
              )}
              {otpError && <p className="text-xs text-[#EF4444] font-medium">{otpError}</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default DetailsStep;
