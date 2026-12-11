"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Download, Fingerprint, IdCard, ShieldCheck } from "lucide-react";
import PaymentStatusScreen from "./PaymentStatusScreen";
import { EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { downloadCsv } from "./paymentDownloads";
import { clearIdempotencyKey, formatMoney, formatPaymentDate, isTerminalPaymentStatus, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { Card, Field, FeaturePage, inputClass, buttonClass, secondaryButtonClass, ServiceModeNotice, StatusBadge, rowsInRange } from "./PartTwoShared";
import { useServiceMode } from "./useServiceMode";

const actionLabels = {
  balance: "Balance enquiry",
  withdraw: "Cash withdrawal",
  "mini-statement": "Mini statement",
  "aadhaar-pay": "Aadhaar Pay",
};

function isKycRequired(error) {
  const data = error?.data || {};
  const code = String(data?.code || "").toUpperCase();
  const message = String(data?.message || error?.message || "").toUpperCase();
  return code === "KYC_REQUIRED" || message.includes("KYC_REQUIRED") || message.includes("kyc required");
}

function isToday(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return false;
  const now = new Date();
  return date.getFullYear() === now.getFullYear()
    && date.getMonth() === now.getMonth()
    && date.getDate() === now.getDate();
}

export default function AepsPortalPage() {
  const { config, loading: modeLoading, error: modeError } = useServiceMode();
  const mode = config?.services?.aeps?.mode;
  const active = config?.services?.aeps?.active;
  const mock = mode === "mock" && active !== false;
  const [loading, setLoading] = useState(true);
  const [banks, setBanks] = useState([]);
  const [report, setReport] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loginAadhaar, setLoginAadhaar] = useState("");
  const [sessionReady, setSessionReady] = useState(false);
  const [sessionMasked, setSessionMasked] = useState("");
  const [captureReady, setCaptureReady] = useState(false);
  const [action, setAction] = useState("balance");
  const [actionAadhaar, setActionAadhaar] = useState("");
  const [amount, setAmount] = useState("");
  const [bank, setBank] = useState("");
  const [testStatus, setTestStatus] = useState("success");
  const [result, setResult] = useState(null);
  const [reportType, setReportType] = useState("");
  const [reportStatus, setReportStatus] = useState("");
  const [reportDuration, setReportDuration] = useState("all");
  const [reportSearch, setReportSearch] = useState("");
  const actionLock = useRef(false);
  const [kycRequired, setKycRequired] = useState(false);

  const loadData = useCallback(async () => {
    setError("");
    try {
      const [bankResponse, reportResponse] = await Promise.all([
        paymentApi("aeps/banks"),
        paymentApi("aeps/report"),
      ]);
      const availableBanks = Array.isArray(bankResponse?.data) ? bankResponse.data : [];
      const transactions = Array.isArray(reportResponse?.data) ? reportResponse.data : [];
      setBanks(availableBanks);
      setReport(transactions);
      if (!bank && availableBanks.length) setBank(availableBanks[0]);
      const todayLogin = transactions.find((item) => item.type === "login" && item.status === "success" && isToday(item.createdAt));
      if (todayLogin) {
        setSessionReady(true);
        setSessionMasked(todayLogin.aadhaarMasked || "");
      }
    } catch (requestError) {
      if (isKycRequired(requestError)) {
        setKycRequired(true);
        setError("Complete KYC to use this service");
      } else {
        setKycRequired(false);
        setError(mapPaymentError(requestError));
      }
    } finally {
      setLoading(false);
    }
  }, [bank]);

  useEffect(() => { loadData(); }, [loadData]);

  const runAction = async (label, actionFn) => {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy(label);
    setError("");
    setNotice("");
    try {
      await actionFn();
    } catch (requestError) {
      if (isKycRequired(requestError)) {
        setKycRequired(true);
        setError("Complete KYC to use this service");
      } else {
        setKycRequired(false);
        setError(mapPaymentError(requestError));
      }
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const sendOtp = () => runAction("otp", async () => {
    const normalizedMobile = mobile.replace(/\D/g, "");
    if (!/^\d{10,15}$/.test(normalizedMobile)) {
      setError("Enter a valid mobile number.");
      return;
    }
    await paymentApi("auth/send-otp", { method: "POST", body: { mobile: normalizedMobile, purpose: "VERIFY" } });
    setOtpSent(true);
    setNotice("OTP sent. Complete verification to unlock today's AEPS session.");
  });

  const verifyDailySession = () => runAction("login", async () => {
    const normalizedMobile = mobile.replace(/\D/g, "");
    if (!/^\d{6}$/.test(otp) || !/^\d{12}$/.test(loginAadhaar)) {
      setError("Enter the 6-digit OTP and a valid 12-digit Aadhaar number.");
      return;
    }
    try {
      const verification = await paymentApi("auth/verify-otp", {
        method: "POST",
        body: { mobile: normalizedMobile, otp, purpose: "VERIFY" },
      });
      if (verification?.success === false) {
        setError("The OTP could not be verified.");
        return;
      }
      const response = await paymentApi("aeps/login", { method: "POST", body: { aadhaar: loginAadhaar } });
      setSessionReady(true);
      setSessionMasked(response?.data?.aadhaarMasked || "");
      setOtp("");
      setOtpSent(false);
      setNotice("Daily AEPS session unlocked. Aadhaar is masked and has been cleared from this form.");
      await loadData();
    } finally {
      setLoginAadhaar("");
    }
  });

  const captureTestBiometric = () => {
    setCaptureReady(true);
    setNotice("Biometric simulation is ready. No biometric data was collected or stored.");
  };

  const submitAeps = () => runAction("aeps", async () => {
    if (!sessionReady || !captureReady) {
      setError("Complete daily verification and biometric capture first.");
      return;
    }
    const amountRequired = ["withdraw", "aadhaar-pay"].includes(action);
    if (!/^\d{12}$/.test(actionAadhaar) || (amountRequired && (!Number(amount) || Number(amount) <= 0))) {
      setError(amountRequired ? "Enter a valid Aadhaar number and amount." : "Enter a valid 12-digit Aadhaar number.");
      return;
    }
    const actionName = action;
    try {
      const response = await paymentApi(`aeps/simulate/${actionName}`, {
        method: "POST",
        body: {
          aadhaar: actionAadhaar,
          amount: Number(amount || 0),
          status: testStatus,
          idempotencyKey: makeIdempotencyKey(`aeps:${actionName}`),
          bank,
        },
      });
      const data = response?.data || {};
      if (isTerminalPaymentStatus(response?.status || data.status)) clearIdempotencyKey(`aeps:${actionName}`);
      setResult({
        status: response?.status || data.status || "pending",
        amount: Number(data.amount || amount || 0),
        referenceId: data.externalRef || response?.externalRef,
        createdAt: data.createdAt || new Date().toISOString(),
      });
      setNotice("AEPS simulation recorded. No funds were debited.");
      setAmount("");
      await loadData();
    } finally {
      setActionAadhaar("");
    }
  });

  const checkStatus = () => runAction("status", async () => {
    const response = await paymentApi("aeps/report");
    const updatedReport = Array.isArray(response?.data) ? response.data : [];
    setReport(updatedReport);
    const updated = updatedReport.find((item) => item.externalRef === result?.referenceId);
    if (updated) setResult((current) => ({ ...current, status: updated.status }));
  });

  const visibleReport = useMemo(() => rowsInRange(report, reportDuration)
    .filter((row) => !reportType || row.type === reportType)
    .filter((row) => !reportStatus || row.status === reportStatus)
    .filter((row) => !reportSearch || `${row.externalRef} ${row.aadhaarMasked} ${row.type}`.toLowerCase().includes(reportSearch.toLowerCase())), [report, reportDuration, reportType, reportStatus, reportSearch]);

  const reportColumns = [
    { label: "Reference", key: "externalRef" },
    { label: "Action", render: (row) => row.type.replace(/_/g, " ") },
    { label: "Aadhaar", key: "aadhaarMasked" },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { label: "Date", render: (row) => formatPaymentDate(row.createdAt) },
  ];

  return (
    <FeaturePage title="AEPS Banking" description="Complete daily OTP verification, choose a bank, and review AEPS activity. Aadhaar and biometric data are never saved in browser storage.">
      {!modeLoading && modeError ? <ErrorNotice>{modeError}</ErrorNotice> : null}
      {!modeLoading && mode ? <ServiceModeNotice
        mode={mode}
        active={active}
        unavailableMessage={mode === "live"
          ? "Live AEPS is disabled until a supported local biometric-device adapter is supplied."
          : undefined}
      /> : null}
      {kycRequired ? (
        <section className="rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4">
          <div className="flex items-center gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-2">
              <IdCard size={16} className="text-amber-700" />
              <span className="text-sm font-semibold text-amber-800 sm:text-base">
                Complete KYC to use this service
              </span>
            </div>
            <Link href="/identity-checks" className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-amber-300 bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-200 sm:px-4 sm:py-2 sm:text-sm">
              Go to Identity Checks
            </Link>
          </div>
        </section>
      ) : null}
      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}
      <ErrorNotice onRetry={loadData}>{error}</ErrorNotice>

      {loading ? <Card><LoadingSkeleton rows={5} /></Card> : (
        <div className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <Card title="Daily OTP verification" description="A fresh OTP check is required each day. Aadhaar is submitted only to complete this request.">
              {sessionReady ? (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-emerald-50 p-4">
                  <div><p className="font-bold text-emerald-900">Today&apos;s session is ready</p><p className="mt-1 text-sm text-emerald-800">Aadhaar {sessionMasked || "masked"}</p></div>
                  <StatusBadge status="verified" />
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Mobile number"><input value={mobile} onChange={(event) => setMobile(event.target.value)} className={inputClass} inputMode="tel" autoComplete="tel" maxLength={15} disabled={!mock} /></Field>
                  {otpSent ? <Field label="6-digit OTP"><input value={otp} onChange={(event) => setOtp(event.target.value)} className={inputClass} inputMode="numeric" autoComplete="one-time-code" maxLength={6} disabled={!mock} /></Field> : null}
                  {otpSent ? <Field label="Aadhaar number"><input type="password" value={loginAadhaar} onChange={(event) => setLoginAadhaar(event.target.value.replace(/\D/g, "").slice(0, 12))} className={inputClass} inputMode="numeric" autoComplete="off" maxLength={12} disabled={!mock} /></Field> : null}
                  <div className="flex items-end">
                    {otpSent
                      ? <button type="button" onClick={verifyDailySession} disabled={!mock || busy === "login"} className={buttonClass}><ShieldCheck size={16} /> Verify and continue</button>
                      : <button type="button" onClick={sendOtp} disabled={!mock || busy === "otp"} className={buttonClass}>Send daily OTP</button>}
                  </div>
                </div>
              )}
            </Card>

            <Card title="Biometric capture" description="Simulation mode provides a capture control without collecting or storing fingerprint data.">
              {mock ? (
                <div className="rounded-xl border border-dashed border-[#b8d5dd] bg-[#f7fbfc] p-5 text-center">
                  <Fingerprint size={32} className="mx-auto text-[#026381]" />
                  <p className="mt-2 text-sm text-slate-600">{captureReady ? "Capture simulation is ready for one request." : "Capture is simulated locally and no biometric data is collected."}</p>
                  <button type="button" onClick={captureTestBiometric} disabled={!sessionReady || busy === "aeps"} className={`${buttonClass} mt-4`}><Fingerprint size={16} /> Simulate capture</button>
                </div>
              ) : (
                <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                  Live biometric actions are blocked until the local device adapter is configured and verified.
                </div>
              )}
            </Card>
          </div>

          <div className="grid gap-5 lg:grid-cols-[minmax(300px,0.8fr)_minmax(0,1.2fr)]">
            <Card title="AEPS service" description="Select the bank and action. Available actions follow the configured service mode.">
              <div className="space-y-4">
                <Field label="Bank">
                  <select value={bank} onChange={(event) => setBank(event.target.value)} className={inputClass} disabled={!mock}>
                    {banks.map((name) => <option key={name} value={name}>{name}</option>)}
                  </select>
                </Field>
                <Field label="Action">
                  <select value={action} onChange={(event) => { setAction(event.target.value); setAmount(""); setResult(null); }} className={inputClass} disabled={!mock}>
                    {Object.entries(actionLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </Field>
                <Field label="Aadhaar number" hint="Digits are cleared from this form after submission.">
                  <input type="password" value={actionAadhaar} onChange={(event) => setActionAadhaar(event.target.value.replace(/\D/g, "").slice(0, 12))} className={inputClass} inputMode="numeric" autoComplete="off" maxLength={12} disabled={!mock} />
                </Field>
                {["withdraw", "aadhaar-pay"].includes(action) ? <Field label="Amount (INR)"><input type="number" min="1" max="100000" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} className={inputClass} disabled={!mock} /></Field> : null}
                {mock ? <Field label="Simulated result"><select value={testStatus} onChange={(event) => setTestStatus(event.target.value)} className={inputClass}><option value="success">Success</option><option value="pending">Pending</option><option value="failed">Failed</option></select></Field> : null}
                {mock ? <button type="button" onClick={submitAeps} disabled={!sessionReady || !captureReady || busy === "aeps"} className={buttonClass}>{busy === "aeps" ? "Submitting…" : `Simulate ${actionLabels[action]}`}</button> : <p className="text-sm text-slate-600">Live AEPS actions are blocked until a supported device adapter is configured.</p>}
              </div>
            </Card>
            <div className="space-y-5">
              {result ? <PaymentStatusScreen order={result} title={`${actionLabels[action]} receipt`} onCheckStatus={checkStatus} checking={busy === "status"} /> : null}
              <Card title="AEPS activity report" description="Review recent activity and export a CSV. Aadhaar values remain masked.">
                <div className="mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <Field label="Duration"><select value={reportDuration} onChange={(event) => setReportDuration(event.target.value)} className={inputClass}><option value="all">All time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></Field>
                  <Field label="Action"><select value={reportType} onChange={(event) => setReportType(event.target.value)} className={inputClass}><option value="">All actions</option><option value="login">Daily verification</option><option value="balance">Balance enquiry</option><option value="withdrawal">Cash withdrawal</option><option value="mini_statement">Mini statement</option><option value="aadhaar_pay">Aadhaar Pay</option></select></Field>
                  <Field label="Status"><select value={reportStatus} onChange={(event) => setReportStatus(event.target.value)} className={inputClass}><option value="">All statuses</option><option value="success">Success</option><option value="pending">Pending</option><option value="failed">Failed</option></select></Field>
                  <Field label="Search"><input value={reportSearch} onChange={(event) => setReportSearch(event.target.value)} className={inputClass} placeholder="Reference or action" /></Field>
                  <div className="flex items-end"><button type="button" onClick={() => downloadCsv(visibleReport, "aeps-report.csv", ["externalRef", "type", "aadhaarMasked", "amount", "commission", "status", "createdAt"])} disabled={!visibleReport.length} className={secondaryButtonClass}><Download size={15} /> Export CSV</button></div>
                </div>
                <HistoryTable columns={reportColumns} rows={visibleReport} emptyTitle="No AEPS activity" emptyDescription="Enquiries and transactions will appear here." />
              </Card>
            </div>
          </div>
        </div>
      )}
    </FeaturePage>
  );
}
