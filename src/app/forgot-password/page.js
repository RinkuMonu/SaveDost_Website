"use client";

import { useCallback, useState } from "react";
import { Mail, Phone, ArrowLeft } from "lucide-react";
import api from "../../../lib/api";
import { AuthErrorBox } from "../../../components/auth/AuthErrorBox";

export default function ForgotPasswordPage() {
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setError(null);
    if (!identifier.trim()) {
      setError({ message: "Please enter your mobile number or email.", status: 400 });
      return;
    }
    setLoading(true);
    try {
      const res = await api.auth.forgotPassword({ mobileNumber: identifier, email: identifier, purpose: "PASSWORD_RESET" });
      if (res.success) {
        setSent(true);
      } else {
        setError({ message: res.message || "Could not send OTP.", status: res.status || 400 });
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [identifier]);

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
          <h1 className="text-2xl font-extrabold text-[#0C3D4C]">Forgot password</h1>
          <p className="mt-1 text-sm text-slate-600">Reset your password with an OTP sent to your mobile.</p>
        </div>

        <AuthErrorBox error={error} />

        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="reset-identifier" className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <Mail size={16} /> Mobile number or email
              </label>
              <input
                id="reset-identifier"
                type="text"
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                disabled={loading}
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] disabled:opacity-70"
                placeholder="9876543210 or you@example.com"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !identifier.trim()}
              className={`w-full rounded-xl border px-5 py-3 font-bold transition-colors ${
                loading || !identifier.trim()
                  ? "border-[#CBD5E1] text-[#6B7280] hover:bg-[#F8FAFC]"
                  : "border-[#0C3D4C] bg-[#0C3D4C] text-white hover:bg-[#0A3044]"
              }`}
            >
              {loading ? "Sending…" : "Send OTP"}
            </button>
          </form>
        ) : (
          <div className="text-center space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981]/10 text-[#15803d] mx-auto mb-4">
              <svg className="w-7 h-7" fill="none" stroke="#15803d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h2 className="text-lg font-bold text-[#0C3D4C]">OTP sent</h2>
            <p className="text-sm text-slate-600">An OTP has been sent to {maskIdentifier(identifier)}. Use it to reset your password.</p>
            <button
              type="button"
              onClick={() => { window.location.replace("/reset-password?mobile=" + encodeURIComponent(identifier)); }}
              className="w-full rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-5 py-3 font-bold text-white hover:bg-[#0A3044] transition-colors"
            >
              Reset password
            </button>
          </div>
        )}
      </div>
    </div>
  );

  function maskIdentifier(id) {
    if (id.includes("@")) {
      const [local, domain] = id.split("@");
      return local.slice(0, 2) + "****@" + domain;
    }
    return id.length > 4 ? "******" + id.slice(-4) : id;
  }
}
