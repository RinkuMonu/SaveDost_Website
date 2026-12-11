"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  OtpInput,
  StepIndicator,
  StatusPill,
} from "../ui";
import { clearIdempotencyKey, formatMoney, formatPaymentDate, isTerminalPaymentStatus, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { useServiceMode } from "./useServiceMode";

const KYC_STEPS = ["Aadhaar", "PAN", "Done"];

function IdentityChecksPage() {
  const { loading: modeLoading, error: modeError } = useServiceMode();
  const [kycStatus, setKycStatus] = useState(null);
  const [stepsDone, setStepsDone] = useState({ aadhaar: false, pan: false });
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [fees, setFees] = useState({});
  const [history, setHistory] = useState([]);
  const [selectedType] = useState("PAN");
  const [idNumber, setIdNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpReference, setOtpReference] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [maskedAadhaar, setMaskedAadhaar] = useState("");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const actionLock = useRef(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [statusRes, typesRes, historyRes] = await Promise.all([
        paymentApi("kyc/status"),
        paymentApi("identity-checks/types"),
        paymentApi("identity-checks/history"),
      ]);
      const status = statusRes?.data || {};
      setKycStatus(status);
      setStepsDone({
        aadhaar: Boolean(status?.steps?.aadhaar),
        pan: Boolean(status?.steps?.pan),
      });
      const feeMap = {};
      (Array.isArray(typesRes?.data) ? typesRes.data : []).forEach((item) => {
        feeMap[item.type] = Number(item.fee);
      });
      setFees(feeMap);
      setHistory(Array.isArray(historyRes?.data) ? historyRes.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const isVerified = kycStatus?.isKycVerified || kycStatus?.kycStatus === "verified";
  const allDone = stepsDone.aadhaar && stepsDone.pan;

  if (allDone && activeStep < 2) setActiveStep(2);

  const maskDocument = (type, value) => {
    if (!value) return "—";
    const text = String(value).replace(/\s/g, "");
    return type === "AADHAAR" ? `XXXX XXXX ${text.slice(-4)}` : `••••${text.slice(-4)}`;
  };

  const sendAadhaarOtp = async () => {
    const digits = idNumber.replace(/\D/g, "");
    if (digits.length !== 12) {
      setError("Enter a valid 12-digit Aadhaar number");
      return;
    }
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy("otp");
    setError("");
    setNotice("");
    try {
      const response = await paymentApi("identity-checks/aadhaar/otp", {
        method: "POST",
        body: { aadhaar: digits },
      });
      setOtpReference(response?.data?.otpReference || "");
      setMaskedAadhaar(response?.data?.aadhaarMasked || maskDocument("AADHAAR", idNumber));
      setNotice("A verification code has been requested.");
      setActiveStep(1);
    } catch (requestError) {
      setError(requestError?.kycRequired ? "Verification is temporarily unavailable. Please try again." : mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const verifyAadhaarOtp = async () => {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy("verify");
    setError("");
    setNotice("");
    try {
      await paymentApi("identity-checks/aadhaar/otp/verify", {
        method: "POST",
        body: { otpReference, otp: otp.trim() },
      });
      setOtpVerified(true);
      setStepsDone((prev) => ({ ...prev, aadhaar: true }));
      setActiveStep((prev) => Math.max(prev, 1));
      setNotice("Aadhaar verification is complete.");
      setOtp("");
    } catch (requestError) {
      setError(requestError?.kycRequired ? "Verification is temporarily unavailable. Please try again." : mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const submitCheck = async () => {
    if (actionLock.current) return;
    const digits = idNumber.replace(/\D/g, "");
    if (selectedType === "AADHAAR" && digits.length !== 12) {
      setError("Enter a valid 12-digit Aadhaar number");
      return;
    }
    if (selectedType === "AADHAAR" && !otpVerified) {
      setError("Complete the Aadhaar OTP step before continuing.");
      return;
    }
    if (selectedType === "PAN" && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(idNumber.trim())) {
      setError("Enter a valid PAN number");
      return;
    }
    if (!idNumber.trim() && selectedType !== "AADHAAR") {
      setError("Enter the document details to continue.");
      return;
    }
    actionLock.current = true;
    setBusy("check");
    setError("");
    setNotice("");
    try {
      const response = await paymentApi("identity-checks", {
        method: "POST",
        body: {
          type: selectedType,
          idNumber: idNumber.trim(),
          idempotencyKey: makeIdempotencyKey(`identity-check:${selectedType}`),
        },
      });
      const checkStatus = response?.status || response?.data?.status;
      if (isTerminalPaymentStatus(checkStatus)) clearIdempotencyKey(`identity-check:${selectedType}`);
      if (selectedType === "PAN") setStepsDone((prev) => ({ ...prev, pan: true }));
      setResult({
        type: selectedType,
        status: response?.status || response?.data?.status || "pending",
        fee: fees[selectedType] || 0,
        reference: response?.externalRef || "—",
        masked: selectedType === "AADHAAR" ? maskedAadhaar : maskDocument(selectedType, idNumber),
        createdAt: new Date().toISOString(),
      });
      setNotice("Your identity check has been submitted.");
      setIdNumber("");
      await loadData();
    } catch (requestError) {
      setResult({
        type: selectedType,
        status: requestError.status === 402 ? "failed" : "",
        fee: fees[selectedType] || 0,
        reference: "—",
        masked: selectedType === "AADHAAR" ? maskedAadhaar : maskDocument(selectedType, idNumber),
        createdAt: new Date().toISOString(),
      });
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const columns = [
    { label: "Check", render: (row) => row.type?.replace(/_/g, " ") || "Identity check" },
    { label: "ID details", render: (row) => row.type === "AADHAAR" ? row.aadhaarMasked || "Masked" : row.idNumber ? maskDocument(row.type, row.idNumber) : "Submitted" },
    { label: "Fee", render: (row) => formatMoney(row.fee) },
    { label: "Status", render: (row) => <StatusPill status={row.status} /> },
    { label: "Reference", render: (row) => row.externalRef || "—" },
    { label: "Date", render: (row) => formatPaymentDate(row.createdAt) },
  ];

  const unlocked = isVerified ? ["Money Transfer", "AEPS", "Payouts", "Expense Cards"] : [];
  const monthlyLimit = kycStatus?.limits?.monthlyLoadLimit || 0;
  const perTxnLimit = kycStatus?.limits?.perTransactionLimit || 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-[#0C3D4C] tracking-tight">Identity Checks</h1>
          <p className="text-sm text-[#6B7280] mt-1">Verify your identity and unlock services.</p>
        </div>
        {isVerified && (
          <Button variant="success" size="sm" onClick={() => loadData()}>
            Refresh status
          </Button>
        )}
      </div>

      {!modeLoading && modeError ? (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#EF4444]">{modeError}</div>
      ) : null}
      {error ? <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#EF4444]">{error}</div> : null}
      {notice ? <div className="rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] p-3 text-sm text-[#10B981]">{notice}</div> : null}

      {/* KYC progress banner */}
      <Card padded>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#0C3D4C]">KYC verification</h2>
            <p className="text-sm text-[#6B7280] mt-1">
              {isVerified ? "Your identity is verified. All services are unlocked." : "Complete Aadhaar and PAN verification to unlock Money Transfer, AEPS, Payouts, and Expense Cards."}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Badge status={isVerified ? "verified" : "pending"} />
            <Badge status={isVerified ? "Level " + (kycStatus?.kycLevel || 0) : "Level 0"} />
          </div>
        </div>
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex-1 space-y-1">
            <div className="flex justify-between text-xs text-[#6B7280]">
              <span>Monthly load limit</span>
              <span className="font-medium text-[#0C3D4C]">{formatMoney(monthlyLimit)}</span>
            </div>
            <div className="flex justify-between text-xs text-[#6B7280]">
              <span>Per-transaction limit</span>
              <span className="font-medium text-[#0C3D4C]">{formatMoney(perTxnLimit)}</span>
            </div>
          </div>
          {!isVerified && (
            <Button onClick={() => setActiveStep(0)} disabled={modeLoading || busy === "check"}>
              Start KYC
            </Button>
          )}
        </div>
      </Card>

      {/* Step indicator */}
      {loading ? (
        <div className="h-40 flex items-center justify-center"><div className="h-4 w-24 rounded-full bg-[#E2E8F0] animate-pulse" /></div>
      ) : (
        <StepIndicator steps={KYC_STEPS} activeStep={activeStep} />
      )}

      {/* Aadhaar step */}
      {activeStep === 0 && (
        <Card title="Step 1 of 2 — Aadhaar verification">
          <p className="text-sm text-[#6B7280] mb-4">
            Enter your 12-digit Aadhaar number. An OTP will be sent to your registered mobile. The full number is never stored.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[#6B7280] uppercase tracking-wider">Aadhaar number</span>
            </div>
            <input
              type="password"
              value={idNumber}
              onChange={(e) => {
                setIdNumber(e.target.value.replace(/\D/g, "").slice(0, 12));
                setOtpReference("");
                setOtpVerified(false);
              }}
              placeholder="Enter 12 digits"
              autoComplete="off"
              maxLength={12}
              className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-lg text-[#111827] font-mono focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] disabled:bg-[#F9FAFB]"
              disabled={modeLoading || busy === "otp"}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <Button
                onClick={sendAadhaarOtp}
                disabled={modeLoading || busy === "otp" || idNumber.replace(/\D/g, "").length !== 12}
                fullWidth
              >
                {busy === "otp" ? "Requesting…" : otpReference ? "Send another code" : "Request OTP"}
              </Button>
              {otpReference && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[#6B7280] uppercase tracking-wider">6-digit OTP</span>
                  </div>
                  <OtpInput
                    value={otp}
                    onChange={setOtp}
                    length={6}
                    disabled={busy === "verify"}
                  />
                  <Button
                    onClick={verifyAadhaarOtp}
                    disabled={busy === "verify" || otp.length !== 6}
                    fullWidth
                  >
                    {busy === "verify" ? "Verifying…" : "Verify OTP"}
                  </Button>
                </div>
              )}
            </div>
          </div>
          {otpVerified && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              OTP verified for {maskedAadhaar}. Your full Aadhaar number is not stored.
            </div>
          )}
        </Card>
      )}

      {/* PAN step */}
      {activeStep === 1 && (
        <Card title="Step 2 of 2 — PAN verification">
          <p className="text-sm text-[#6B7280] mb-4">
            Enter your PAN number. The name on your PAN will be matched with your Aadhaar details.
          </p>
          <div className="space-y-4">
            <input
              type="text"
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10))}
              placeholder="ABCDE1234F"
              autoComplete="off"
              maxLength={10}
              className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-lg text-[#111827] font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] disabled:bg-[#F9FAFB]"
              disabled={modeLoading || busy === "check"}
            />
            <Button
              onClick={submitCheck}
              disabled={modeLoading || busy === "check" || !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(idNumber.trim())}
              fullWidth
            >
              {busy === "check" ? "Verifying…" : "Verify PAN"}
            </Button>
          </div>
          {stepsDone.pan && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              PAN verification is complete.
            </div>
          )}
        </Card>
      )}

      {/* Success */}
      {activeStep === 2 && (
        <Card title="KYC verified">
          <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5 mb-4">
            <div className="p-2 rounded-full bg-emerald-100 text-emerald-700">✓</div>
            <div>
              <h2 className="text-lg font-bold text-[#0C3D4C]">Your identity is verified</h2>
              <p className="text-sm text-emerald-800">Aadhaar and PAN verification are complete.</p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#CBD5E1] p-4">
              <p className="text-xs text-[#6B7280] uppercase tracking-wider">Unlocked services</p>
              <ul className="mt-2 space-y-2 text-sm text-[#374151]">
                {unlocked.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px]">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#CBD5E1] p-4">
              <p className="text-xs text-[#6B7280] uppercase tracking-wider">Wallet limits</p>
              <div className="mt-2 space-y-2 text-sm text-[#374151]">
                <div className="flex justify-between">
                  <span>Monthly load</span>
                  <span className="font-medium">{formatMoney(monthlyLimit)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Per transaction</span>
                  <span className="font-medium">{formatMoney(perTxnLimit)}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Result card */}
      {result && !allDone && (
        <Card title="Verification result">
          <div className="grid gap-4 rounded-xl bg-[#f3f9fa] p-4 sm:grid-cols-2">
            <div><p className="text-xs text-slate-500">Check</p><p className="mt-1 font-bold">{result.type.replace(/_/g, " ")}</p></div>
            <div><p className="text-xs text-slate-500">Status</p><div className="mt-1"><StatusPill status={result.status} /></div></div>
            <div><p className="text-xs text-slate-500">Details</p><p className="mt-1 font-semibold">{result.masked}</p></div>
            <div><p className="text-xs text-slate-500">Reference</p><p className="mt-1 break-all font-semibold">{result.reference}</p></div>
            <div><p className="text-xs text-slate-500">Fee</p><p className="mt-1 font-semibold">{formatMoney(result.fee)}</p></div>
            <div><p className="text-xs text-slate-500">Submitted</p><p className="mt-1 font-semibold">{formatPaymentDate(result.createdAt)}</p></div>
          </div>
        </Card>
      )}

      {/* History */}
      <Card title="Verification history">
        {!loading && history.length === 0 ? (
          <EmptyState title="No checks yet" description="Completed verification requests will appear here." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0]">
                  {columns.map((c) => (
                    <th key={c.label} className="pb-3 font-semibold text-[#6B7280]">{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {history.map((row) => (
                  <tr key={row.externalRef || row._id} className="hover:bg-[#F8FAFC]">
                    {columns.map((c) => (
                      <td key={c.label + row.externalRef} className="py-4 text-[#374151]">{c.render(row)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

export default IdentityChecksPage;

