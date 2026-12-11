"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, IdCard, Plus, Trash2, UserRoundCheck } from "lucide-react";
import PaymentStatusScreen from "./PaymentStatusScreen";
import { ConfirmDialog, EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { downloadCsv } from "./paymentDownloads";
import { clearIdempotencyKey, formatMoney, formatPaymentDate, isTerminalPaymentStatus, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { Card, Field, FeaturePage, inputClass, buttonClass, secondaryButtonClass, ServiceModeNotice, StatusBadge, Tabs, maskValue, rowsInRange } from "./PartTwoShared";
import { useServiceMode } from "./useServiceMode";

const pageTabs = [
  { value: "domestic", label: "Domestic transfer" },
  { value: "nepal", label: "Nepal transfer" },
  { value: "history", label: "History" },
];

function isKycRequired(error) {
  const data = error?.data || {};
  const code = String(data?.code || "").toUpperCase();
  const message = String(data?.message || error?.message || "").toUpperCase();
  return code === "KYC_REQUIRED" || message.includes("KYC_REQUIRED") || message.includes("kyc required");
}

const initialRemitter = { name: "", mobile: "", otp: "", sent: false };
const initialBeneficiary = { name: "", account: "", ifsc: "", mobile: "", bankName: "" };

export default function MoneyTransferPage() {
  const { config, loading: modeLoading, error: modeError } = useServiceMode();
  const domesticMode = config?.services?.money_transfer?.mode;
  const domesticActive = config?.services?.money_transfer?.active;
  const nepalMode = config?.services?.nepal_transfer?.mode;
  const nepalActive = config?.services?.nepal_transfer?.active;
  const domesticMock = domesticMode === "mock" && domesticActive !== false;
  const nepalMock = nepalMode === "mock" && nepalActive !== false;
  const [tab, setTab] = useState("domestic");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [beneficiaries, setBeneficiaries] = useState({ IN: [], NP: [] });
  const [history, setHistory] = useState([]);
  const [rate, setRate] = useState({ rate: 1.6, fee: 10 });
  const [remitterForms, setRemitterForms] = useState({ IN: { ...initialRemitter }, NP: { ...initialRemitter } });
  const [remitters, setRemitters] = useState({});
  const [beneficiaryForm, setBeneficiaryForm] = useState(initialBeneficiary);
  const [transferForm, setTransferForm] = useState({ beneficiaryId: "", amount: "", method: "IMPS", purpose: "", testStatus: "success" });
  const [transferResult, setTransferResult] = useState(null);
  const [verifyResult, setVerifyResult] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [historyStatus, setHistoryStatus] = useState("");
  const [historyCountry, setHistoryCountry] = useState("");
  const [historyDuration, setHistoryDuration] = useState("all");
  const [historySearch, setHistorySearch] = useState("");
  const [confirmTransfer, setConfirmTransfer] = useState(false);
  const [kycRequired, setKycRequired] = useState(false);
  const actionLock = useRef(false);

  const country = tab === "nepal" ? "NP" : "IN";
  const mock = country === "NP" ? nepalMock : domesticMock;
  const currentBeneficiaries = beneficiaries[country] || [];

  const loadData = useCallback(async () => {
    setError("");
    try {
      const [inResponse, npResponse, historyResponse, rateResponse] = await Promise.all([
        paymentApi("money-transfer/beneficiaries?country=IN"),
        paymentApi("money-transfer/beneficiaries?country=NP"),
        paymentApi("money-transfer/history"),
        paymentApi("money-transfer/nepal/rate"),
      ]);
      setBeneficiaries({
        IN: Array.isArray(inResponse?.data) ? inResponse.data : [],
        NP: Array.isArray(npResponse?.data) ? npResponse.data : [],
      });
      setHistory(Array.isArray(historyResponse?.data) ? historyResponse.data : []);
      if (rateResponse?.data) setRate(rateResponse.data);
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
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const runAction = async (label, action) => {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy(label);
    setError("");
    setNotice("");
    try {
      await action();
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

  const setRemitterField = (field, value) => {
    setRemitterForms((current) => ({ ...current, [country]: { ...current[country], [field]: value } }));
  };

  const sendOtp = () => runAction("otp", async () => {
    const remitter = remitterForms[country];
    if (!/^\d{10,15}$/.test(remitter.mobile.replace(/\D/g, ""))) {
      setError("Enter a valid mobile number.");
      return;
    }
    await paymentApi("auth/send-otp", {
      method: "POST",
      body: { mobile: remitter.mobile.replace(/\D/g, ""), purpose: "VERIFY" },
    });
    setRemitterForms((current) => ({ ...current, [country]: { ...current[country], sent: true } }));
    setNotice("OTP sent. Enter the code to verify the remitter.");
  });

  const verifyRemitter = () => runAction("remitter", async () => {
    const form = remitterForms[country];
    const mobile = form.mobile.replace(/\D/g, "");
    if (!form.name.trim() || !form.otp.trim()) {
      setError("Enter the remitter name and OTP.");
      return;
    }
    const verify = await paymentApi("auth/verify-otp", {
      method: "POST",
      body: { mobile, otp: form.otp.trim(), purpose: "VERIFY" },
    });
    if (verify?.success === false) {
      setError("The OTP could not be verified.");
      return;
    }
    const response = await paymentApi("money-transfer/remitter", {
      method: "POST",
      body: { name: form.name.trim(), mobile, country },
    });
    setRemitters((current) => ({ ...current, [country]: response?.data || { name: form.name.trim(), mobile, country } }));
    setRemitterForms((current) => ({ ...current, [country]: { ...initialRemitter } }));
    setNotice("Remitter verified for this session.");
  });

  const addBeneficiary = (event) => {
    event.preventDefault();
    runAction("beneficiary", async () => {
      const payload = {
        ...beneficiaryForm,
        name: beneficiaryForm.name.trim(),
        country,
        account: beneficiaryForm.account.trim(),
        ifsc: beneficiaryForm.ifsc.trim().toUpperCase(),
        mobile: beneficiaryForm.mobile.trim(),
        bankName: beneficiaryForm.bankName.trim(),
      };
      await paymentApi("money-transfer/beneficiaries", { method: "POST", body: payload });
      setBeneficiaryForm(initialBeneficiary);
      setNotice("Beneficiary added.");
      await loadData();
    });
  };

  const verifyBeneficiary = (item) => runAction(`verify-${item._id}`, async () => {
    await paymentApi(`money-transfer/beneficiaries/${encodeURIComponent(item._id)}/verify`, { method: "POST" });
    setVerifyResult((current) => ({ ...current, [item._id]: "Verification simulated." }));
    await loadData();
  });

  const deleteBeneficiary = () => runAction("delete-beneficiary", async () => {
    await paymentApi(`money-transfer/beneficiaries/${encodeURIComponent(deleteTarget._id)}`, { method: "DELETE" });
    setDeleteTarget(null);
    setNotice("Beneficiary removed.");
    await loadData();
  });

  const beginTransfer = (event) => {
    event.preventDefault();
    if (!remitters[country]) {
      setError("Verify the remitter with an OTP before continuing.");
      return;
    }
    const beneficiary = currentBeneficiaries.find((item) => item._id === transferForm.beneficiaryId);
    if (!beneficiary || !beneficiary.verified) {
      setError("Choose a verified beneficiary before continuing.");
      return;
    }
    setConfirmTransfer(true);
  };

  const submitTransfer = () => runAction("transfer", async () => {
    const amount = Number(transferForm.amount);
    const response = await paymentApi("money-transfer/simulate", {
      method: "POST",
      body: {
        beneficiaryId: transferForm.beneficiaryId,
        amount,
        method: country === "NP" ? "UPI" : transferForm.method,
        purpose: transferForm.purpose.trim(),
        country,
        status: transferForm.testStatus,
        remitter: remitters[country],
        idempotencyKey: makeIdempotencyKey(`money-transfer:${country}`),
      },
    });
    const data = response?.data || {};
    if (isTerminalPaymentStatus(response?.status || data.status)) clearIdempotencyKey(`money-transfer:${country}`);
    setTransferResult({
      status: response?.status || data.status || "pending",
      amount,
      referenceId: data.externalRef || response?.externalRef,
      createdAt: data.createdAt || new Date().toISOString(),
      country,
    });
    setConfirmTransfer(false);
    setNotice("Transfer simulation recorded. No funds were sent or deducted.");
    await loadData();
  });

  const checkTransfer = () => runAction("transfer-status", async () => {
    if (!transferResult?.referenceId) return;
    const response = await paymentApi(`money-transfer/status/${encodeURIComponent(transferResult.referenceId)}`);
    const data = response?.data;
    if (data) {
      setTransferResult((current) => ({ ...current, status: data.status }));
      if (isTerminalPaymentStatus(data.status)) clearIdempotencyKey(`money-transfer:${transferResult.country}`);
    }
    await loadData();
  });

  const transferCharge = country === "NP" ? Number(rate.fee || 10) : transferForm.method === "IMPS" ? 5 : transferForm.method === "NEFT" ? 8 : 0;
  const transferAmount = Number(transferForm.amount || 0);
  const visibleHistory = useMemo(() => rowsInRange(history, historyDuration)
    .filter((row) => !historyStatus || row.status === historyStatus)
    .filter((row) => !historyCountry || row.country === historyCountry)
    .filter((row) => !historySearch || `${row.externalRef} ${row.beneficiary?.name || ""}`.toLowerCase().includes(historySearch.toLowerCase())), [history, historyDuration, historyStatus, historyCountry, historySearch]);

  const historyColumns = [
    { label: "Reference", key: "externalRef" },
    { label: "Beneficiary", render: (row) => row.beneficiary?.name || "—" },
    { label: "Route", render: (row) => row.country === "NP" ? "Nepal" : "Domestic" },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
    { label: "Fee", render: (row) => formatMoney(row.charge) },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { label: "Date", render: (row) => formatPaymentDate(row.createdAt) },
  ];

  const confirmText = country === "NP"
    ? `Simulate ${formatMoney(transferAmount)} with a ${formatMoney(transferCharge)} fee. Estimated recipient amount: ${(transferAmount * Number(rate.rate || 1.6)).toFixed(2)} NPR at the displayed indicative rate. No funds will move.`
    : `Simulate ${formatMoney(transferAmount)} by ${transferForm.method} with a ${formatMoney(transferCharge)} fee. No funds will move.`;

  return (
    <FeaturePage title="Money Transfer" description="Manage remitters and beneficiaries, preview domestic or Nepal transfers, and review transfer history.">
      {!modeLoading && modeError ? <ErrorNotice>{modeError}</ErrorNotice> : null}
      {!modeLoading && tab === "domestic" && domesticMode ? <ServiceModeNotice mode={domesticMode} active={domesticActive} unavailableMessage={domesticMode === "live" ? "Live domestic transfers are unavailable until a working provider adapter is configured." : undefined} /> : null}
      {!modeLoading && tab === "nepal" && nepalMode ? <ServiceModeNotice mode={nepalMode} active={nepalActive} /> : null}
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
      <Card><Tabs items={pageTabs} value={tab} onChange={(value) => { setTab(value); setError(""); setNotice(""); setTransferResult(null); }} /></Card>

      {loading ? <Card><LoadingSkeleton rows={5} /></Card> : tab === "history" ? (
        <Card title="Transfer history" description="Filter by date, status, route or reference and export a CSV.">
          <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <Field label="Duration"><select value={historyDuration} onChange={(event) => setHistoryDuration(event.target.value)} className={inputClass}><option value="all">All time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></Field>
            <Field label="Status"><select value={historyStatus} onChange={(event) => setHistoryStatus(event.target.value)} className={inputClass}><option value="">All statuses</option><option value="success">Success</option><option value="pending">Pending</option><option value="failed">Failed</option><option value="refunded">Refunded</option></select></Field>
            <Field label="Route"><select value={historyCountry} onChange={(event) => setHistoryCountry(event.target.value)} className={inputClass}><option value="">All routes</option><option value="IN">Domestic</option><option value="NP">Nepal</option></select></Field>
            <Field label="Search"><input value={historySearch} onChange={(event) => setHistorySearch(event.target.value)} className={inputClass} placeholder="Reference or recipient" /></Field>
            <div className="flex items-end"><button type="button" onClick={() => downloadCsv(visibleHistory, "money-transfer-history.csv", [
              "externalRef",
              "country",
              { key: "beneficiary", label: "beneficiary", value: (row) => row.beneficiary?.name || "" },
              "amount",
              "charge",
              "status",
              "createdAt",
            ])} disabled={!visibleHistory.length} className={secondaryButtonClass}>Download CSV</button></div>
          </div>
          <HistoryTable columns={historyColumns} rows={visibleHistory} emptyTitle="No matching transfers" emptyDescription="Your completed and pending transfer records will appear here." />
        </Card>
      ) : (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
          <div className="space-y-5">
            <Card title={`${country === "NP" ? "Nepal" : "Domestic"} remitter verification`} description="Verify the remitter by OTP. Verification lasts for this browser session.">
              {remitters[country] ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-50 p-4">
                  <div><p className="font-bold text-emerald-900">{remitters[country].name}</p><p className="mt-1 text-sm text-emerald-800">{maskValue(remitters[country].mobile, 3)} · OTP verified</p></div>
                  <StatusBadge status="verified" />
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Remitter name"><input value={remitterForms[country].name} onChange={(event) => setRemitterField("name", event.target.value)} className={inputClass} autoComplete="name" maxLength={100} /></Field>
                  <Field label="Mobile number"><input value={remitterForms[country].mobile} onChange={(event) => setRemitterField("mobile", event.target.value)} className={inputClass} inputMode="tel" autoComplete="tel" maxLength={15} /></Field>
                  {remitterForms[country].sent ? <Field label="One-time password"><input value={remitterForms[country].otp} onChange={(event) => setRemitterField("otp", event.target.value)} className={inputClass} inputMode="numeric" autoComplete="one-time-code" maxLength={6} /></Field> : null}
                  <div className="flex items-end">
                    {remitterForms[country].sent
                      ? <button type="button" onClick={verifyRemitter} disabled={busy === "remitter"} className={buttonClass}><Check size={16} /> Verify OTP</button>
                      : <button type="button" onClick={sendOtp} disabled={busy === "otp"} className={buttonClass}>Send OTP</button>}
                  </div>
                </div>
              )}
            </Card>

            <Card title="Beneficiaries" description="Add, verify or remove transfer recipients.">
              {currentBeneficiaries.length ? (
                <div className="mb-4 space-y-3">
                  {currentBeneficiaries.map((item) => (
                    <div key={item._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d9edf2] p-3">
                      <div className="min-w-[180px] flex-1">
                        <p className="font-bold text-[#0C3D4C]">{item.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.bankName || (country === "NP" ? "Nepal beneficiary" : item.ifsc || "Bank")} · {maskValue(item.account || item.mobile)}</p>
                        {verifyResult[item._id] ? <p className="mt-1 text-xs font-semibold text-[#026381]">{verifyResult[item._id]}</p> : null}
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={item.verified ? "verified" : "pending"} />
                        {!item.verified && mock ? <button type="button" onClick={() => verifyBeneficiary(item)} disabled={busy === `verify-${item._id}`} className={secondaryButtonClass}><UserRoundCheck size={14} /> Simulate verification</button> : null}
                        {!item.verified && !mock ? <span className="text-xs text-slate-500">Verification unavailable</span> : null}
                        <button type="button" onClick={() => setDeleteTarget(item)} className={secondaryButtonClass} aria-label={`Remove ${item.name}`}><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : <EmptyState title="No beneficiaries" description="Add a recipient to prepare a transfer." />}
              <form onSubmit={addBeneficiary} className="grid gap-3 border-t border-[#e7f0f2] pt-4 sm:grid-cols-2">
                <Field label="Beneficiary name"><input value={beneficiaryForm.name} onChange={(event) => setBeneficiaryForm((current) => ({ ...current, name: event.target.value }))} className={inputClass} required maxLength={100} /></Field>
                {country === "IN" ? (
                  <>
                    <Field label="Account number"><input value={beneficiaryForm.account} onChange={(event) => setBeneficiaryForm((current) => ({ ...current, account: event.target.value }))} className={inputClass} autoComplete="off" maxLength={80} required /></Field>
                    <Field label="IFSC"><input value={beneficiaryForm.ifsc} onChange={(event) => setBeneficiaryForm((current) => ({ ...current, ifsc: event.target.value.toUpperCase() }))} className={inputClass} maxLength={20} /></Field>
                    <Field label="Bank name"><input value={beneficiaryForm.bankName} onChange={(event) => setBeneficiaryForm((current) => ({ ...current, bankName: event.target.value }))} className={inputClass} maxLength={80} /></Field>
                  </>
                ) : (
                  <>
                    <Field label="Mobile or account"><input value={beneficiaryForm.mobile} onChange={(event) => setBeneficiaryForm((current) => ({ ...current, mobile: event.target.value }))} className={inputClass} required maxLength={80} /></Field>
                    <Field label="Bank name"><input value={beneficiaryForm.bankName} onChange={(event) => setBeneficiaryForm((current) => ({ ...current, bankName: event.target.value }))} className={inputClass} maxLength={80} /></Field>
                  </>
                )}
                <button type="submit" disabled={busy === "beneficiary"} className={`${buttonClass} sm:col-span-2`}><Plus size={16} /> Add beneficiary</button>
              </form>
            </Card>
          </div>

          <div className="space-y-5">
            <Card title={country === "NP" ? "Nepal transfer preview" : "Domestic transfer"} description={country === "NP" ? "The displayed exchange rate and fee are indicative simulation values." : "Review the transfer after verifying the remitter and beneficiary."}>
              {country === "NP" ? (
                <div className="mb-4 rounded-xl bg-[#f3f9fa] p-4 text-sm">
                  <p className="font-bold text-[#0C3D4C]">Indicative rate: 1 INR = {Number(rate.rate || 1.6).toFixed(2)} NPR</p>
                  <p className="mt-1 text-slate-600">Transfer fee: {formatMoney(rate.fee || 10)}</p>
                </div>
              ) : null}
              <form onSubmit={beginTransfer} className="space-y-4">
                <Field label="Beneficiary">
                  <select value={transferForm.beneficiaryId} onChange={(event) => setTransferForm((current) => ({ ...current, beneficiaryId: event.target.value }))} className={inputClass} required>
                    <option value="">Choose verified beneficiary</option>
                    {currentBeneficiaries.filter((item) => item.verified).map((item) => <option key={item._id} value={item._id}>{item.name} · {maskValue(item.account || item.mobile)}</option>)}
                  </select>
                </Field>
                {country === "IN" ? <Field label="Transfer method"><select value={transferForm.method} onChange={(event) => setTransferForm((current) => ({ ...current, method: event.target.value }))} className={inputClass}><option value="IMPS">IMPS</option><option value="NEFT">NEFT</option><option value="UPI">UPI</option></select></Field> : null}
                <Field label="Amount (INR)"><input type="number" min="1" max="500000" step="0.01" value={transferForm.amount} onChange={(event) => setTransferForm((current) => ({ ...current, amount: event.target.value }))} className={inputClass} required /></Field>
                {country === "IN" ? <Field label="Purpose (optional)"><input value={transferForm.purpose} onChange={(event) => setTransferForm((current) => ({ ...current, purpose: event.target.value }))} className={inputClass} maxLength={100} /></Field> : null}
                {mock ? <Field label="Simulated result"><select value={transferForm.testStatus} onChange={(event) => setTransferForm((current) => ({ ...current, testStatus: event.target.value }))} className={inputClass}><option value="success">Success</option><option value="pending">Pending</option><option value="failed">Failed</option></select></Field> : null}
                <div className="rounded-xl bg-[#f3f9fa] p-4 text-sm">
                  <div className="flex justify-between gap-3"><span>Transfer amount</span><strong>{formatMoney(transferAmount)}</strong></div>
                  <div className="mt-2 flex justify-between gap-3"><span>Fee</span><strong>{formatMoney(transferCharge)}</strong></div>
                  {country === "NP" ? <div className="mt-2 flex justify-between gap-3"><span>Estimated recipient amount</span><strong>{(transferAmount * Number(rate.rate || 1.6)).toFixed(2)} NPR</strong></div> : null}
                </div>
                <button type="submit" disabled={!mock || busy === "transfer" || !remitters[country]} className={buttonClass}>{mock ? "Review transfer" : "Transfer unavailable"}</button>
              </form>
            </Card>
            {transferResult ? <PaymentStatusScreen order={transferResult} title="Money transfer receipt" onCheckStatus={checkTransfer} checking={busy === "transfer-status"} /> : null}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmTransfer}
        title="Confirm transfer simulation"
        description={confirmText}
        confirmLabel="Simulate transfer"
        busy={busy === "transfer"}
        onCancel={() => !busy && setConfirmTransfer(false)}
        onConfirm={submitTransfer}
      />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Remove beneficiary?"
        description={`Remove ${deleteTarget?.name || "this beneficiary"} from your transfer list?`}
        confirmLabel="Remove beneficiary"
        busy={busy === "delete-beneficiary"}
        onCancel={() => !busy && setDeleteTarget(null)}
        onConfirm={deleteBeneficiary}
      />
    </FeaturePage>
  );
}
