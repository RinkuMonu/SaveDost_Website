"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, Clipboard, Download, IdCard, Link2, Pause, Play, Plus, RefreshCw, Share2, XCircle } from "lucide-react";
import PaymentStatusScreen from "./PaymentStatusScreen";
import { ConfirmDialog, EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { downloadCsv } from "./paymentDownloads";
import { clearIdempotencyKey, formatMoney, formatPaymentDate, isTerminalPaymentStatus, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { Card, Field, FeaturePage, inputClass, buttonClass, secondaryButtonClass, ServiceModeNotice, StatusBadge, Tabs, rowsInRange } from "./PartTwoShared";
import { useServiceMode } from "./useServiceMode";

const tabs = [
  { value: "single", label: "Single payout" },
  { value: "bulk", label: "Bulk payout" },
  { value: "scheduled", label: "Scheduled" },
  { value: "links", label: "Payout links" },
  { value: "history", label: "History" },
];

function isKycRequired(error) {
  const data = error?.data || {};
  const code = String(data?.code || "").toUpperCase();
  const message = String(data?.message || error?.message || "").toUpperCase();
  return code === "KYC_REQUIRED" || message.includes("KYC_REQUIRED") || message.includes("kyc required");
}

function csvRows(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted && character === '"' && text[index + 1] === '"') {
      cell += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === "," && !quoted) {
      row.push(cell.trim());
      cell = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += character;
    }
  }
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

function parsePayoutCsv(text, methods) {
  const parsed = csvRows(text);
  if (parsed.length < 2) throw new Error("The CSV needs a header row and at least one payout row.");
  if (parsed.length > 501) throw new Error("A batch can contain at most 500 rows.");
  const headers = parsed[0].map((header) => header.replace(/^\uFEFF/, "").toLowerCase().replace(/[\s_-]/g, ""));
  const indexOf = (...names) => headers.findIndex((header) => names.includes(header));
  const methodIndex = indexOf("method");
  const accountIndex = indexOf("account", "accountnumber", "upi");
  const amountIndex = indexOf("amount");
  if (methodIndex < 0 || accountIndex < 0 || amountIndex < 0) {
    throw new Error("Include method, account and amount columns in the CSV.");
  }
  const ifscIndex = indexOf("ifsc");
  const nameIndex = indexOf("beneficiaryname", "name");
  return parsed.slice(1, 501).map((cells, index) => {
    const method = String(cells[methodIndex] || "").trim().toUpperCase();
    const account = String(cells[accountIndex] || "").trim();
    const amount = Number(cells[amountIndex]);
    const limits = methods[method];
    let issue = "";
    if (!limits) issue = "Choose IMPS, NEFT, RTGS or UPI.";
    else if (!account) issue = "Account details are missing.";
    else if (!Number.isFinite(amount) || amount < Number(limits.minAmount) || amount > Number(limits.maxAmount)) issue = `Amount must be ${formatMoney(limits.minAmount)}–${formatMoney(limits.maxAmount)}.`;
    return {
      row: index + 2,
      method,
      account,
      amount,
      ifsc: ifscIndex >= 0 ? String(cells[ifscIndex] || "").trim().toUpperCase() : "",
      beneficiaryName: nameIndex >= 0 ? String(cells[nameIndex] || "").trim() : "",
      issue,
      status: issue ? "failed" : "ready",
    };
  });
}

export default function PayoutsPage() {
  const { config, loading: modeLoading, error: modeError, refresh: refreshMode } = useServiceMode();
  const mode = config?.services?.payouts?.mode;
  const active = config?.services?.payouts?.active;
  const mock = mode === "mock" && active !== false;
  const scheduledMode = config?.services?.scheduled_payout?.mode;
  const scheduledActive = config?.services?.scheduled_payout?.active;
  const scheduledMock = scheduledMode === "mock" && scheduledActive !== false;
  const linkMode = config?.services?.payout_link?.mode;
  const linkActive = config?.services?.payout_link?.active;
  const linkMock = linkMode === "mock" && linkActive !== false;
  const [tab, setTab] = useState("single");
  const [initialLoading, setInitialLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [notice, setNotice] = useState("");
  const [methods, setMethods] = useState({});
  const [contacts, setContacts] = useState([]);
  const [history, setHistory] = useState([]);
  const [scheduled, setScheduled] = useState([]);
  const [links, setLinks] = useState([]);
  const [busy, setBusy] = useState("");
  const [confirmAction, setConfirmAction] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [actionTarget, setActionTarget] = useState(null);
  const [singleResult, setSingleResult] = useState(null);
  const [testStatus, setTestStatus] = useState("success");
  const [singleForm, setSingleForm] = useState({ contactId: "", method: "IMPS", account: "", ifsc: "", beneficiaryName: "", amount: "" });
  const [bulkRows, setBulkRows] = useState([]);
  const [bulkResults, setBulkResults] = useState([]);
  const [bulkId, setBulkId] = useState("");
  const [bulkTestStatus, setBulkTestStatus] = useState("success");
  const [scheduledForm, setScheduledForm] = useState({ schedule: "once", nextRunAt: "", method: "IMPS", account: "", ifsc: "", beneficiaryName: "", amount: "" });
  const [linkAmount, setLinkAmount] = useState("");
  const [linkExpiryHours, setLinkExpiryHours] = useState("24");
  const [historyStatus, setHistoryStatus] = useState("");
  const [historyDuration, setHistoryDuration] = useState("all");
  const [historySearch, setHistorySearch] = useState("");
  const actionLock = useRef(false);
  const [kycRequired, setKycRequired] = useState(false);

  const loadData = useCallback(async () => {
    setPageError("");
    try {
      const [methodResponse, contactResponse, historyResponse, scheduledResponse, linkResponse] = await Promise.all([
        paymentApi("payouts/methods"),
        paymentApi("contacts"),
        paymentApi("payouts/history"),
        paymentApi("payouts/scheduled"),
        paymentApi("payout-links"),
      ]);
      const availableMethods = methodResponse?.data || {};
      setMethods(availableMethods);
      setContacts(Array.isArray(contactResponse?.data) ? contactResponse.data : []);
      setHistory(Array.isArray(historyResponse?.data) ? historyResponse.data : []);
      setScheduled(Array.isArray(scheduledResponse?.data) ? scheduledResponse.data : []);
      setLinks(Array.isArray(linkResponse?.data) ? linkResponse.data : []);
      setSingleForm((current) => ({
        ...current,
        method: availableMethods[current.method] ? current.method : Object.keys(availableMethods)[0] || "IMPS",
      }));
      setScheduledForm((current) => ({
        ...current,
        method: availableMethods[current.method] ? current.method : Object.keys(availableMethods)[0] || "IMPS",
      }));
    } catch (requestError) {
      if (isKycRequired(requestError)) {
        setKycRequired(true);
        setPageError("Complete KYC to use this service");
      } else {
        setKycRequired(false);
        setPageError(mapPaymentError(requestError));
      }
    } finally {
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const runAction = async (label, action) => {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy(label);
    setPageError("");
    setNotice("");
    try {
      await action();
    } catch (requestError) {
      if (isKycRequired(requestError)) {
        setKycRequired(true);
        setPageError("Complete KYC to use this service");
      } else {
        setKycRequired(false);
        setPageError(mapPaymentError(requestError));
      }
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const chooseContact = (value) => {
    const contact = contacts.find((item) => item._id === value);
    setSingleForm((current) => ({
      ...current,
      contactId: value,
      account: contact?.account || contact?.upi || contact?.mobile || "",
      ifsc: contact?.ifsc || "",
      beneficiaryName: contact?.name || "",
      method: contact?.type === "upi" ? "UPI" : current.method,
    }));
  };

  const singleCharge = Number(methods[singleForm.method]?.charge || 0);
  const singleAmount = Number(singleForm.amount || 0);

  const simulateSingle = () => runAction("single", async () => {
    const response = await paymentApi("payouts/simulate", {
      method: "POST",
      body: {
        ...singleForm,
        amount: singleAmount,
        status: testStatus,
        idempotencyKey: makeIdempotencyKey("payout-single"),
      },
    });
    const data = response?.data || {};
    if (isTerminalPaymentStatus(response?.status || data.status)) clearIdempotencyKey("payout-single");
    setSingleResult({
      status: response?.status || data.status || "pending",
      amount: Number(data.amount || singleAmount),
      commission: Number(data.charge || singleCharge),
      referenceId: data.externalRef || response?.externalRef,
      createdAt: data.createdAt || new Date().toISOString(),
      testOnly: true,
    });
    setConfirmAction(null);
    setNotice("Payout simulation recorded. No funds were sent or deducted.");
    await loadData();
  });

  const checkSingleStatus = () => runAction("status", async () => {
    const response = await paymentApi("payouts/history");
    const updatedHistory = Array.isArray(response?.data) ? response.data : [];
    setHistory(updatedHistory);
    const current = updatedHistory.find((item) => item.externalRef === singleResult?.referenceId);
    if (current) {
      setSingleResult((result) => ({ ...result, status: current.status }));
      if (isTerminalPaymentStatus(current.status)) clearIdempotencyKey("payout-single");
    }
  });

  const readCsvFile = (file) => {
    if (!file) return;
    setPageError("");
    if (!file.name.toLowerCase().endsWith(".csv") || file.size > 2 * 1024 * 1024) {
      setPageError("Choose a CSV file no larger than 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const rows = parsePayoutCsv(String(reader.result || ""), methods);
        if (rows.length > 500) throw new Error("A batch can contain at most 500 rows.");
        setBulkRows(rows);
        setBulkResults([]);
        setBulkId("");
        setNotice(`${rows.length} payout rows loaded for review.`);
      } catch (error) {
        setPageError(error.message === "The CSV needs a header row and at least one payout row."
          || error.message === "Include method, account and amount columns in the CSV."
          || error.message === "A batch can contain at most 500 rows."
          ? error.message
          : "The CSV could not be read. Check the file format and try again.");
      }
    };
    reader.onerror = () => setPageError("The CSV could not be read. Please choose another file.");
    reader.readAsText(file);
  };

  const simulateBulk = () => runAction("bulk", async () => {
    const batchId = makeIdempotencyKey("payout-bulk");
    const validRows = bulkRows.filter((row) => !row.issue);
    if (!validRows.length) {
      setPageError("Fix the row errors before submitting this batch.");
      return;
    }
    setBulkId(batchId);
    const response = await paymentApi("payouts/bulk/simulate", {
      method: "POST",
      body: {
        batchId,
        idempotencyKey: batchId,
        status: bulkTestStatus,
        rows: validRows.map(({ row, method, account, amount, ifsc, beneficiaryName }) => ({ row, method, account, amount, ifsc, beneficiaryName })),
      },
    });
    clearIdempotencyKey("payout-bulk");
    const results = (Array.isArray(response?.data?.results) ? response.data.results : []).map((result) => ({
      ...bulkRows.find((row) => Number(row.row) === Number(result.row)),
      ...result,
    }));
    const invalidRows = bulkRows.filter((row) => row.issue).map((row) => ({
      row: row.row,
      status: "failed",
      message: row.issue,
      account: row.account,
      amount: row.amount,
    }));
    setBulkResults([...results, ...invalidRows].sort((a, b) => Number(a.row) - Number(b.row)));
    setNotice(`Payout simulation complete: ${results.length} valid row(s) processed.`);
    await loadData();
  });

  const retryBulk = () => runAction("retry", async () => {
    const response = await paymentApi(`payouts/bulk/${encodeURIComponent(bulkId)}/retry-simulated`, {
      method: "POST",
      body: { status: "success", idempotencyKey: makeIdempotencyKey(`payout-bulk-retry:${bulkId}`) },
    });
    clearIdempotencyKey(`payout-bulk-retry:${bulkId}`);
    const retried = Array.isArray(response?.data) ? response.data : [];
    setBulkResults((current) => current.map((row) => retried.find((updated) => Number(updated.row) === Number(row.row)) || row));
    setNotice(`${retried.length} failed simulated row(s) retried.`);
    await loadData();
  });

  const createScheduled = () => runAction("scheduled-create", async () => {
    const response = await paymentApi("payouts/scheduled/simulate", {
      method: "POST",
      body: {
        schedule: scheduledForm.schedule,
        nextRunAt: new Date(scheduledForm.nextRunAt).toISOString(),
        idempotencyKey: makeIdempotencyKey("payout-scheduled-create"),
        payout: {
          method: scheduledForm.method,
          account: scheduledForm.account.trim(),
          ifsc: scheduledForm.ifsc.trim().toUpperCase(),
          beneficiaryName: scheduledForm.beneficiaryName.trim(),
          amount: Number(scheduledForm.amount),
        },
      },
    });
    clearIdempotencyKey("payout-scheduled-create");
    setNotice("Schedule created. It will not move money.");
    await loadData();
  });

  const scheduleAction = (item, action) => runAction(`schedule-${item._id}`, async () => {
    const scope = `payout-schedule:${item._id}:${action}`;
    await paymentApi(`payouts/scheduled/${encodeURIComponent(item._id)}/${action}`, {
      method: "POST",
      body: { idempotencyKey: makeIdempotencyKey(scope) },
    });
    clearIdempotencyKey(scope);
    setActionTarget(null);
    setNotice(`Schedule ${action === "pause" ? "paused" : action === "resume" ? "resumed" : "cancelled"}.`);
    await loadData();
  });

  const createLink = () => runAction("link-create", async () => {
    const response = await paymentApi("payout-links/simulate", {
      method: "POST",
      body: {
        amount: Number(linkAmount),
        expiresAt: new Date(Date.now() + Number(linkExpiryHours) * 3600000).toISOString(),
        idempotencyKey: makeIdempotencyKey("payout-link-create"),
      },
    });
    clearIdempotencyKey("payout-link-create");
    setLinkAmount("");
    setNotice("Payout link created. No funds were reserved.");
    await loadData();
  });

  const cancelLink = () => runAction("link-cancel", async () => {
    const scope = `payout-link-cancel:${cancelTarget.id}`;
    await paymentApi(`payout-links/${encodeURIComponent(cancelTarget.id)}/cancel`, {
      method: "POST",
      body: { idempotencyKey: makeIdempotencyKey(scope) },
    });
    clearIdempotencyKey(scope);
    setCancelTarget(null);
    setNotice("Payout link cancelled.");
    await loadData();
  });

  const copyLink = async (token) => {
    const href = `${window.location.origin}/payout-link/${encodeURIComponent(token)}`;
    try {
      await navigator.clipboard.writeText(href);
      setNotice("Payout link copied.");
    } catch {
      setPageError("Could not copy the link. Open it and copy the address from your browser.");
    }
  };

  const shareLink = async (token) => {
    const href = `${window.location.origin}/payout-link/${encodeURIComponent(token)}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Payout link", url: href });
        setNotice("Payout link shared.");
      } catch (error) {
        if (error.name !== "AbortError") setPageError("The link could not be shared.");
      }
    } else {
      await copyLink(token);
    }
  };

  const filteredHistory = useMemo(() => rowsInRange(history, historyDuration)
    .filter((row) => !historyStatus || row.status === historyStatus)
    .filter((row) => !historySearch || `${row.externalRef} ${row.method} ${row.beneficiaryName || ""}`.toLowerCase().includes(historySearch.toLowerCase())), [history, historyDuration, historyStatus, historySearch]);

  const historyColumns = [
    { label: "Reference", key: "externalRef" },
    { label: "Recipient", render: (row) => row.beneficiaryName || "—" },
    { label: "Method", key: "method" },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { label: "Date", render: (row) => formatPaymentDate(row.createdAt) },
  ];

  const confirmDescription = confirmAction?.kind === "single"
    ? `Simulate ${formatMoney(singleAmount)} by ${singleForm.method}, with a ${formatMoney(singleCharge)} service charge. No money will be sent or deducted.`
    : confirmAction?.kind === "bulk"
      ? `Simulate ${bulkRows.filter((row) => !row.issue).length} valid row(s). Invalid rows will remain in the downloadable result. No funds will be sent or deducted.`
      : confirmAction?.kind === "scheduled"
        ? "Create this schedule. Its future runs will be recorded without moving money."
        : "Create a payout link. This will not reserve or send funds.";

  const confirm = () => {
    if (confirmAction?.kind === "single") return simulateSingle();
    if (confirmAction?.kind === "bulk") return simulateBulk();
    if (confirmAction?.kind === "scheduled") return createScheduled();
    if (confirmAction?.kind === "link") return createLink();
  };

  const columnsForBulk = [
    { label: "Row", key: "row" },
    { label: "Method", key: "method" },
    { label: "Account", key: "account" },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { label: "Issue", render: (row) => row.issue || row.message || "—" },
  ];

  return (
    <FeaturePage title="Payouts" description="Create payouts, review scheduled items, share payout links and export payout history.">
      {!modeLoading && modeError ? <ErrorNotice onRetry={refreshMode}>{modeError}</ErrorNotice> : null}
      {!modeLoading && mode ? <ServiceModeNotice mode={mode} active={active} unavailableMessage={mode === "live" ? "A live payout integration is not configured. Payout actions are disabled." : undefined} /> : null}
      {!modeLoading && tab === "scheduled" && scheduledMode ? <ServiceModeNotice mode={scheduledMode} active={scheduledActive} /> : null}
      {!modeLoading && tab === "links" && linkMode ? <ServiceModeNotice mode={linkMode} active={linkActive} /> : null}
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
      <ErrorNotice onRetry={loadData}>{pageError}</ErrorNotice>

      <Card>
        <Tabs items={tabs} value={tab} onChange={(value) => { setTab(value); setPageError(""); setNotice(""); }} />
      </Card>

      {initialLoading ? <Card><LoadingSkeleton rows={5} /></Card> : (
        <>
          {tab === "single" ? (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.75fr)]">
              <Card title="Single payout" description="Choose a saved recipient or enter bank details. Simulated actions do not move funds.">
                <form onSubmit={(event) => { event.preventDefault(); setConfirmAction({ kind: "single" }); }} className="grid gap-4 sm:grid-cols-2">
                  <Field label="Saved contact (optional)" className="sm:col-span-2">
                    <select value={singleForm.contactId} onChange={(event) => chooseContact(event.target.value)} className={inputClass}>
                      <option value="">Enter recipient details</option>
                      {contacts.map((contact) => <option key={contact._id} value={contact._id}>{contact.name} · {contact.category}</option>)}
                    </select>
                  </Field>
                  <Field label="Transfer method">
                    <select value={singleForm.method} onChange={(event) => setSingleForm((current) => ({ ...current, method: event.target.value }))} className={inputClass}>
                      {Object.entries(methods).map(([method]) => <option key={method} value={method}>{method}</option>)}
                    </select>
                  </Field>
                  <Field label="Amount (INR)">
                    <input type="number" min={methods[singleForm.method]?.minAmount || 1} max={methods[singleForm.method]?.maxAmount || 5000000} step="0.01" value={singleForm.amount} onChange={(event) => setSingleForm((current) => ({ ...current, amount: event.target.value }))} className={inputClass} required />
                  </Field>
                  <Field label="Recipient name">
                    <input value={singleForm.beneficiaryName} onChange={(event) => setSingleForm((current) => ({ ...current, beneficiaryName: event.target.value }))} className={inputClass} maxLength={100} required />
                  </Field>
                  <Field label={singleForm.method === "UPI" ? "UPI ID or account" : "Account number"}>
                    <input value={singleForm.account} onChange={(event) => setSingleForm((current) => ({ ...current, account: event.target.value }))} className={inputClass} autoComplete="off" maxLength={80} required />
                  </Field>
                  {singleForm.method !== "UPI" ? <Field label="IFSC"><input value={singleForm.ifsc} onChange={(event) => setSingleForm((current) => ({ ...current, ifsc: event.target.value.toUpperCase() }))} className={inputClass} maxLength={20} /></Field> : null}
                  {mock ? (
                    <Field label="Simulated outcome">
                      <select value={testStatus} onChange={(event) => setTestStatus(event.target.value)} className={inputClass}>
                        <option value="success">Success</option><option value="pending">Pending</option><option value="failed">Failed</option>
                      </select>
                    </Field>
                  ) : null}
                  <div className="rounded-xl bg-[#f3f9fa] p-4 text-sm sm:col-span-2">
                    <div className="flex justify-between gap-4"><span className="text-slate-600">Payout amount</span><strong>{formatMoney(singleAmount)}</strong></div>
                    <div className="mt-2 flex justify-between gap-4"><span className="text-slate-600">Service charge</span><strong>{formatMoney(singleCharge)}</strong></div>
                    <div className="mt-3 flex justify-between gap-4 border-t border-[#d9edf2] pt-3 text-[#0C3D4C]"><span className="font-bold">Preview total</span><strong>{formatMoney(singleAmount + singleCharge)}</strong></div>
                  </div>
                  {mock ? (
                    <button type="submit" disabled={busy === "single" || !singleForm.amount || !singleForm.account} className={`${buttonClass} sm:col-span-2`}>
                      <Check size={16} /> Review payout
                    </button>
                  ) : <p className="text-sm text-slate-600 sm:col-span-2">Payout actions are unavailable for this service mode.</p>}
                </form>
              </Card>
              <div className="space-y-4">
                {singleResult ? <PaymentStatusScreen order={singleResult} title="Payout receipt" onCheckStatus={checkSingleStatus} checking={busy === "status"} /> : null}
                {!singleResult ? <Card title="Before you continue"><p className="text-sm leading-6 text-slate-600">The preview shows the method charge before confirmation. Simulated actions only create a record; no funds are sent or deducted.</p></Card> : null}
              </div>
            </div>
          ) : null}

          {tab === "bulk" ? (
            <div className="space-y-5">
              <Card title="Bulk payout" description="Upload a CSV with method, account, amount and optional IFSC and beneficiaryName columns. Maximum 500 rows and 2 MB.">
                <div className="grid gap-4 sm:grid-cols-[1fr_220px] sm:items-end">
                  <Field label="CSV file">
                    <input type="file" accept=".csv,text/csv" onChange={(event) => readCsvFile(event.target.files?.[0])} className={`${inputClass} file:mr-3 file:rounded-lg file:border-0 file:bg-[#e8f6fa] file:px-3 file:py-2 file:text-xs file:font-bold`} />
                  </Field>
                  {mock ? <Field label="Simulated result">
                    <select value={bulkTestStatus} onChange={(event) => setBulkTestStatus(event.target.value)} className={inputClass}>
                      <option value="success">Success</option><option value="pending">Pending</option><option value="failed">Failed</option>
                    </select>
                  </Field> : null}
                </div>
                {bulkRows.length ? (
                  <>
                    <div className="mt-5">
                      <HistoryTable columns={columnsForBulk} rows={bulkRows} rowKey={(row) => row.row} />
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm text-slate-600">{bulkRows.filter((row) => !row.issue).length} valid · {bulkRows.filter((row) => row.issue).length} row error(s)</p>
                      {mock ? <button type="button" onClick={() => setConfirmAction({ kind: "bulk" })} disabled={busy === "bulk" || !bulkRows.some((row) => !row.issue)} className={buttonClass}>
                        {busy === "bulk" ? <RefreshCw size={16} className="animate-spin" /> : <Check size={16} />} Review batch
                      </button> : <p className="text-sm text-slate-600">Batch processing is unavailable for this service mode.</p>}
                    </div>
                    {busy === "bulk" ? <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#e8f1f3]"><div className="h-full w-1/3 animate-pulse rounded-full bg-[#00a8e8]" /></div> : null}
                  </>
                ) : <EmptyState title="No CSV selected" description="Choose a payout CSV to preview every row before processing." />}
              </Card>
              {bulkResults.length ? (
                <Card title="Batch result" description={bulkId ? `Batch ${bulkId}` : "Payout results"}>
                  <div className="mb-4 flex flex-wrap justify-end gap-2">
                    <button type="button" onClick={() => downloadCsv(bulkResults, "payout-results.csv", ["row", "status", "externalRef", "message", "amount"])} className={secondaryButtonClass}><Download size={15} /> Download result CSV</button>
                    {mock ? <button type="button" onClick={retryBulk} disabled={busy === "retry" || !bulkResults.some((row) => row.status === "failed" && row.externalRef)} className={buttonClass}><RefreshCw size={15} /> Retry failed rows</button> : null}
                  </div>
                  <HistoryTable columns={columnsForBulk} rows={bulkResults} rowKey={(row) => `${row.row}-${row.externalRef || row.message || "local"}`} />
                </Card>
              ) : null}
            </div>
          ) : null}

          {tab === "scheduled" ? (
            <div className="grid gap-5 lg:grid-cols-[minmax(300px,0.8fr)_minmax(0,1.2fr)]">
              <Card title="Create a schedule" description="Scheduled simulation runs are recorded without sending money.">
                <form onSubmit={(event) => { event.preventDefault(); setConfirmAction({ kind: "scheduled" }); }} className="space-y-4">
                  <Field label="Repeat">
                    <select value={scheduledForm.schedule} onChange={(event) => setScheduledForm((current) => ({ ...current, schedule: event.target.value }))} className={inputClass}>
                      <option value="once">Once</option><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option>
                    </select>
                  </Field>
                  <Field label="First run">
                    <input type="datetime-local" value={scheduledForm.nextRunAt} onChange={(event) => setScheduledForm((current) => ({ ...current, nextRunAt: event.target.value }))} className={inputClass} required />
                  </Field>
                  <Field label="Method">
                    <select value={scheduledForm.method} onChange={(event) => setScheduledForm((current) => ({ ...current, method: event.target.value }))} className={inputClass}>
                      {Object.keys(methods).map((method) => <option key={method} value={method}>{method}</option>)}
                    </select>
                  </Field>
                  <Field label="Account number"><input value={scheduledForm.account} onChange={(event) => setScheduledForm((current) => ({ ...current, account: event.target.value }))} className={inputClass} required autoComplete="off" maxLength={80} /></Field>
                  {scheduledForm.method !== "UPI" ? <Field label="IFSC"><input value={scheduledForm.ifsc} onChange={(event) => setScheduledForm((current) => ({ ...current, ifsc: event.target.value.toUpperCase() }))} className={inputClass} maxLength={20} /></Field> : null}
                  <Field label="Recipient name"><input value={scheduledForm.beneficiaryName} onChange={(event) => setScheduledForm((current) => ({ ...current, beneficiaryName: event.target.value }))} className={inputClass} maxLength={100} /></Field>
                  <Field label="Amount (INR)"><input type="number" min={methods[scheduledForm.method]?.minAmount || 1} max={methods[scheduledForm.method]?.maxAmount || 5000000} step="0.01" value={scheduledForm.amount} onChange={(event) => setScheduledForm((current) => ({ ...current, amount: event.target.value }))} className={inputClass} required /></Field>
                  {scheduledMock ? <button type="submit" disabled={busy === "scheduled-create"} className={buttonClass}><Plus size={16} /> Create schedule</button> : <p className="text-sm text-slate-600">Scheduling is unavailable for this service mode.</p>}
                </form>
              </Card>
              <Card title="Scheduled payouts">
                {scheduled.length ? (
                  <div className="space-y-3">
                    {scheduled.map((item) => (
                      <article key={item._id} className="rounded-xl border border-[#d9edf2] p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-bold text-[#0C3D4C]">{item.payload?.method || "Payout"} · {formatMoney(item.payload?.amount)}</p>
                            <p className="mt-1 text-xs capitalize text-slate-500">{item.schedule} · next run {formatPaymentDate(item.nextRunAt)}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2"><StatusBadge status={item.status} />{item.testOnly ? <StatusBadge status="simulated" /> : null}</div>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.status === "active" ? <button type="button" onClick={() => scheduleAction(item, "pause")} className={secondaryButtonClass}><Pause size={15} /> Pause</button> : null}
                          {item.status === "paused" ? <button type="button" onClick={() => scheduleAction(item, "resume")} className={secondaryButtonClass}><Play size={15} /> Resume</button> : null}
                          {["active", "paused"].includes(item.status) ? <button type="button" onClick={() => setActionTarget(item)} className={secondaryButtonClass}><XCircle size={15} /> Cancel</button> : null}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : <EmptyState title="No scheduled payouts" description="Your schedules will appear here after you create one." />}
              </Card>
            </div>
          ) : null}

          {tab === "links" ? (
            <div className="grid gap-5 lg:grid-cols-[minmax(280px,0.7fr)_minmax(0,1.3fr)]">
              <Card title="Create payout link" description="Simulated links do not reserve or send funds.">
                <form onSubmit={(event) => { event.preventDefault(); setConfirmAction({ kind: "link" }); }} className="space-y-4">
                  <Field label="Amount (INR)"><input type="number" min="1" max="500000" step="0.01" value={linkAmount} onChange={(event) => setLinkAmount(event.target.value)} className={inputClass} required /></Field>
                  <Field label="Link expires in">
                    <select value={linkExpiryHours} onChange={(event) => setLinkExpiryHours(event.target.value)} className={inputClass}>
                      <option value="1">1 hour</option><option value="24">24 hours</option><option value="72">3 days</option>
                    </select>
                  </Field>
                  {linkMock ? <button type="submit" disabled={busy === "link-create"} className={buttonClass}><Link2 size={16} /> Review link</button> : <p className="text-sm text-slate-600">Payout links are unavailable for this service mode.</p>}
                </form>
              </Card>
              <Card title="Payout links">
                {links.length ? (
                  <div className="space-y-3">
                    {links.map((link) => (
                      <article key={link.id} className="rounded-xl border border-[#d9edf2] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="font-bold text-[#0C3D4C]">{formatMoney(link.amount)} <span className="ml-1 text-xs font-normal text-slate-500">· {formatPaymentDate(link.createdAt)}</span></p>
                            <p className="mt-1 text-xs text-slate-500">Expires {formatPaymentDate(link.expiresAt)} · {link.testOnly ? "Simulated link, no funds reserved" : "Funds held"}</p>
                          </div>
                          <StatusBadge status={link.status} />
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button type="button" onClick={() => copyLink(link.token)} className={secondaryButtonClass}><Clipboard size={15} /> Copy link</button>
                          <button type="button" onClick={() => shareLink(link.token)} className={secondaryButtonClass}><Share2 size={15} /> Share</button>
                          {link.status === "held" ? <button type="button" onClick={() => setCancelTarget(link)} className={secondaryButtonClass}><XCircle size={15} /> Cancel</button> : null}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : <EmptyState title="No payout links" description="Create a link to share a public claim page." />}
              </Card>
            </div>
          ) : null}

          {tab === "history" ? (
            <Card title="Payout history" description="Filter and download your latest payout records.">
              <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Field label="Duration"><select value={historyDuration} onChange={(event) => setHistoryDuration(event.target.value)} className={inputClass}><option value="all">All time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></Field>
                <Field label="Status"><select value={historyStatus} onChange={(event) => setHistoryStatus(event.target.value)} className={inputClass}><option value="">All statuses</option><option value="success">Success</option><option value="pending">Pending</option><option value="failed">Failed</option><option value="refunded">Refunded</option></select></Field>
                <Field label="Search"><input value={historySearch} onChange={(event) => setHistorySearch(event.target.value)} className={inputClass} placeholder="Reference or recipient" /></Field>
                <div className="flex items-end"><button type="button" onClick={() => downloadCsv(filteredHistory, "payout-history.csv", ["externalRef", "beneficiaryName", "method", "amount", "charge", "status", "createdAt"])} disabled={!filteredHistory.length} className={secondaryButtonClass}><Download size={15} /> Export CSV</button></div>
              </div>
              <HistoryTable columns={historyColumns} rows={filteredHistory} emptyTitle="No matching payouts" emptyDescription="Try changing your filters or create a payout." />
            </Card>
          ) : null}
        </>
      )}

      <ConfirmDialog
        open={Boolean(confirmAction)}
        title={confirmAction?.kind === "single" ? "Confirm payout simulation" : confirmAction?.kind === "bulk" ? "Confirm batch simulation" : confirmAction?.kind === "scheduled" ? "Create schedule" : "Create payout link"}
        description={confirmDescription}
        confirmLabel={confirmAction?.kind === "single" ? "Simulate payout" : confirmAction?.kind === "bulk" ? "Simulate batch" : confirmAction?.kind === "scheduled" ? "Create schedule" : "Create link"}
        busy={Boolean(busy)}
        onCancel={() => !busy && setConfirmAction(null)}
        onConfirm={confirm}
      />
      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title="Cancel payout link?"
        description={`Cancel the ${formatMoney(cancelTarget?.amount)} payout link? Simulated links have no reserved funds; any live link will return held funds to your wallet.`}
        confirmLabel="Cancel link"
        busy={busy === "link-cancel"}
        onCancel={() => !busy && setCancelTarget(null)}
        onConfirm={cancelLink}
      />
      <ConfirmDialog
        open={Boolean(actionTarget)}
        title="Cancel scheduled payout?"
        description="This stops future runs for this schedule."
        confirmLabel="Cancel schedule"
        busy={Boolean(busy)}
        onCancel={() => !busy && setActionTarget(null)}
        onConfirm={() => scheduleAction(actionTarget, "cancel")}
      />
    </FeaturePage>
  );
}
