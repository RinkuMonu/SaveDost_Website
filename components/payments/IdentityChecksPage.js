"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight, BadgeCheck, Banknote, Car, Check, ChevronDown, CircleAlert, Clock3,
  Cloud, CreditCard, FileCheck2, FileText, Fingerprint, LockKeyhole,
  RefreshCw, ShieldCheck, Send, Ticket, WalletCards, X,
} from "lucide-react";
import {
  verifyDrivingLicence,
  verifyVehicleRc,
  checkChallan,
  verifyGst,
  verifyBankAccount,
  initiateDigilocker,
  getDigilockerStatus,
  getDigilockerDocuments,
} from "./walletBillApi";
import Drawer from "../ui/Drawer";
import { api } from "../../lib/api";

const CONSENT_VERSION = "identity-checks-v1";
const HISTORY_LIMIT = 10;
const KYC_STEPS = ["Aadhaar", "PAN", "Completed"];
const SERVICES = [
  { name: "Money Transfer", href: "/money-transfer", icon: Send, key: "money-transfer" },
  { name: "Cash Services", href: "/aeps", icon: Fingerprint, key: "aeps" },
  { name: "Send Money", href: "/payouts", icon: Banknote, key: "payouts" },
  { name: "Spending Cards", href: "/expense-cards", icon: CreditCard, key: "expense-cards" },
  { name: "Bill Payments", href: "/bill-payments", icon: WalletCards, key: "bill-payments" },
];
const OTHER_CHECKS = ["Driving licence", "Vehicle RC", "Challan", "GST", "Bank account", "DigiLocker"];
const STEP_ICONS = [Fingerprint, CreditCard, BadgeCheck];
function AadhaarIcon() {
  const [imageFailed, setImageFailed] = useState(false);
  if (imageFailed) {
    return <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 text-white shadow-sm sm:h-12 sm:w-12"><Fingerprint size={22} aria-hidden="true" /></span>;
  }
  return <Image src="/kyc/aadhar.jpg" alt="Aadhaar" width={48} height={48} onError={() => setImageFailed(true)} className="h-10 w-10 shrink-0 rounded-2xl object-contain sm:h-12 sm:w-12" />;
}

function PanIcon() {
  return <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-teal-500 text-white shadow-sm sm:h-12 sm:w-12"><svg viewBox="0 0 48 48" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" aria-hidden="true"><rect x="6" y="10" width="36" height="28" rx="5" stroke="currentColor" strokeWidth="2.4" /><rect x="11" y="16" width="10" height="12" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M26 18h7m-7 5h10m-22 9h19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span>;
}

const VERHOEFF_D = [[0,1,2,3,4,5,6,7,8,9],[1,2,3,4,0,6,7,8,9,5],[2,3,4,0,1,7,8,9,5,6],[3,4,0,1,2,8,9,5,6,7],[4,0,1,2,3,9,5,6,7,8],[5,9,8,7,6,0,4,3,2,1],[6,5,9,8,7,1,0,4,3,2],[7,6,5,9,8,2,1,0,4,3],[8,7,6,5,9,3,2,1,0,4],[9,4,3,2,1,5,6,7,8,0]];
const VERHOEFF_P = [[0,1,2,3,4,5,6,7,8,9],[1,5,7,6,2,8,3,0,9,4],[5,8,0,3,7,9,6,1,4,2],[8,9,1,6,0,4,3,5,2,7],[9,4,5,3,1,2,6,8,7,0],[4,2,8,6,5,7,3,9,0,1],[2,7,9,3,8,0,6,4,1,5],[7,0,4,6,9,1,3,2,5,8]];

function validAadhaar(value) {
  if (!/^[2-9]\d{11}$/.test(value)) return false;
  let checksum = 0;
  value.split("").reverse().forEach((digit, index) => {
    checksum = VERHOEFF_D[checksum][VERHOEFF_P[index % 8][Number(digit)]];
  });
  return checksum === 0;
}

function idempotencyKey() {
  if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}

