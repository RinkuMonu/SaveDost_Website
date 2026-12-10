"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Card,
  Field,
  FeaturePage,
  inputClass,
  buttonClass,
  StatusBadge,
  Tabs,
} from "./PartTwoShared";
import { ConfirmDialog, EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { clearIdempotencyKey, formatMoney, formatPaymentDate, isTerminalPaymentStatus, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { useServiceMode } from "./useServiceMode";

const checkTabs = [
  { value: "PAN", label: "PAN" },
  { value: "AADHAAR", label: "Aadhaar" },
  { value: "DRIVING_LICENCE", label: "Driving licence" },
  { value: "VEHICLE_RC", label: "Vehicle RC" },
  { value: "CHALLAN", label: "Vehicle challan" },
  { value: "GST", label: "GST" },
  { value: "BANK_ACCOUNT_VERIFY", label: "Bank account" },
  { value: "DIGILOCKER", label: "DigiLocker" },
];

const inputLabels = {
  PAN: "PAN number",
  AADHAAR: "Aadhaar number",
  DRIVING_LICENCE: "Driving licence number",
  VEHICLE_RC: "Vehicle registration number",
  CHALLAN: "Challan reference",
  GST: "GST number",
  BANK_ACCOUNT_VERIFY: "Bank account number",
  DIGILOCKER: "DigiLocker reference",
};

const maskDocument = (type, value) => {
  if (!value) return "—";
  const text = String(value).replace(/\s/g, "");
  return type === "AADHAAR" ? `XXXX XXXX ${text.slice(-4)}` : `••••${text.slice(-4)}`;
};

export default function IdentityChecksPage() {
  const { config, loading: modeLoading, error: modeError } = useServiceMode();
  const service = config?.services?.identity_checks;
  const [loading, setLoading] = useState(true);
  const [fees, setFees] = useState({});
  const [history, setHistory] = useState([]);
  const [selectedType, setSelectedType] = useState("PAN");
  const [idNumber, setIdNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpReference, setOtpReference] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [maskedAadhaar, setMaskedAadhaar] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const actionLock = useRef(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [typesResponse, historyResponse] = await Promise.all([
        paymentApi("identity-checks/types"),
        paymentApi("identity-checks/history"),
      ]);
      const feeMap = {};
      (Array.isArray(typesResponse?.data) ? typesResponse.data : []).forEach((item) => {
        feeMap[item.type] = Number(item.fee);
      });
      setFees(feeMap);
      setHistory(Array.isArray(historyResponse?.data) ? historyResponse.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setFees({});
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const changeType = (type) => {
    setSelectedType(type);
    setIdNumber("");
    setOtp("");
    setOtpReference("");
    setOtpVerified(false);
    setMaskedAadhaar("");
    setResult(null);
    setError("");
    setNotice("");
  };

  const sendAadhaarOtp = async () => {
    if (idNumber.replace(/\D/g, "").length !== 12) {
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
        body: { aadhaar: idNumber.replace(/\D/g, "") },
      });
      setOtpReference(response?.data?.otpReference || "");
      setMaskedAadhaar(response?.data?.aadhaarMasked || maskDocument("AADHAAR", idNumber));
      setNotice("A verification code has been requested.");
    } catch (requestError) {
      setError(mapPaymentError(requestError));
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
      setNotice("Aadhaar verification is complete.");
      setOtp("");
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const submitCheck = async () => {
    if (actionLock.current) return;
    if (selectedType === "AADHAAR" && idNumber.replace(/\D/g, "").length !== 12) {
      setError("Enter a valid 12-digit Aadhaar number");
      return;
    }
    if (selectedType === "AADHAAR" && !otpVerified) {
      setError("Complete the Aadhaar OTP step before continuing.");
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
      setResult({
        type: selectedType,
        status: response?.status || response?.data?.status || "pending",
        fee: fees[selectedType] || 0,
        reference: response?.externalRef || "—",
        masked: selectedType === "AADHAAR" ? maskedAadhaar : maskDocument(selectedType, idNumber),
        createdAt: new Date().toISOString(),
      });
      setNotice("Your identity check has been submitted.");
      setConfirmOpen(false);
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
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { label: "Reference", render: (row) => row.externalRef || "—" },
    { label: "Date", render: (row) => formatPaymentDate(row.createdAt) },
  ];

  const currentFee = fees[selectedType];
  const canSubmit = selectedType === "AADHAAR" ? otpVerified : Boolean(idNumber.trim());

  return (
    <FeaturePage title="Identity Checks" description="Review the fee, provide the required details, and follow the verification steps for each check.">
      {!modeLoading && modeError ? <ErrorNotice>{modeError}</ErrorNotice> : null}
      {error ? <ErrorNotice onRetry={loadData}>{error}</ErrorNotice> : null}
      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}

      <Card title="Select a check">
        <Tabs items={checkTabs} value={selectedType} onChange={changeType} />
        {loading ? <div className="mt-4"><LoadingSkeleton rows={3} /></div> : (
          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="space-y-4">
              {selectedType === "AADHAAR" && otpVerified ? (
                <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  OTP verified for {maskedAadhaar || "the masked Aadhaar number"}. The number is not retained in this page after verification.
                </div>
              ) : null}
              {!(selectedType === "AADHAAR" && otpVerified) ? (
                <Field label={inputLabels[selectedType]} hint={selectedType === "AADHAAR" ? "The Aadhaar number remains in page memory only while you complete the OTP step." : "Your document number is not shown in the history table."}>
                  <input
                    type="password"
                    value={idNumber}
                    onChange={(event) => {
                      setIdNumber(selectedType === "AADHAAR" ? event.target.value.replace(/\D/g, "").slice(0, 12) : event.target.value.slice(0, 80));
                      if (selectedType === "AADHAAR") {
                        setOtpReference("");
                        setOtpVerified(false);
                      }
                    }}
                    className={inputClass}
                    autoComplete="off"
                    maxLength={selectedType === "AADHAAR" ? 12 : 80}
                  />
                </Field>
              ) : null}
              {selectedType === "AADHAAR" && !otpVerified ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <button type="button" className={buttonClass} onClick={sendAadhaarOtp} disabled={modeLoading || busy === "otp"}>
                    {busy === "otp" ? "Requesting…" : otpReference ? "Send another code" : "Request OTP"}
                  </button>
                  {otpReference ? (
                    <div className="space-y-2">
                      <Field label="6-digit OTP">
                        <input value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} className={inputClass} inputMode="numeric" autoComplete="one-time-code" />
                      </Field>
                      <button type="button" className={buttonClass} onClick={verifyAadhaarOtp} disabled={busy === "verify" || otp.length !== 6}>
                        {busy === "verify" ? "Verifying…" : "Verify OTP"}
                      </button>
                    </div>
                  ) : null}
                </div>
              ) : null}
              <button type="button" className={`${buttonClass} w-full sm:w-auto`} onClick={() => setConfirmOpen(true)} disabled={!service?.active || modeLoading || !canSubmit || busy === "check"}>
                Continue to verification
              </button>
            </div>
            <aside className="h-fit rounded-xl border border-[#d9edf2] bg-[#f7fbfc] p-4">
              <p className="text-sm font-semibold text-slate-600">Verification fee</p>
              <p className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">{currentFee === undefined ? "—" : formatMoney(currentFee)}</p>
              <p className="mt-2 text-xs leading-5 text-slate-500">The final result and status are returned by the verification service.</p>
            </aside>
          </div>
        )}
      </Card>

      {result ? (
        <Card title="Verification result">
          {!result.status ? <p className="text-sm text-slate-600">The request could not be completed. Review the message above before retrying.</p> : (
            <div className="grid gap-4 rounded-xl bg-[#f3f9fa] p-4 sm:grid-cols-2">
              <div><p className="text-xs text-slate-500">Check</p><p className="mt-1 font-bold">{result.type.replace(/_/g, " ")}</p></div>
              <div><p className="text-xs text-slate-500">Status</p><div className="mt-1"><StatusBadge status={result.status} /></div></div>
              <div><p className="text-xs text-slate-500">Details</p><p className="mt-1 font-semibold">{result.masked}</p></div>
              <div><p className="text-xs text-slate-500">Reference</p><p className="mt-1 break-all font-semibold">{result.reference}</p></div>
              <div><p className="text-xs text-slate-500">Fee</p><p className="mt-1 font-semibold">{formatMoney(result.fee)}</p></div>
              <div><p className="text-xs text-slate-500">Submitted</p><p className="mt-1 font-semibold">{formatPaymentDate(result.createdAt)}</p></div>
            </div>
          )}
        </Card>
      ) : null}

      <Card title="Check history">
        <HistoryTable
          columns={columns}
          rows={history}
          loading={loading}
          emptyTitle="No checks yet"
          emptyDescription="Completed verification requests will appear here."
        />
      </Card>

      <ConfirmDialog
        open={confirmOpen}
        title="Review verification fee"
        description={`Submit this ${selectedType.replace(/_/g, " ").toLowerCase()} check for ${currentFee === undefined ? "the listed fee" : formatMoney(currentFee)}?`}
        confirmLabel="Submit check"
        busy={busy === "check"}
        onCancel={() => !busy && setConfirmOpen(false)}
        onConfirm={submitCheck}
      />
    </FeaturePage>
  );
}
