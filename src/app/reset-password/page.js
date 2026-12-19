"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, Lock, Mail, Phone } from "lucide-react";
import api from "../../../lib/api";
import { AuthErrorBox } from "../../../components/auth/AuthErrorBox";
import { OtpInput } from "../../../components/auth/OtpInput";

export default function ResetPasswordPage({ searchParams }) {
  const mobileFromUrl = searchParams?.mobile || "";
  const [identifier, setIdentifier] = useState(mobileFromUrl);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [verified, setVerified] = useState(false);
  const [otpBusy, setOtpBusy] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (resendSeconds > 0) {
      timerRef.current = setInterval(() => setResendSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [resendSeconds]);

  const canResend = resendSeconds === 0 && !otpBusy;

  const clearError = useCallback(() => setError(null), []);

  const handleResend = useCallback(async () => {
    if (!canResend || !identifier) return;
    setError(null);
    setOtpBusy(true);
    try {
      await api.auth.sendAuthOtp({ mobileNumber: identifier, purpose: "PASSWORD_RESET" });
      setResendSeconds(30);
    } catch (err) {
      setError(err);
    } finally {
      setOtpBusy(false);
    }
  }, [identifier, canResend]);

  const handleVerifyAndReset = useCallback(async (e) => {
    e.preventDefault();
    setError(null);

    if (!/^\d{6}$/.test(otp)) {
      setError({ message: "Enter the 6-digit OTP.", status: 400 });
      return;
    }
    if (!newPassword) {
      setError({ message: "Please enter a new password.", status: 400 });
      return;
    }
    if (newPassword.length < 8) {
      setError({ message: "Password must be at least 8 characters.", status: 400 });
      return;
    }
    if (newPassword !== confirmPassword) {
      setError({ message: "Passwords do not match.", status: 400 });
      return;
    }

    setLoading(true);
    try {
      await api.auth.resetPassword({ mobile: identifier, otp, purpose: "PASSWORD_RESET" });
      setVerified(true);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [identifier, otp, newPassword, confirmPassword, loading]);

  return (
    <div className="max-w-md mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 mb-6">
        <button
          type="button"
          onClick={() => { window.location.replace("/login"); }}
          className="flex items-center gap-2 text-sm text-[#0C3D4C] hover:underline font-medium"
        >
          <ArrowLeft size={16} /> Back to sign in
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-8 sm:p-12">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-extrabold text-[#0C3D4C]">Reset password</h1>
          <p className="mt-1 text-sm text-slate-600">Enter your new password below.</p>
        </div>

        <AuthErrorBox error={error} />

        {!verified ? (
          <form onSubmit={handleVerifyAndReset} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="reset-otp" className="text-sm font-medium text-slate-700">Enter OTP</label>
              <p className="text-xs text-slate-600">OTP sent to {maskIdentifier(identifier)}</p>
              <OtpInput value={otp} onChange={setOtp} length={6} disabled={otpBusy} autoFocus />
            </div>

            <div className="space-y-2">
              <label htmlFor="reset-new-password" className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <Lock size={16} /> New password
              </label>
              <div className="relative">
                <input
                  id="reset-new-password"
                  type={showNewPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  disabled={loading}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 pr-12 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] disabled:opacity-70"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-[#0C3D4C]"
                >
                  {showNewPassword ? <Mail size={16} /> : <Phone size={16} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="reset-confirm-password" className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <Lock size={16} /> Confirm password
              </label>
              <div className="relative">
                <input
                  id="reset-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={loading}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 pr-12 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] disabled:opacity-70"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-[#0C3D4C]"
                >
                  {showConfirmPassword ? <Mail size={16} /> : <Phone size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-[#6B7280]">Resend in {resendSeconds}s</span>
              <button
                type="button"
                onClick={handleResend}
                disabled={!canResend}
                className={`text-xs font-medium transition-colors ${canResend ? "text-[#0C3D4C]" : "text-[#9CA3AF]"}`}>
                {canResend ? "Resend OTP" : `Resend in ${resendSeconds}s`}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading || !/^\d{6}$/.test(otp) || !newPassword || newPassword !== confirmPassword}
              className={`w-full rounded-xl border px-5 py-3 font-bold transition-colors ${
                loading || !/^\d{6}$/.test(otp) || !newPassword || newPassword !== confirmPassword
                  ? "border-[#CBD5E1] text-[#6B7280] hover:bg-[#F8FAFC]"
                  : "border-[#0C3D4C] bg-[#0C3D4C] text-white hover:bg-[#0A3044]"
              }`}
            >
              {loading ? "Resetting…" : "Reset password"}
            </button>
          </form>
        ) : (
          <div className="text-center space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981]/10 text-[#15803d] mx-auto mb-4">
              <svg className="w-7 h-7" fill="none" stroke="#15803d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h2 className="text-lg font-bold text-[#0C3D4C]">Password reset</h2>
            <p className="text-sm text-slate-600">Your password has been reset successfully. You can now sign in with your new password.</p>
            <button
              type="button"
              onClick={() => { window.location.replace("/login"); }}
              className="w-full rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-5 py-3 font-bold text-white hover:bg-[#0A3044] transition-colors"
            >
              Sign in
            </button>
          </div>
        )}
      </div>
    </div>
  );

  function maskIdentifier(id) {
    if (!id) return "";
    if (id.includes("@")) {
      const [local, domain] = id.split("@");
      return local.slice(0, 2) + "****@" + domain;
    }
    return id.length > 4 ? "******" + id.slice(-4) : id;
  }
}