function money(value) {
  if (value === null || value === undefined || value === "") return "Not available";
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "Not available";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

function dateText(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

function apiCode(error) {
  const code = String(error?.data?.code || error?.code || "").trim();
  return code.toLowerCase() === "undefined" ? "" : code.toUpperCase();
}

function apiMessage(error) {
  if (error?.name === "TypeError" || /failed to fetch|networkerror|network request failed/i.test(String(error?.message || ""))) {
    return "We could not reach the service. Please check your connection and try again.";
  }
  const message = error?.data?.message || error?.data?.error?.message || error?.message;
  if (typeof message === "string" && message.trim() && message !== "undefined") return message;
  if (error?.status || error?.data?.statusCode) return "The request could not be completed.";
  return "We could not reach the service. Please check your connection and try again.";
}

function errorHint(code, error) {
  const hints = {
    KYC_CONSENT_REQUIRED: "Tick the consent box before requesting verification.",
    CONSENT_REQUIRED: "Consent is required before verification. Tick the consent box.",
    AADHAAR_INVALID: "Check that the number has 12 digits and is entered correctly.",
    INVALID_AADHAAR: "Enter a valid 12-digit Aadhaar number.",
    AADHAAR_OTP_RATE_LIMITED: "Too many attempts. Please wait before requesting another OTP.",
    OTP_INVALID: "Enter the latest OTP. " + (error?.data?.errors?.[0]?.attemptsLeft !== undefined ? `${error.data.errors[0].attemptsLeft} attempts remain.` : "Check the OTP and try again."),
    OTP_EXPIRED: "Request a new OTP and try again.",
    OTP_ATTEMPTS_EXCEEDED: "Wait until the lock ends, then request a new OTP.",
    KYC_LOCKED: "Wait until the verification lock ends before trying again.",
    KYC_STEP_LOCKED: "Complete Aadhaar verification first.",
    AGE_BELOW_18: "KYC is available only to people aged 18 or older.",
    PAN_INVALID: "Check the PAN number and enter it in the required format.",
    PAN_NAME_MISMATCH: "Enter the name exactly as it appears on your PAN.",
    PAN_INACTIVE: "Check your PAN details before retrying.",
    BANK_ACCOUNT_INVALID: "Check the bank account number and IFSC.",
    KYC_PROVIDER_UNAVAILABLE: "Verification is temporarily unavailable. Please try again later.",
    KYC_PROVIDER_BAD_RESPONSE: "Verification is temporarily unavailable. Please retry.",
    SERVICE_NOT_CONFIGURED: "Verification is temporarily unavailable. Please try again later.",
    DL_INVALID: "Enter a valid driving licence number.",
    DOB_INVALID: "Enter a valid date of birth in DD-MM-YYYY format. You must be 18 or older.",
    RC_INVALID: "Enter a valid vehicle registration number.",
    GSTIN_INVALID: "Enter a valid 15-character GSTIN.",
    IFSC_INVALID: "Enter a valid IFSC code.",
    KYC_REQUIRED: "Complete identity verification before using this service.",
    KYC_STEP_LOCKED: "Complete Aadhaar and PAN verification first.",
    KYC_RATE_LIMITED: "Too many requests. Please try again after some time.",
    KYC_CHECK_NOT_AVAILABLE: "This verification is not available yet.",
    VALIDATION_ERROR: "Review the highlighted fields and correct the information.",
  };
  return hints[code] || "Review the details and try again. Contact support if the issue continues.";
}

function ErrorNotice({ error, onDismiss, onRetry }) {
  if (!error) return null;
  const code = apiCode(error);
  const rawRequestId = error?.data?.requestId || error?.requestId;
  const requestId = String(rawRequestId || "").trim().toLowerCase() === "undefined" ? "" : rawRequestId;
  const fieldErrors = Array.isArray(error?.data?.errors) ? error.data.errors : [];
  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-950" role="alert">
      <div className="flex items-start gap-3">
        <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{apiMessage(error)}</p>
          <p className="mt-1 text-rose-800">{errorHint(code, error)}</p>
          {(code || requestId) && <p className="mt-2 break-all text-xs text-rose-700">{code ? `Code: ${code}` : ""}{code && requestId ? " · " : ""}{requestId ? `Request ID: ${requestId}` : ""}</p>}
          {fieldErrors.map((item, index) => {
            const detail = typeof item === "string" ? item : item?.message;
            return detail && String(detail).trim().toLowerCase() !== "undefined" ? <p key={`${index}-${detail}`} className="mt-1 text-xs text-rose-800">{detail}</p> : null;
          })}
        </div>
        {onRetry && <button type="button" onClick={onRetry} className="min-h-11 shrink-0 rounded-lg px-3 font-bold text-rose-800 underline underline-offset-2">Retry</button>}
        {onDismiss && <button type="button" onClick={onDismiss} className="min-h-11 min-w-11 rounded-lg font-semibold text-rose-800 hover:bg-rose-100" aria-label="Dismiss error">×</button>}
      </div>
    </div>
  );
}

function statusLabel(value) {
  const normalized = String(value || "not_started").toLowerCase();
  if (["verified", "success", "completed"].includes(normalized)) return "Verified";
  if (["in_progress", "pending"].includes(normalized)) return "In progress";
  if (["pending_review", "review"].includes(normalized)) return "Under review";
  if (["failed", "rejected"].includes(normalized)) return normalized === "rejected" ? "Rejected" : "Failed";
  if (normalized === "locked") return "Locked";
  return "Pending";
}

function stepClass(value) {
  const normalized = String(value || "").toLowerCase();
  return ["verified", "success", "completed"].includes(normalized)
    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
    : ["failed", "rejected"].includes(normalized)
      ? "border-rose-200 bg-rose-50 text-rose-800"
      : ["in_progress", "pending", "pending_review"].includes(normalized)
        ? "border-sky-200 bg-sky-50 text-sky-800"
        : "border-slate-200 bg-slate-50 text-slate-600";
}

const VERIFICATION_SERVICES = [
  { key: "driving-licence", name: "Driving licence", icon: FileText, hash: "#driving-licence" },
  { key: "vehicle-rc", name: "Vehicle RC", icon: Car, hash: "#vehicle-rc" },
  { key: "challan", name: "Challan", icon: Ticket, hash: "#challan" },
  { key: "gst", name: "GST", icon: FileText, hash: "#gst" },
  { key: "bank-account", name: "Bank account", icon: Banknote, hash: "#bank-account" },
  { key: "digilocker", name: "DigiLocker", icon: Cloud, hash: "#digilocker" },
];

const UTILITY_LOGIN_URL =
  process.env.NEXT_PUBLIC_UTILITY_LOGIN_URL ||
  "https://utility.finuniques.in/login";

function IdentityChecksPage() {
  const [profile, setProfile] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyError, setHistoryError] = useState(null);
  const [historyMonths, setHistoryMonths] = useState(3);
  const [historyPage, setHistoryPage] = useState(1);
  const [historyTotal, setHistoryTotal] = useState(0);
  const [consent, setConsent] = useState(false);
  const [aadhaar, setAadhaar] = useState("");
  const [aadhaarLast4, setAadhaarLast4] = useState("");
  const [aadhaarName, setAadhaarName] = useState("");
  const [otp, setOtp] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpSeconds, setOtpSeconds] = useState(0);
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [pan, setPan] = useState("");
  const [panName, setPanName] = useState("");
  const [panResult, setPanResult] = useState(null);
  const [panMismatch, setPanMismatch] = useState(null);
  const [bankAccount, setBankAccount] = useState("");
  const [bankIfsc, setBankIfsc] = useState("");
  const [bankResult, setBankResult] = useState(null);
  const [panHighlight, setPanHighlight] = useState(false);
  const [idleWarning, setIdleWarning] = useState(false);
  const [lockedSeconds, setLockedSeconds] = useState(0);
  const otpRefs = useRef([]);
  const aadhaarInputRef = useRef(null);
  const panNameInputRef = useRef(null);
  const requestLock = useRef(false);
  const retryActionRef = useRef(null);
  const idleResetRef = useRef(null);
  const idleLogoutRef = useRef(null);
  const idleWarningRef = useRef(null);
  const initialLoadDone = useRef(false);

  const [activeService, setActiveService] = useState(null);

  const [verifyError, setVerifyError] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const digilockerPollRef = useRef(null);

  const [dlNumber, setDlNumber] = useState("");
  const [dlDob, setDlDob] = useState("");
  const [dlLoading, setDlLoading] = useState(false);
  const [dlResult, setDlResult] = useState(null);

  const [rcNumber, setRcNumber] = useState("");
  const [rcLoading, setRcLoading] = useState(false);
  const [rcResult, setRcResult] = useState(null);

  const [challanNumber, setChallanNumber] = useState("");
  const [challanLoading, setChallanLoading] = useState(false);
  const [challanResult, setChallanResult] = useState(null);

  const [gstin, setGstin] = useState("");
  const [gstLoading, setGstLoading] = useState(false);
  const [gstResult, setGstResult] = useState(null);

  const [bankLoading, setBankLoading] = useState(false);

  const [digilockerLoading, setDigilockerLoading] = useState(false);
  const [digilockerResult, setDigilockerResult] = useState(null);
  const [digilockerClientId, setDigilockerClientId] = useState("");
  const [digilockerStatus, setDigilockerStatus] = useState("pending");
  const [digilockerDocuments, setDigilockerDocuments] = useState([]);
  const [digilockerPollSeconds, setDigilockerPollSeconds] = useState(0);

  const loadHistory = useCallback(async (months = historyMonths, page = historyPage) => {
    try {
      const response = await api.kyc.getHistory({ months, page, limit: HISTORY_LIMIT });
      setHistory(Array.isArray(response?.data) ? response.data.filter((row) => row != null) : []);
      setHistoryTotal(Number(response?.pagination?.total || 0));
      setHistoryError(null);
    } catch (err) {
      setHistoryError(err);
      setHistory([]);
      setHistoryTotal(0);
    }
  }, [historyMonths, historyPage]);

  const loadStatus = useCallback(async () => {
    const response = await api.kyc.getStatus();
    const data = response?.data || null;
    setProfile(data);
    if (data?.steps?.aadhaar === "verified") {
      setAadhaarLast4((current) => String(data?.aadhaar?.last4 || current));
    }
    return data;
  }, []);

  const refresh = useCallback(async () => {
    setError(null);
    setPageLoading(true);
    try {
      await loadStatus();
    } catch (statusError) {
      setProfile(null);
      if (initialLoadDone.current) {
        setError(statusError);
        retryActionRef.current = refresh;
      }
    }
    try {
      await loadHistory(historyMonths, historyPage);
    } catch {
      // history error handled inline via historyError state
    } finally {
      setPageLoading(false);
      initialLoadDone.current = true;
    }
  }, [historyMonths, historyPage, loadHistory, loadStatus]);

  useEffect(() => {
    loadStatus();
    loadHistory(historyMonths, historyPage);
  }, [historyMonths, historyPage, loadHistory, loadStatus]);
  useEffect(() => { if (otpRequested) otpRefs.current[0]?.focus(); }, [otpRequested]);
  useEffect(() => {
    if (profile?.steps?.aadhaar !== "verified") return undefined;
    setPanHighlight(true);
    const timer = window.setTimeout(() => setPanHighlight(false), 2400);
    return () => window.clearTimeout(timer);
  }, [profile?.steps?.aadhaar]);
  useEffect(() => {
    if (otpSeconds <= 0) return undefined;
    const timer = window.setTimeout(() => setOtpSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [otpSeconds]);
  useEffect(() => {
    const lockedUntil = profile?.lockedUntil ? new Date(profile.lockedUntil) : null;
    if (!lockedUntil || Number.isNaN(lockedUntil.getTime())) { setLockedSeconds(0); return undefined; }
    const update = () => setLockedSeconds(Math.max(0, Math.ceil((lockedUntil.getTime() - Date.now()) / 1000)));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [profile?.lockedUntil]);
  useEffect(() => {
    const logout = async () => {
      try { await fetch("/api/auth/logout", { method: "POST", credentials: "include" }); } catch { /* Session expires server-side if unavailable. */ }
      window.location.assign(UTILITY_LOGIN_URL);
    };
    const resetIdle = () => {
      window.clearTimeout(idleWarningRef.current);
      window.clearTimeout(idleLogoutRef.current);
      setIdleWarning(false);
      idleWarningRef.current = window.setTimeout(() => setIdleWarning(true), 14 * 60 * 1000);
      idleLogoutRef.current = window.setTimeout(logout, 15 * 60 * 1000);
    };
    idleResetRef.current = resetIdle;
    ["pointerdown", "keydown", "touchstart", "mousemove"].forEach((eventName) => window.addEventListener(eventName, resetIdle, { passive: true }));
    resetIdle();
    return () => {
      ["pointerdown", "keydown", "touchstart", "mousemove"].forEach((eventName) => window.removeEventListener(eventName, resetIdle));
      window.clearTimeout(idleWarningRef.current);
      window.clearTimeout(idleLogoutRef.current);
      idleResetRef.current = null;
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const service = VERIFICATION_SERVICES.find((s) => s.hash === hash);
    if (service) {
      setActiveService(service.key);
      const detailsEl = document.querySelector("details");
      if (detailsEl) detailsEl.setAttribute("open", "");
    }
  }, []);

  useEffect(() => {
    return () => {
      if (digilockerPollRef.current) {
        window.clearInterval(digilockerPollRef.current);
        digilockerPollRef.current = null;
      }
    };
  }, []);

  const completed = profile?.level === "min" || profile?.level === "full" || profile?.status === "verified";
  const aadhaarDone = profile?.steps?.aadhaar === "verified";
  const panDone = profile?.steps?.pan === "verified";
  const panLocked = !aadhaarDone || completed;
  const currentStep = completed ? 2 : aadhaarDone ? 1 : 0;
  const activeLimits = profile?.limits?.[profile?.level || "none"];
  const monthlyLimit = activeLimits?.monthlyLoadLimit;
  const transactionLimit = activeLimits?.perTransactionLimit;
  const rejectionReason = profile?.rejectionReason || profile?.reason;
  const reviewWaitText = profile?.expectedWaitText || profile?.expectedWait || profile?.expectedReviewTime;
  const services = Array.isArray(profile?.unlockedServices) ? profile.unlockedServices : [];
  const historyPages = Math.max(1, Math.ceil(historyTotal / HISTORY_LIMIT));

  async function submitConsent() {
    await api.kyc.submitConsent({ given: true, version: CONSENT_VERSION });
  }

  function startKyc() {
    document.getElementById("verification-steps")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => aadhaarInputRef.current?.focus(), 250);
  }

  async function requestOtp() {
    const digits = aadhaar.replace(/\D/g, "");
    if (!consent) { setError({ data: { code: "KYC_CONSENT_REQUIRED", message: "Consent is required before Aadhaar verification." }, status: 403 }); return; }
    if (!validAadhaar(digits)) { setError({ data: { code: "AADHAAR_INVALID", message: "Enter a valid 12-digit Aadhaar number." }, status: 400 }); return; }
    if (requestLock.current) return;
    requestLock.current = true;
    setBusy("otp"); setError(null);
    try {
      await submitConsent();
      const response = await api.kyc.sendAadhaarOtp({ aadhaar: digits, idempotencyKey: idempotencyKey() });
      const sent = response?.data || {};
      if (sent.status === "verified") {
        setAadhaarLast4(String(sent.last4 || digits.slice(-4)));
        setAadhaarName(String(sent.name || ""));
        setOtpRequested(false);
        setOtp("");
        setOtpSeconds(0);
        setAadhaar("");
        await loadStatus();
        retryActionRef.current = null;
        return;
      }
      setAadhaarLast4(digits.slice(-4));
      setAttemptsLeft(Number(sent.attemptsLeft || 3));
      setOtpRequested(true); setOtp(""); setOtpSeconds(Number(sent.resendAfterSeconds || 30));
      await loadStatus();
      retryActionRef.current = null;
    } catch (requestError) { setError(requestError); if (apiCode(requestError) !== "KYC_RATE_LIMITED") retryActionRef.current = requestOtp; }
    finally { requestLock.current = false; setBusy(""); }
  }

  async function verifyOtp() {
    const digits = otp.replace(/\D/g, "");
    if (digits.length !== 6 || requestLock.current) return;
    requestLock.current = true; setBusy("aadhaar"); setError(null);
    try {
      const response = await api.kyc.verifyAadhaarOtp({ otp: digits, idempotencyKey: idempotencyKey() });
      const result = response?.data || {};
      setAadhaarLast4(String(result.last4 || aadhaarLast4));
      setAadhaarName(String(result.name || ""));
      setOtp(""); setOtpRequested(false); setOtpSeconds(0); setAadhaar("");
      await Promise.all([loadStatus(), loadHistory(historyMonths, 1)]);
      setHistoryPage(1);
      window.dispatchEvent(new CustomEvent("finunique:kyc-status-updated"));
      retryActionRef.current = null;
    } catch (requestError) {
      const code = apiCode(requestError);
      const remaining = requestError?.data?.errors?.[0]?.attemptsLeft;
      if (remaining !== undefined) setAttemptsLeft(Number(remaining));
      if (["OTP_ATTEMPTS_EXCEEDED", "KYC_LOCKED"].includes(code)) {
        setOtp("");
        try { await loadStatus(); } catch { /* Preserve the original verification error. */ }
      }
      setError(requestError);
      if (apiCode(requestError) !== "KYC_RATE_LIMITED") retryActionRef.current = verifyOtp;
    } finally { requestLock.current = false; setBusy(""); }
  }

  function changeAadhaar() {
    setOtpRequested(false); setOtp(""); setOtpSeconds(0); setAadhaar(""); setError(null);
  }

  async function verifyPan() {
    const normalizedPan = pan.trim().toUpperCase();
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(normalizedPan)) { setError({ data: { code: "PAN_INVALID", message: "Enter a valid PAN number." }, status: 400 }); return; }
    if (panName.trim().length < 2) { setError({ data: { code: "VALIDATION_ERROR", message: "Enter the name as shown on PAN." }, status: 400 }); return; }
    if (requestLock.current) return;
    requestLock.current = true; setBusy("pan"); setError(null); setPanResult(null); setPanMismatch(null);
    try {
      const response = await api.kyc.verifyPan({ pan: normalizedPan, name: panName.trim(), idempotencyKey: idempotencyKey() });
      const result = response?.data || {};
      setPanResult(result); setPan("");
      await Promise.all([loadStatus(), loadHistory(historyMonths, 1)]);
      setHistoryPage(1);
      if (result.status === "verified") window.dispatchEvent(new CustomEvent("finunique:kyc-status-updated"));
      retryActionRef.current = null;
    } catch (requestError) {
      setError(requestError);
      if (apiCode(requestError) !== "KYC_RATE_LIMITED") retryActionRef.current = verifyPan;
      if (apiCode(requestError) === "PAN_NAME_MISMATCH") {
        const details = requestError?.data?.errors?.[0] || {};
        setPanMismatch({ aadhaarName: details.aadhaarName || aadhaarName || "Verified name unavailable", panName: details.panName || panName });
      }
    } finally { requestLock.current = false; setBusy(""); }
  }

  async function resetRejectedKyc() {
    if (requestLock.current) return;
    requestLock.current = true; setBusy("reset"); setError(null);
    try {
      await api.kyc.resetKyc();
      setConsent(false); setAadhaar(""); setAadhaarLast4(""); setAadhaarName(""); setOtp(""); setOtpRequested(false); setPan(""); setPanName(""); setPanResult(null); setPanMismatch(null); setBankAccount(""); setBankIfsc(""); setBankResult(null);
      await refresh();
      window.dispatchEvent(new CustomEvent("finunique:kyc-status-updated"));
    } catch (requestError) { setError(requestError); retryActionRef.current = resetRejectedKyc; }
    finally { requestLock.current = false; setBusy(""); }
  }

  async function verifyBank() {
    const accountNumber = bankAccount.replace(/\D/g, "");
    const ifsc = bankIfsc.trim().toUpperCase();
    if (!/^\d{9,18}$/.test(accountNumber)) { setError({ data: { code: "BANK_ACCOUNT_INVALID", message: "Enter a valid 9 to 18 digit bank account number." }, status: 400 }); return; }
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) { setError({ data: { code: "BANK_ACCOUNT_INVALID", message: "Enter a valid IFSC code." }, status: 400 }); return; }
    if (requestLock.current) return;
    requestLock.current = true; setBusy("bank"); setError(null);
    try {
      const response = await api.kyc.verifyBank({ accountNumber, ifsc, idempotencyKey: idempotencyKey() });
      setBankResult(response?.data || null); setBankAccount("");
      await Promise.all([loadStatus(), loadHistory(historyMonths, 1)]);
      setHistoryPage(1); window.dispatchEvent(new CustomEvent("finunique:kyc-status-updated"));
      retryActionRef.current = null;
    } catch (requestError) { setError(requestError); retryActionRef.current = verifyBank; }
    finally { requestLock.current = false; setBusy(""); }
  }

  function clearVerifyError() { setVerifyError(null); }

  async function handleDrivingLicence() {
    const num = dlNumber.trim().toUpperCase();
    const dob = dlDob.trim();
    if (!/^[A-Z]{2}[- ]?\d{2}[- ]?\d{4,11}$/.test(num)) { setVerifyError({ data: { code: "DL_INVALID", message: "Enter a valid driving licence number." }, status: 400 }); return; }
    if (!/^\d{2}-\d{2}-\d{4}$/.test(dob)) { setVerifyError({ data: { code: "DOB_INVALID", message: "Enter a valid date of birth in DD-MM-YYYY format. You must be 18 or older." }, status: 400 }); return; }
    const dobDate = new Date(`${dob.split("-")[2]}-${dob.split("-")[1]}-${dob.split("-")[0]}T00:00:00Z`);
    if (Number.isNaN(dobDate.getTime()) || dobDate > new Date()) { setVerifyError({ data: { code: "DOB_INVALID", message: "Enter a valid date of birth in DD-MM-YYYY format. You must be 18 or older." }, status: 400 }); return; }
    const now = new Date(); let age = now.getFullYear() - dobDate.getFullYear(); if (now.getMonth() < dobDate.getMonth() || (now.getMonth() === dobDate.getMonth() && now.getDate() < dobDate.getDate())) age -= 1; if (age < 18) { setVerifyError({ data: { code: "DOB_INVALID", message: "You must be 18 or older." }, status: 400 }); return; }
    if (requestLock.current) return;
    requestLock.current = true; setDlLoading(true); setVerifyError(null);
    try {
      const response = await verifyDrivingLicence({ dlNumber: num, dob });
      setDlResult(response?.data || null); setDlNumber(""); setDlDob("");
      await loadHistory(historyMonths, 1); setHistoryPage(1);
      window.dispatchEvent(new CustomEvent("finunique:kyc-status-updated"));
      retryActionRef.current = null;
    } catch (requestError) { setVerifyError(requestError); retryActionRef.current = handleDrivingLicence; }
    finally { setDlLoading(false); requestLock.current = false; }
  }

  async function handleVehicleRc() {
    const num = rcNumber.trim().replace(/[\s-]/g, "").toUpperCase();
    if (!/^[A-Z]{2}\d{1,2}[A-Z]{1,3}\d{1,4}$/.test(num)) { setVerifyError({ data: { code: "RC_INVALID", message: "Enter a valid vehicle registration number." }, status: 400 }); return; }
    if (requestLock.current) return;
    requestLock.current = true; setRcLoading(true); setVerifyError(null);
    try {
      const response = await verifyVehicleRc({ rcNumber: num });
      setRcResult(response?.data || null); setRcNumber("");
      await loadHistory(historyMonths, 1); setHistoryPage(1);
      window.dispatchEvent(new CustomEvent("finunique:kyc-status-updated"));
      retryActionRef.current = null;
    } catch (requestError) { setVerifyError(requestError); retryActionRef.current = handleVehicleRc; }
    finally { setRcLoading(false); requestLock.current = false; }
  }

  async function handleChallan() {
    const num = challanNumber.trim().replace(/[\s-]/g, "").toUpperCase();
    if (!/^[A-Z]{2}\d{1,2}[A-Z]{1,3}\d{1,4}$/.test(num)) { setVerifyError({ data: { code: "RC_INVALID", message: "Enter a valid vehicle registration number." }, status: 400 }); return; }
    if (requestLock.current) return;
    requestLock.current = true; setChallanLoading(true); setVerifyError(null);
    try {
      const response = await checkChallan({ vehicleNumber: num });
      setChallanResult(response?.data || null); setChallanNumber("");
      await loadHistory(historyMonths, 1); setHistoryPage(1);
      window.dispatchEvent(new CustomEvent("finunique:kyc-status-updated"));
      retryActionRef.current = null;
    } catch (requestError) { setVerifyError(requestError); retryActionRef.current = handleChallan; }
    finally { setChallanLoading(false); requestLock.current = false; }
  }

  async function handleGst() {
    const num = gstin.trim().toUpperCase();
    if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(num)) { setVerifyError({ data: { code: "GSTIN_INVALID", message: "Enter a valid 15-character GSTIN." }, status: 400 }); return; }
    if (requestLock.current) return;
    requestLock.current = true; setGstLoading(true); setVerifyError(null);
    try {
      const response = await verifyGst({ gstin: num });
      setGstResult(response?.data || null); setGstin("");
      await loadHistory(historyMonths, 1); setHistoryPage(1);
      window.dispatchEvent(new CustomEvent("finunique:kyc-status-updated"));
      retryActionRef.current = null;
    } catch (requestError) { setVerifyError(requestError); retryActionRef.current = handleGst; }
    finally { setGstLoading(false); requestLock.current = false; }
  }

  async function handleBankAccount() {
    const accountNumber = bankAccount.replace(/\D/g, "");
    const ifsc = bankIfsc.trim().toUpperCase();
    if (!/^\d{9,18}$/.test(accountNumber)) { setVerifyError({ data: { code: "BANK_ACCOUNT_INVALID", message: "Enter a valid 9 to 18 digit bank account number." }, status: 400 }); return; }
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) { setVerifyError({ data: { code: "IFSC_INVALID", message: "Enter a valid IFSC code." }, status: 400 }); return; }
    if (requestLock.current) return;
    requestLock.current = true; setBankLoading(true); setVerifyError(null);
    try {
      const response = await verifyBankAccount({ accountNumber, ifsc });
      setBankResult(response?.data || null); setBankAccount(""); setBankIfsc("");
      await loadHistory(historyMonths, 1); setHistoryPage(1);
      window.dispatchEvent(new CustomEvent("finunique:kyc-status-updated"));
      retryActionRef.current = null;
    } catch (requestError) { setVerifyError(requestError); retryActionRef.current = handleBankAccount; }
    finally { setBankLoading(false); requestLock.current = false; }
  }

  async function handleDigilockerInitiate() {
    if (requestLock.current) return;
    requestLock.current = true; setDigilockerLoading(true); setVerifyError(null);
    try {
      const response = await initiateDigilocker();
      const data = response?.data || {};
      const clientId = String(data.client_id || data.clientId || "").trim();
      const url = String(data.url || data.redirect_url || data.authorization_url || "").trim();
      if (!clientId || !/^https:\/\//i.test(url)) throw new Error("Incomplete DigiLocker response.");
      setDigilockerClientId(clientId); setDigilockerStatus("pending"); setDigilockerDocuments([]); setDigilockerPollSeconds(0);
      window.open(url, "_blank");
      startDigilockerPolling();
      retryActionRef.current = null;
    } catch (requestError) { setVerifyError(requestError); retryActionRef.current = handleDigilockerInitiate; }
    finally { setDigilockerLoading(false); requestLock.current = false; }
  }

  function startDigilockerPolling() {
    let seconds = 0;
    const maxSeconds = 120;
    digilockerPollRef.current = window.setInterval(async () => {
      seconds += 5;
      if (seconds >= maxSeconds) { stopDigilockerPolling(); setDigilockerPollSeconds(0); return; }
      setDigilockerPollSeconds(seconds);
      try {
        const response = await getDigilockerStatus({ clientId: digilockerClientId });
        const data = response?.data || {};
        const status = String(data.status || "pending").toLowerCase();
        setDigilockerStatus(status);
        if (status === "completed" || status === "verified" || status === "success") {
          stopDigilockerPolling(); setDigilockerPollSeconds(0);
          try {
            const docsResponse = await getDigilockerDocuments({ clientId: digilockerClientId });
            const docsData = docsResponse?.data || {};
            const docs = Array.isArray(docsData.documents) ? docsData.documents : [];
            setDigilockerDocuments(docs);
            setDigilockerResult({ status, documents: docs });
          } catch { setDigilockerResult({ status }); }
          await loadHistory(historyMonths, 1); setHistoryPage(1);
        } else if (status === "failed" || status === "cancelled" || status === "expired") {
          stopDigilockerPolling(); setDigilockerPollSeconds(0);
        }
      } catch {
        stopDigilockerPolling(); setDigilockerPollSeconds(0);
      }
    }, 5000);
  }

  function stopDigilockerPolling() {
    if (digilockerPollRef.current) {
      window.clearInterval(digilockerPollRef.current);
      digilockerPollRef.current = null;
    }
  }

  function handleDigilockerCancel() {
    stopDigilockerPolling();
    setDigilockerStatus("cancelled"); setDigilockerPollSeconds(0);
  }

  function openService(key) {
    setVerifyError(null);
    setActiveService(key);
    if (typeof window !== "undefined") window.location.hash = VERIFICATION_SERVICES.find((s) => s.key === key)?.hash || "";
    setDrawerOpen(true);
  }

  function closeService() {
    setActiveService(null); setDrawerOpen(false);
    stopDigilockerPolling();
    setDigilockerStatus("pending"); setDigilockerPollSeconds(0); setDigilockerDocuments([]); setDigilockerResult(null);
  }

  function verifyAnother(key) {
    if (key === "driving-licence") { setDlResult(null); setDlNumber(""); setDlDob(""); }
    else if (key === "vehicle-rc") { setRcResult(null); setRcNumber(""); }
    else if (key === "challan") { setChallanResult(null); setChallanNumber(""); }
    else if (key === "gst") { setGstResult(null); setGstin(""); }
    else if (key === "bank-account") { setBankResult(null); setBankAccount(""); setBankIfsc(""); }
    else if (key === "digilocker") { setDigilockerResult(null); setDigilockerDocuments([]); setDigilockerStatus("pending"); setDigilockerClientId(""); setDigilockerPollSeconds(0); stopDigilockerPolling(); }
  }

  function setOtpDigit(index, value) {
    const digit = value.replace(/\D/g, "").slice(-1);
    setOtp((previous) => {
      const next = previous.padEnd(6, " ").split("");
      next[index] = digit || " ";
      return next.join("").replace(/\s+$/, "");
    });
    if (digit && index < 5) otpRefs.current[index + 1]?.focus();
  }

  function pasteOtp(event) {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    event.preventDefault(); setOtp(pasted);
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
  }

  const stepValues = [profile?.steps?.aadhaar, aadhaarDone ? profile?.steps?.pan : "locked", completed ? "verified" : profile?.status === "pending_review" ? "pending_review" : "locked"];

  return (
    <main className="min-h-screen bg-[#f4f9fa] px-4 py-8 text-[#123b49] sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-col gap-4 border-l-4 border-[#008aaa] pl-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0787a4]">Secure verification</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Identity Checks</h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">Verify your identity and unlock Finunique services.</p>
          </div>
          <button type="button" onClick={refresh} disabled={pageLoading} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-sky-200 bg-white px-4 font-semibold text-[#087c98] disabled:opacity-50 sm:self-auto"><RefreshCw size={17} className={pageLoading ? "animate-spin" : ""} />Refresh status</button>
        </header>

        <>
          <section className="overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-br from-white to-[#e8f7fa] p-5 shadow-sm sm:p-7" aria-labelledby="kyc-banner-title">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-[#087c98] shadow-sm"><ShieldCheck size={26} /></span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 id="kyc-banner-title" className="text-xl font-extrabold">KYC verification</h2>
                    {completed && <span className="inline-flex min-h-8 items-center gap-1 rounded-full bg-emerald-100 px-3 text-sm font-bold text-emerald-800"><BadgeCheck size={16} />KYC Verified</span>}
                    {profile?.status === "pending_review" && <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">Under review</span>}
                  </div>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Complete Aadhaar and PAN verification to unlock Money Transfer and other secure services.</p>
                </div>
              </div>
              <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:max-w-xl">
                <LimitTile label="Monthly Load Limit" value={money(monthlyLimit)} />
                <LimitTile label="Per Transaction Limit" value={money(transactionLimit)} />
              </div>
              {completed ? <span className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-100 px-5 font-bold text-emerald-800"><Check size={18} />KYC Verified</span> : <button type="button" onClick={startKyc} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0b3d4b] px-5 font-bold text-white hover:bg-[#07576d]">Start KYC <ArrowRight size={18} /></button>}
            </div>
          </section>

          <section id="verification-steps" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-label="KYC progress">
            <div className="grid gap-5 md:grid-cols-3 md:gap-3">
              {KYC_STEPS.map((name, index) => {
                const status = stepValues[index] || (index > currentStep ? "locked" : "not_started");
                const passed = status === "verified";
                const StepIcon = STEP_ICONS[index];
                return <div key={name} className="relative flex items-center gap-3 md:flex-col md:items-start">
                  {index < KYC_STEPS.length - 1 && <span className="absolute left-5 top-11 h-[calc(100%+1rem)] w-px bg-slate-200 md:left-10 md:top-5 md:h-px md:w-[calc(100%-1rem)]" aria-hidden="true" />}
                  <span className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 ${passed ? "border-emerald-500 bg-emerald-500 text-white" : index === currentStep ? "border-[#087c98] bg-sky-50 text-[#087c98]" : "border-slate-200 bg-white text-slate-500"}`}><StepIcon size={17} aria-hidden="true" /></span>
                  <span className="relative z-10 min-w-0 bg-white pr-2 md:bg-transparent"><span className="block font-bold">{name}</span><span className={`mt-1 inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${stepClass(status)}`}>{statusLabel(status)}</span></span>
                </div>;
              })}
            </div>
          </section>

          {lockedSeconds > 0 && <section className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4" role="status"><LockKeyhole className="mt-0.5 shrink-0 text-amber-700" /><div><h2 className="font-bold text-amber-950">Verification temporarily locked</h2><p className="mt-1 text-sm text-amber-900">You can try again in {Math.floor(lockedSeconds / 60)}:{String(lockedSeconds % 60).padStart(2, "0")}.</p></div></section>}

          {completed ? <section className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4"><span className="grid h-12 w-12 shrink-0 animate-pulse place-items-center rounded-full bg-emerald-100 text-emerald-700"><Check size={26} /></span><div><h2 className="text-2xl font-extrabold">KYC Verified</h2><p className="mt-1 text-slate-600">Your identity checks are complete and eligible services are unlocked.</p></div></div>
              <Link href="/send-money" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0b3d4b] px-5 font-bold text-white">Go to Send Money <ArrowRight size={18} /></Link>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border border-emerald-100 p-4"><p className="text-xs font-semibold text-slate-500">Aadhaar</p><p className="mt-1 font-semibold">{aadhaarName || "Verified"}</p><p className="mt-1 text-sm text-slate-600">Ending ••••{aadhaarLast4 || "••••"}</p></div><div className="rounded-2xl border border-emerald-100 p-4"><p className="text-xs font-semibold text-slate-500">PAN</p><p className="mt-1 font-semibold">{panResult?.nameOnPan || "Verified"}</p><p className="mt-1 font-mono text-sm text-slate-600">{panResult?.panMasked || "••••••••••"}</p></div></div>
            <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.3fr]">
              <div className="rounded-2xl bg-[#f5fafb] p-5"><h3 className="font-bold">Updated limits</h3><div className="mt-3 space-y-3 text-sm"><LimitRow label="Monthly Load Limit" value={money(monthlyLimit)} /><LimitRow label="Per Transaction Limit" value={money(transactionLimit)} /></div></div>
              <div className="rounded-2xl bg-[#f5fafb] p-5"><h3 className="font-bold">Unlocked services</h3><div className="mt-3 grid gap-2 sm:grid-cols-2">{SERVICES.filter((service) => service.key === "bill-payments" || services.includes(service.key)).map(({ name, href, icon: ServiceIcon }) => <Link key={name} href={href} className="inline-flex min-h-11 items-center justify-between rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold hover:border-sky-300"><span className="flex items-center gap-2"><ServiceIcon size={17} aria-hidden="true" />{name}</span><ArrowRight size={16} /></Link>)}</div></div>
            </div>
          </section> : profile?.status === "pending_review" ? <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6" role="status"><div className="flex gap-3"><Clock3 className="mt-0.5 shrink-0 text-amber-700" /><div><h2 className="font-bold text-amber-950">Your KYC is under review</h2><p className="mt-1 text-sm text-amber-900">{reviewWaitText ? `Expected review time: ${reviewWaitText}` : "The service has not provided an expected review time yet."}</p></div></div></section> : profile?.status === "rejected" ? <section className="rounded-3xl border border-rose-200 bg-rose-50 p-6"><h2 className="font-bold text-rose-950">Your KYC was not approved</h2><p className="mt-1 text-sm text-rose-900">{rejectionReason || "The API did not include a review reason. Contact support before starting again."}</p><button type="button" onClick={resetRejectedKyc} disabled={busy === "reset"} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0b3d4b] px-5 font-bold text-white disabled:opacity-50">{busy === "reset" ? "Starting…" : "Start again"}</button></section> : null}

          {!completed && profile?.status !== "pending_review" && profile?.status !== "rejected" && <section className="grid min-w-0 gap-5 lg:grid-cols-2">
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3"><AadhaarIcon /><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0787a4]">Step 1</p><h2 className="mt-1 text-xl font-extrabold">Aadhaar verification</h2></div></div>
              <p className="mt-2 text-sm leading-6 text-slate-600">Verify your Aadhaar number.</p>
              {error && (!retryActionRef.current || retryActionRef.current === requestOtp || retryActionRef.current === verifyOtp) && <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4" role="alert"><p className="text-sm text-rose-700">{apiMessage(error)}</p></div>}
              {aadhaarDone ? <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4"><p className="flex items-center gap-2 font-bold text-emerald-900"><BadgeCheck size={18} />Aadhaar verified</p>{aadhaarName ? <p className="mt-2 text-sm text-emerald-900">Verified name: {aadhaarName}</p> : panResult?.nameOnPan && <p className="mt-2 text-sm text-emerald-900">Verified name: {panResult.nameOnPan}</p>}{aadhaarLast4 && <p className="mt-1 text-sm text-emerald-800">Aadhaar ending •••• {aadhaarLast4}</p>}</div> : <>
                {!otpRequested ? <div className="mt-5 space-y-4">
                  <label className="block text-sm font-semibold" htmlFor="aadhaar-number">Aadhaar number</label>
                  <input ref={aadhaarInputRef} id="aadhaar-number" type="password" inputMode="numeric" autoComplete="off" maxLength={12} value={aadhaar} onChange={(event) => setAadhaar(event.target.value.replace(/\D/g, "").slice(0, 12))} placeholder="•••• •••• ••••" disabled={busy === "otp"} className="min-h-12 w-full rounded-xl border border-slate-300 px-4 font-mono tracking-[0.18em] outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100 disabled:bg-slate-50" aria-describedby="aadhaar-secure-note" />
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm leading-5"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 h-4 w-4 accent-[#087c98]" /><span><strong>I agree to share my Aadhaar details for KYC verification.</strong><span className="mt-1 block text-slate-600">I consent to a secure, purpose-limited identity check.</span></span></label>
                  <button type="button" onClick={requestOtp} disabled={busy === "otp" || !consent || !validAadhaar(aadhaar)} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0b3d4b] px-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">{busy === "otp" ? <RefreshCw size={17} className="animate-spin" /> : null}{busy === "otp" ? "Requesting OTP…" : "Request OTP"}</button>
                </div> : <div className="mt-5 space-y-4">
                  <p className="text-sm text-slate-600">Enter the six-digit OTP sent to your registered mobile. Aadhaar ending ••••{aadhaarLast4}.</p>
                  <div className="flex justify-between gap-1.5 sm:gap-2" onPaste={pasteOtp}>
                    {Array.from({ length: 6 }, (_, index) => <input key={index} ref={(element) => { otpRefs.current[index] = element; }} aria-label={`OTP digit ${index + 1}`} type="text" inputMode="numeric" autoComplete="off" maxLength={1} value={otp[index] || ""} onChange={(event) => setOtpDigit(index, event.target.value)} onKeyDown={(event) => { if (event.key === "Backspace" && index > 0) { event.preventDefault(); setOtp((previous) => { const next = previous.padEnd(6, " ").split(""); next[index] = " "; next[index - 1] = " "; return next.join("").replace(/\s+$/, ""); }); otpRefs.current[index - 1]?.focus(); } }} disabled={busy === "aadhaar"} className="h-12 w-10 min-w-0 rounded-xl border border-slate-300 text-center text-lg font-bold outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100 sm:h-14 sm:w-12" />)}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm"><span className="text-slate-600">{otpSeconds ? `Resend available in ${otpSeconds}s` : "Didn't receive the OTP?"}</span>{otpSeconds === 0 && <button type="button" onClick={requestOtp} disabled={busy === "otp"} className="min-h-11 font-bold text-[#087c98] underline underline-offset-2">Resend OTP</button>}</div>
                  <p className="text-xs text-slate-500">Attempts left: {attemptsLeft}{lockedSeconds > 0 && <span className="ml-2 font-semibold text-rose-700">Locked for {Math.floor(lockedSeconds / 60)}:{String(lockedSeconds % 60).padStart(2, "0")}</span>}</p>
                  <button type="button" onClick={verifyOtp} disabled={busy === "aadhaar" || otp.replace(/\D/g, "").length !== 6 || lockedSeconds > 0} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0b3d4b] px-4 font-bold text-white disabled:opacity-50">{busy === "aadhaar" ? "Verifying…" : "Verify OTP"}</button>
                  <button type="button" onClick={changeAadhaar} className="min-h-11 w-full font-semibold text-[#087c98] underline underline-offset-2">Change number</button>
                </div>}
                <p id="aadhaar-secure-note" className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-500"><LockKeyhole size={15} className="mt-0.5 shrink-0" />Your Aadhaar number is handled securely and will not be shared.</p>
              </>}
            </article>

            <article className={`min-w-0 rounded-3xl border p-5 shadow-sm transition-colors sm:p-6 ${panLocked ? "border-slate-200 bg-slate-50" : `border-sky-300 bg-white ${panHighlight ? "animate-pulse" : ""}`}`}>
              <div className="flex items-center gap-3"><PanIcon /><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0787a4]">Step 2</p><h2 className="mt-1 text-xl font-extrabold">PAN verification</h2></div><span className="ml-auto rounded-full bg-white p-2 text-[#087c98]">{panLocked ? <LockKeyhole size={18} /> : <Check size={18} />}</span></div>
              <p className="mt-2 text-sm leading-6 text-slate-600">Enter PAN details as they appear on your card. Your name will be checked against your Aadhaar record.</p>
              {panMismatch && <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4" role="alert"><p className="font-bold text-amber-950">The PAN name did not match. Check the name and try again.</p><dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2"><div><dt className="text-xs text-amber-800">Aadhaar verified name</dt><dd className="mt-1 font-semibold text-amber-950">{panMismatch.aadhaarName}</dd></div><div><dt className="text-xs text-amber-800">Name entered for PAN</dt><dd className="mt-1 font-semibold text-amber-950">{panMismatch.panName}</dd></div></dl><button type="button" onClick={() => { setError(null); panNameInputRef.current?.focus(); }} className="mt-3 min-h-11 rounded-lg px-2 font-bold text-amber-900 underline underline-offset-2">Correct name and retry</button></div>}
              {panDone ? <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4"><p className="flex items-center gap-2 font-bold text-emerald-900"><BadgeCheck size={18} />PAN verified</p><p className="mt-2 text-sm text-emerald-900">{panResult?.nameOnPan || panName || "Verified name"}</p><p className="mt-1 font-mono text-sm text-emerald-800">{panResult?.panMasked || "••••••••••"}</p></div> : <div className="mt-5 space-y-4">
                <label className="block text-sm font-semibold" htmlFor="pan-number">PAN number</label>
                <input id="pan-number" type="password" autoComplete="off" maxLength={10} value={pan} onChange={(event) => setPan(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10))} placeholder="Enter PAN" disabled={panLocked || busy === "pan"} className="min-h-12 w-full rounded-xl border border-slate-300 px-4 font-mono uppercase outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100 disabled:cursor-not-allowed disabled:bg-slate-100" />
                {error && (!retryActionRef.current || retryActionRef.current === verifyPan) && <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4" role="alert"><p className="text-sm text-rose-700">{apiMessage(error)}</p></div>}
                <label className="block text-sm font-semibold" htmlFor="pan-name">Name as per PAN</label>
                <input ref={panNameInputRef} id="pan-name" type="text" autoComplete="off" maxLength={120} value={panName} onChange={(event) => setPanName(event.target.value)} placeholder="Enter name as on PAN" disabled={panLocked || busy === "pan"} className="min-h-12 w-full rounded-xl border border-slate-300 px-4 outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100 disabled:cursor-not-allowed disabled:bg-slate-100" />
                <button type="button" onClick={verifyPan} disabled={panLocked || busy === "pan" || !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan) || panName.trim().length < 2} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0b3d4b] px-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">{busy === "pan" ? <RefreshCw size={17} className="animate-spin" /> : null}{busy === "pan" ? "Verifying…" : "Verify PAN"}</button>
                {panLocked && <p className="text-sm text-slate-500">Complete Aadhaar verification to unlock this step.</p>}
              </div>}
            </article>
          </section>}

        </>
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="history-title">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><h2 id="history-title" className="text-xl font-extrabold">Verification history</h2><p className="mt-1 text-sm text-slate-600">{historyTotal} record{historyTotal === 1 ? "" : "s"} found</p></div><label className="text-sm font-semibold">History range<select value={historyMonths} onChange={(event) => { setHistoryMonths(Number(event.target.value)); setHistoryPage(1); }} className="mt-1 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 sm:w-48"><option value={1}>Last 1 month</option><option value={3}>Last 3 months</option><option value={6}>Last 6 months</option></select></label></div>
          {pageLoading ? <div className="mt-6 h-20 animate-pulse rounded-2xl bg-slate-100" /> : historyError ? <div className="py-10 text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-rose-50 text-[#b91c1c]"><CircleAlert size={25} /></span><h3 className="mt-4 font-bold">Could not load history</h3><p className="mx-auto mt-1 max-w-sm text-sm text-slate-600">Your verification records could not be loaded.</p><button type="button" onClick={() => { setHistoryError(null); loadHistory(historyMonths, historyPage); }} className="mt-3 min-h-11 rounded-lg px-3 font-bold text-[#087c98] underline underline-offset-2">Retry</button></div> : history.length === 0 ? <div className="py-10 text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-sky-50 text-[#087c98]"><FileCheck2 size={25} /></span><h3 className="mt-4 font-bold">No checks yet</h3><p className="mx-auto mt-1 max-w-sm text-sm text-slate-600">Your verification records will show up here.</p></div> : <>
            <div className="mt-5 hidden overflow-x-auto md:block"><table className="w-full min-w-[650px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm"><thead><tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500"><th className="px-3 py-3">Date and Time</th><th className="px-3 py-3">Verification Type</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Reference ID</th></tr></thead><tbody className="divide-y divide-slate-100">{history.map((row, index) => <tr key={row.referenceId || `${row.type}-${row.time}-${index}`}><td className="px-3 py-4">{dateText(row.time)}</td><td className="px-3 py-4 capitalize">{String(row.type || "Verification").replaceAll("_", " ")}</td><td className="px-3 py-4"><span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${stepClass(row.status)}`}>{statusLabel(row.status)}</span></td><td className="max-w-[220px] break-all px-3 py-4 font-mono text-xs">{row.referenceId || "—"}</td></tr>)}</tbody></table></div>
            <div className="mt-5 space-y-3 md:hidden">{history.map((row, index) => <article key={row.referenceId || `${row.type}-${row.time}-${index}`} className="rounded-2xl border border-slate-200 p-4"><div className="flex items-start justify-between gap-3"><div><p className="font-bold capitalize">{String(row.type || "Verification").replaceAll("_", " ")}</p><p className="mt-1 text-xs text-slate-500">{dateText(row.time)}</p></div><span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${stepClass(row.status)}`}>{statusLabel(row.status)}</span></div><p className="mt-3 break-all font-mono text-xs text-slate-600">Reference: {row.referenceId || "—"}</p></article>)}</div>
            <div className="mt-5 flex items-center justify-between gap-3"><span className="text-sm text-slate-600">Page {historyPage} of {historyPages}</span><div className="flex gap-2"><button type="button" onClick={() => setHistoryPage((page) => Math.max(1, page - 1))} disabled={historyPage <= 1} className="min-h-11 rounded-xl border border-slate-300 px-4 font-semibold disabled:opacity-40">Previous</button><button type="button" onClick={() => setHistoryPage((page) => Math.min(historyPages, page + 1))} disabled={historyPage >= historyPages} className="min-h-11 rounded-xl border border-slate-300 px-4 font-semibold disabled:opacity-40">Next</button></div></div>
          </>}
        </section>

        <details className="group rounded-3xl border border-slate-200 bg-white shadow-sm">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-extrabold sm:px-7"><span>More verifications</span><ChevronDown className="transition-transform group-open:rotate-180" /></summary>
          <div className="grid gap-3 border-t border-slate-100 p-5 sm:grid-cols-2 lg:grid-cols-3 sm:p-7">
            {VERIFICATION_SERVICES.map((service) => {
              const ServiceIcon = service.icon;
              const isActive = activeService === service.key;
              return (
                <button
                  key={service.key}
                  type="button"
                  onClick={() => openService(service.key)}
                  className={`flex min-h-14 items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${isActive ? "border-[#008aaa] bg-[#e8f7fa]" : "border-slate-200 hover:border-sky-300 hover:bg-sky-50"}`}
                >
                  <div className="flex items-center gap-3"><ServiceIcon size={18} aria-hidden="true" /><span>{service.name}</span></div>
                  <ArrowRight size={14} className={isActive ? "text-[#008aaa]" : "text-slate-400"} />
                </button>
              );
            })}
          </div>

          {activeService && (
            <div className="border-t border-slate-100 p-5 sm:p-7 hidden sm:block">
              <VerificationForm service={activeService} data={{ profile, dlResult, rcResult, challanResult, gstResult, bankResult, digilockerResult, dlLoading, rcLoading, challanLoading, gstLoading, bankLoading, digilockerLoading, digilockerClientId, digilockerStatus, digilockerDocuments, digilockerPollSeconds, bankAccount, bankIfsc, gstin, dlNumber, dlDob, rcNumber, challanNumber, setDlNumber, setDlDob, setRcNumber, setChallanNumber, setGstin, setBankAccount, setBankIfsc, verifyError, handleDrivingLicence, handleVehicleRc, handleChallan, handleGst, handleBankAccount, handleDigilockerInitiate, clearVerifyError, verifyAnother, handleDigilockerCancel, retryActionRef, requestLock }} />
            </div>
          )}
        </details>

        <Drawer
          open={drawerOpen && activeService !== null}
          onClose={closeService}
          title={VERIFICATION_SERVICES.find((s) => s.key === activeService)?.name || "Verification"}
        >
          {activeService && (
            <div className="sm:hidden">
              <VerificationForm service={activeService} data={{ profile, dlResult, rcResult, challanResult, gstResult, bankResult, digilockerResult, dlLoading, rcLoading, challanLoading, gstLoading, bankLoading, digilockerLoading, digilockerClientId, digilockerStatus, digilockerDocuments, digilockerPollSeconds, bankAccount, bankIfsc, gstin, dlNumber, dlDob, rcNumber, challanNumber, setDlNumber, setDlDob, setRcNumber, setChallanNumber, setGstin, setBankAccount, setBankIfsc, verifyError, handleDrivingLicence, handleVehicleRc, handleChallan, handleGst, handleBankAccount, handleDigilockerInitiate, clearVerifyError, verifyAnother, handleDigilockerCancel, retryActionRef, requestLock }} />
            </div>
          )}
        </Drawer>
      </div>
      {idleWarning && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="idle-title"><div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"><div className="flex gap-3"><Clock3 className="mt-1 text-amber-600" /><div><h2 id="idle-title" className="text-lg font-extrabold">You’ll be signed out soon</h2><p className="mt-2 text-sm leading-6 text-slate-600">Your session will end due to inactivity. Continue using the site to stay signed in.</p></div></div><div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"><button type="button" onClick={async () => { setIdleWarning(false); window.clearTimeout(idleWarningRef.current); window.clearTimeout(idleLogoutRef.current); try { await fetch("/api/auth/logout", { method: "POST", credentials: "include" }); } finally { window.location.assign(UTILITY_LOGIN_URL); } }} className="min-h-11 rounded-xl border border-slate-300 px-4 font-semibold">Sign out</button><button type="button" onClick={() => idleResetRef.current?.()} className="min-h-11 rounded-xl bg-[#0b3d4b] px-4 font-bold text-white">Stay signed in</button></div></div></div>}
    </main>
  );
}

function LimitTile({ label, value }) {
  return <div className="rounded-2xl border border-sky-100 bg-white/90 p-4"><p className="text-xs font-semibold text-slate-500">{label}</p><p className="mt-1 text-lg font-extrabold">{value}</p></div>;
}

function LimitRow({ label, value }) {
  return <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-slate-600">{label}</span><strong>{value}</strong></div>;
}

function VerificationForm({ service, data }) {
  const {
    profile,
    dlResult, rcResult, challanResult, gstResult, bankResult, digilockerResult,
    dlLoading, rcLoading, challanLoading, gstLoading, bankLoading, digilockerLoading,
    digilockerClientId, digilockerStatus, digilockerDocuments, digilockerPollSeconds,
    bankAccount, bankIfsc, gstin, dlNumber, dlDob, rcNumber, challanNumber,
    setDlNumber, setDlDob, setRcNumber, setChallanNumber, setGstin, setBankAccount, setBankIfsc,
    verifyError,
    handleDrivingLicence, handleVehicleRc, handleChallan, handleGst, handleBankAccount, handleDigilockerInitiate,
    clearVerifyError, verifyAnother, handleDigilockerCancel,
    retryActionRef, requestLock,
  } = data;
  const bankUnlocked = profile?.steps?.aadhaar === "verified" && profile?.steps?.pan === "verified";
  const result =
    service === "driving-licence" ? dlResult :
    service === "vehicle-rc" ? rcResult :
    service === "challan" ? challanResult :
    service === "gst" ? gstResult :
    service === "bank-account" ? bankResult :
    service === "digilocker" ? digilockerResult : null;

  const shortMask = (value) => {
    if (!value) return "—";
    const s = String(value);
    return s.length > 4 ? `••••${s.slice(-4)}` : `••••${s}`;
  };

  const gstMask = (value) => {
    if (!value) return "—";
    const s = String(value);
    return s.length > 5 ? `${s.slice(0, 2)}••••••••••${s.slice(-3)}` : `••••••••••`;
  };

  const handleSubmit = () => {
    if (service === "driving-licence") handleDrivingLicence();
    else if (service === "vehicle-rc") handleVehicleRc();
    else if (service === "challan") handleChallan();
    else if (service === "gst") handleGst();
    else if (service === "bank-account") handleBankAccount();
    else if (service === "digilocker") handleDigilockerInitiate();
  };

  const isBusy =
    service === "driving-licence" ? dlLoading :
    service === "vehicle-rc" ? rcLoading :
    service === "challan" ? challanLoading :
    service === "gst" ? gstLoading :
    service === "bank-account" ? bankLoading :
    service === "digilocker" ? digilockerLoading : false;

  const submitText = () => {
    if (service === "driving-licence") return dlLoading ? "Verifying…" : "Verify driving licence";
    if (service === "vehicle-rc") return rcLoading ? "Verifying…" : "Verify vehicle RC";
    if (service === "challan") return challanLoading ? "Checking…" : "Check challans";
    if (service === "gst") return gstLoading ? "Verifying…" : "Verify GSTIN";
    if (service === "bank-account") return bankLoading ? "Verifying…" : "Verify bank account";
    if (service === "digilocker") return digilockerLoading ? "Connecting…" : "Connect DigiLocker";
    return "Verify";
  };

  const successCard = () => {
    if (!result) return null;
    if (service === "digilocker") {
      const documents = Array.isArray(result.documents) ? result.documents : [];
      const status = String(result.status || "").toLowerCase();
      const done = status === "completed" || status === "verified" || status === "success";
      return (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="flex items-center gap-2 font-bold text-emerald-900">
            <BadgeCheck size={18} aria-hidden="true" /> DigiLocker connected
          </p>
          {done && (
            <>
              {documents.length > 0 ? (
                <>
                  <p className="mt-2 text-sm font-semibold text-emerald-800">Documents fetched</p>
                  <ul className="mt-1 space-y-1 text-sm text-emerald-800">
                    {documents.slice(0, 10).map((doc, index) => (
                      <li key={`${index}-${String(doc.type || doc.document_type || doc.name || "")}`} className="flex items-center gap-2 rounded bg-emerald-100 px-3 py-1">
                        <FileText size={14} className="shrink-0" aria-hidden="true" />
                        <span className="truncate text-sm">{String(doc.type || doc.document_type || doc.name || "Document").slice(0, 60)}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-2 text-sm text-emerald-800">No documents found.</p>
              )}
              <button
                type="button"
                onClick={() => verifyAnother("digilocker")}
                className="mt-3 inline-flex items-center gap-1 text-xs text-[#008aaa] underline underline-offset-2 hover:text-[#0787a4]"
              >
                <ArrowRight size={14} className="shrink-0" aria-hidden="true" /> Verify another
              </button>
            </>
          )}
        </div>
      );
    }
    const label =
      service === "driving-licence" ? "Driving licence" :
      service === "vehicle-rc" ? "Vehicle RC" :
      service === "challan" ? "Vehicle number" :
      service === "gst" ? "GSTIN" :
      service === "bank-account" ? "Account" : "Reference";
    const maskedValue =
      service === "gst" ? (result.maskedNumber || gstMask(gstin)) :
      service === "bank-account" ? (result.accountMasked || shortMask(bankAccount)) :
      (result.maskedNumber || shortMask(result.referenceId || ""));
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
        <p className="flex items-center gap-2 font-bold text-emerald-900">
          <BadgeCheck size={18} aria-hidden="true" /> Verified
        </p>
        <p className="mt-1 text-sm text-emerald-800">{label}: <span className="font-mono">{maskedValue}</span></p>
        {result.name && <p className="mt-1 text-sm text-emerald-800">Name: {result.name}</p>}
        {result.validity && <p className="mt-1 text-sm text-emerald-800">Validity: {result.validity}</p>}
        <button
          type="button"
          onClick={() => verifyAnother(service)}
          className="mt-3 inline-flex items-center gap-1 text-xs text-[#008aaa] underline underline-offset-2 hover:text-[#0787a4]"
        >
          <ArrowRight size={14} className="shrink-0" aria-hidden="true" /> Verify another
        </button>
      </div>
    );
  };

  return (
    <section className="space-y-3">
      {verifyError && apiCode(verifyError) === "KYC_CHECK_NOT_AVAILABLE" ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900">
          <p className="font-semibold">Coming soon</p>
          <p className="mt-1 text-slate-600">This verification is not available yet.</p>
        </div>
      ) : (
        <ErrorNotice
          error={verifyError}
          onDismiss={clearVerifyError}
          onRetry={retryActionRef.current ? () => { const retry = retryActionRef.current; retry(); } : undefined}
        />
      )}
      {service === "driving-licence" && (
        <>
          <label className="block text-sm font-semibold">Driving licence number</label>
          <input
            type="text"
            autoComplete="off"
            maxLength={20}
            value={dlNumber}
            onChange={(event) => setDlNumber(event.target.value.trim().toUpperCase())}
            placeholder="DL14 20110012345"
            className="min-h-12 w-full rounded-xl border border-slate-300 px-4 outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100"
          />
          <label className="block text-sm font-semibold mt-2">Date of birth</label>
          <input
            type="text"
            autoComplete="off"
            maxLength={10}
            value={dlDob}
            onChange={(event) => setDlDob(event.target.value.trim())}
            placeholder="DD-MM-YYYY"
            className="min-h-12 w-full rounded-xl border border-slate-300 px-4 outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isBusy || requestLock.current}
            className="min-h-12 w-full rounded-xl border border-transparent bg-[#0b3d4b] px-5 font-bold text-white disabled:opacity-50"
          >
            {submitText()}
          </button>
          {successCard()}
        </>
      )}
      {service === "vehicle-rc" && (
        <>
          <label className="block text-sm font-semibold">Vehicle registration number</label>
          <input
            type="text"
            autoComplete="off"
            maxLength={15}
            value={rcNumber}
            onChange={(event) => setRcNumber(event.target.value.trim().toUpperCase())}
            placeholder="DL1CA2345"
            className="min-h-12 w-full rounded-xl border border-slate-300 px-4 outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isBusy || requestLock.current}
            className="min-h-12 w-full rounded-xl border border-transparent bg-[#0b3d4b] px-5 font-bold text-white disabled:opacity-50"
          >
            {submitText()}
          </button>
          {successCard()}
        </>
      )}
      {service === "challan" && (
        <>
          <label className="block text-sm font-semibold">Vehicle registration number</label>
          <input
            type="text"
            autoComplete="off"
            maxLength={15}
            value={challanNumber}
            onChange={(event) => setChallanNumber(event.target.value.trim().toUpperCase())}
            placeholder="DL1CA2345"
            className="min-h-12 w-full rounded-xl border border-slate-300 px-4 outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isBusy || requestLock.current}
            className="min-h-12 w-full rounded-xl border border-transparent bg-[#0b3d4b] px-5 font-bold text-white disabled:opacity-50"
          >
            {submitText()}
          </button>
          {successCard()}
        </>
      )}
      {service === "gst" && (
        <>
          <label className="block text-sm font-semibold">GSTIN</label>
          <input
            type="text"
            autoComplete="off"
            maxLength={15}
            value={gstin}
            onChange={(event) => setGstin(event.target.value.trim().toUpperCase())}
            placeholder="22AAAAA0000A1Z5"
            className="min-h-12 w-full rounded-xl border border-slate-300 px-4 font-mono outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isBusy || requestLock.current}
            className="min-h-12 w-full rounded-xl border border-transparent bg-[#0b3d4b] px-5 font-bold text-white disabled:opacity-50"
          >
            {submitText()}
          </button>
          {successCard()}
        </>
      )}
      {service === "bank-account" && (
        <>
          {!bankUnlocked && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              Complete Aadhaar and PAN verification to unlock bank verification
            </div>
          )}
          <label className="block text-sm font-semibold mt-2">Bank account number</label>
          <input
            type="text"
            autoComplete="off"
            maxLength={18}
            value={bankAccount}
            onChange={(event) => setBankAccount(event.target.value.replace(/\D/g, "").slice(0, 18))}
            placeholder="1234567890"
            disabled={!bankUnlocked}
            className="min-h-12 w-full rounded-xl border border-slate-300 px-4 font-mono outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100 disabled:bg-slate-50"
          />
          <label className="block text-sm font-semibold mt-2">IFSC code</label>
          <input
            type="text"
            autoComplete="off"
            maxLength={11}
            value={bankIfsc}
            onChange={(event) => setBankIfsc(event.target.value.trim().toUpperCase())}
            placeholder="SBIN0001234"
            disabled={!bankUnlocked}
            className="min-h-12 w-full rounded-xl border border-slate-300 px-4 font-mono outline-none focus:border-[#0787a4] focus:ring-2 focus:ring-sky-100 disabled:bg-slate-50"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!bankUnlocked || isBusy || requestLock.current}
            className="min-h-12 w-full rounded-xl border border-transparent bg-[#0b3d4b] px-5 font-bold text-white disabled:opacity-50"
          >
            {submitText()}
          </button>
          {successCard()}
        </>
      )}
      {service === "digilocker" && (
        <>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isBusy || requestLock.current || digilockerClientId !== ""}
            className="min-h-12 w-full rounded-xl border border-transparent bg-[#0b3d4b] px-5 font-bold text-white disabled:opacity-50"
          >
            {submitText()}
          </button>
          {digilockerClientId !== "" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Clock3 className="shrink-0 text-[#008aaa]" aria-hidden="true" />
                <span>Checking DigiLocker status{digilockerPollSeconds > 0 && ` (${digilockerPollSeconds}s)`}</span>
              </div>
              {digilockerStatus === "pending" && (
                <button
                  type="button"
                  onClick={handleDigilockerCancel}
                  className="min-h-10 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <X className="size-4" aria-hidden="true" /> Cancel
                </button>
              )}
              {(digilockerStatus === "completed" || digilockerStatus === "verified" || digilockerStatus === "success") && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                  <p className="flex items-center gap-2 font-bold text-emerald-900">
                    <BadgeCheck size={18} aria-hidden="true" /> DigiLocker connected
                  </p>
                  {digilockerDocuments.length > 0 ? (
                    <>
                      <p className="mt-2 text-sm font-semibold text-emerald-800">Documents fetched</p>
                      <ul className="mt-1 space-y-1 text-sm text-emerald-800">
                        {digilockerDocuments.slice(0, 10).map((doc, index) => (
                          <li key={`${index}-${String(doc.type || doc.document_type || doc.name || "")}`} className="flex items-center gap-2 rounded bg-emerald-100 px-3 py-1">
                            <FileText size={14} className="shrink-0" aria-hidden="true" />
                            <span className="truncate text-sm">{String(doc.type || doc.document_type || doc.name || "Document").slice(0, 60)}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="mt-2 text-sm text-emerald-800">No documents found.</p>
                  )}
                  <button
                    type="button"
                    onClick={() => verifyAnother("digilocker")}
                    className="mt-3 inline-flex items-center gap-1 text-xs text-[#008aaa] underline underline-offset-2 hover:text-[#0787a4]"
                  >
                    <ArrowRight size={14} className="shrink-0" aria-hidden="true" /> Verify another
                  </button>
                </div>
              )}
              {(digilockerStatus === "failed" || digilockerStatus === "cancelled" || digilockerStatus === "expired") && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">
                  DigiLocker session ended. Try connecting again.
                </div>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default IdentityChecksPage;
