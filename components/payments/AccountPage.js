"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Card,
  Field,
  FeaturePage,
  inputClass,
  buttonClass,
  secondaryButtonClass,
  StatusBadge,
  Tabs,
} from "./PartTwoShared";
import { ConfirmDialog, EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { downloadCsv } from "./paymentDownloads";
import {
  downloadAuthenticatedFile,
  clearIdempotencyKey,
  formatMoney,
  formatPaymentDate,
  makeIdempotencyKey,
  mapPaymentError,
  paymentApi,
} from "./walletBillApi";

const accountTabs = [
  { value: "overview", label: "Overview" },
  { value: "statement", label: "Wallet statement" },
  { value: "settlements", label: "Settlements" },
  { value: "disputes", label: "Disputes" },
  { value: "invoices", label: "Invoices" },
  { value: "profile", label: "Profile" },
];

const currentMonth = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

export default function AccountPage() {
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("overview");
  const [dashboard, setDashboard] = useState(null);
  const [statement, setStatement] = useState([]);
  const [settlements, setSettlements] = useState([]);
  const [disputes, setDisputes] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [profile, setProfile] = useState(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("");
  const [search, setSearch] = useState("");
  const [settlementAmount, setSettlementAmount] = useState("");
  const [settlementDate, setSettlementDate] = useState("");
  const [disputeTransaction, setDisputeTransaction] = useState("");
  const [disputeReason, setDisputeReason] = useState("");
  const [commentDrafts, setCommentDrafts] = useState({});
  const [invoiceMonth, setInvoiceMonth] = useState(currentMonth());
  const [confirmRequest, setConfirmRequest] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const actionLock = useRef(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [
        dashboardResponse,
        statementResponse,
        settlementResponse,
        disputeResponse,
        invoiceResponse,
        profileResponse,
      ] = await Promise.all([
        paymentApi("account/dashboard"),
        paymentApi("account/statement"),
        paymentApi("account/settlements"),
        paymentApi("account/disputes"),
        paymentApi("account/invoices"),
        paymentApi("account/profile"),
      ]);
      setDashboard(dashboardResponse?.data || null);
      setStatement(Array.isArray(statementResponse?.data) ? statementResponse.data : []);
      setSettlements(Array.isArray(settlementResponse?.data) ? settlementResponse.data : []);
      setDisputes(Array.isArray(disputeResponse?.data) ? disputeResponse.data : []);
      setInvoices(Array.isArray(invoiceResponse?.data) ? invoiceResponse.data : []);
      setProfile(profileResponse?.data || null);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setDashboard(null);
      setStatement([]);
      setSettlements([]);
      setDisputes([]);
      setInvoices([]);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);
  useEffect(() => {
    window.addEventListener("finunique:kyc-status-updated", loadData);
    return () => window.removeEventListener("finunique:kyc-status-updated", loadData);
  }, [loadData]);

  const visibleStatement = useMemo(() => statement.filter((row) => {
    const date = new Date(row.createdAt).getTime();
    const afterFrom = !from || (Number.isFinite(date) && date >= new Date(`${from}T00:00:00`).getTime());
    const beforeTo = !to || (Number.isFinite(date) && date <= new Date(`${to}T23:59:59`).getTime());
    const statusMatches = statusFilter === "all" || row.status === statusFilter;
    const serviceMatches = !serviceFilter || String(row.serviceType || "").toLowerCase().includes(serviceFilter.toLowerCase());
    const queryMatches = !search.trim() || `${row.externalRef || ""} ${row.serviceType || ""} ${row.status || ""}`.toLowerCase().includes(search.trim().toLowerCase());
    return afterFrom && beforeTo && statusMatches && serviceMatches && queryMatches;
  }), [from, search, serviceFilter, statement, statusFilter, to]);

  const transactionColumns = [
    { label: "Date", render: (row) => formatPaymentDate(row.createdAt) },
    { label: "Reference", render: (row) => <span className="break-all">{row.externalRef || "—"}</span> },
    { label: "Service", render: (row) => String(row.serviceType || "—").replace(/_/g, " ") },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  const settlementColumns = [
    { label: "Date", render: (row) => formatPaymentDate(row.settlementDate || row.createdAt) },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  const disputeColumns = [
    { label: "Reason", key: "reason" },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { label: "Opened", render: (row) => formatPaymentDate(row.createdAt) },
    {
      label: "Comments",
      render: (row) => (
        <div className="min-w-52 space-y-2">
          <div className="max-h-24 space-y-1 overflow-y-auto text-xs">
            {(row.comments || []).map((comment, index) => <p key={`${comment.at}-${index}`}><strong>{comment.by || "Support"}:</strong> {comment.text}</p>)}
          </div>
          <div className="flex gap-2">
            <input aria-label="Add dispute comment" value={commentDrafts[row._id] || ""} onChange={(event) => setCommentDrafts((current) => ({ ...current, [row._id]: event.target.value }))} className={inputClass} maxLength={500} placeholder="Add a comment" />
            <button type="button" className={secondaryButtonClass} disabled={!commentDrafts[row._id]?.trim() || busy === row._id} onClick={() => addComment(row._id)}>Send</button>
          </div>
        </div>
      ),
    },
  ];

  const addComment = async (id) => {
    const text = (commentDrafts[id] || "").trim();
    if (!text || actionLock.current) return;
    actionLock.current = true;
    setBusy(id);
    setError("");
    try {
      await paymentApi(`account/disputes/${encodeURIComponent(id)}/comments`, { method: "POST", body: { text } });
      setCommentDrafts((current) => ({ ...current, [id]: "" }));
      setNotice("Comment added.");
      await loadData();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const createSettlement = async () => {
    if (actionLock.current) return;
    if (!Number.isFinite(Number(settlementAmount)) || Number(settlementAmount) <= 0) {
      setError("Enter a settlement amount greater than zero.");
      return;
    }
    actionLock.current = true;
    setBusy("settlement");
    setError("");
    try {
      await paymentApi("account/settlements", {
        method: "POST",
        body: {
          amount: Number(settlementAmount),
          ...(settlementDate ? { settlementDate: new Date(`${settlementDate}T12:00:00`).toISOString() } : {}),
          idempotencyKey: makeIdempotencyKey("account-settlement"),
        },
      });
      clearIdempotencyKey("account-settlement");
      setSettlementAmount("");
      setSettlementDate("");
      setConfirmRequest("");
      setNotice("Settlement request submitted.");
      await loadData();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const createDispute = async () => {
    if (actionLock.current) return;
    if (!disputeTransaction || !disputeReason.trim()) {
      setError("Select a transaction and describe the issue.");
      return;
    }
    actionLock.current = true;
    setBusy("dispute");
    setError("");
    try {
      await paymentApi("account/disputes", {
        method: "POST",
        body: { transactionId: disputeTransaction, reason: disputeReason.trim() },
      });
      setDisputeReason("");
      setDisputeTransaction("");
      setConfirmRequest("");
      setNotice("Dispute submitted.");
      await loadData();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const createInvoice = async () => {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy("invoice");
    setError("");
    try {
      await paymentApi("account/invoices", { method: "POST", body: { month: invoiceMonth } });
      setNotice("Invoice is ready to download.");
      await loadData();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const downloadInvoice = async (invoice) => {
    try {
      await downloadAuthenticatedFile(
        `account/invoices/${encodeURIComponent(invoice._id)}/pdf`,
        `finunique-invoice-${invoice.month}.pdf`
      );
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    }
  };

  const downloadStatement = () => downloadCsv(visibleStatement, "business-wallet-statement.csv", [
    { key: "createdAt", label: "Date", value: (row) => formatPaymentDate(row.createdAt) },
    "externalRef", "serviceType", "amount", "status",
  ]);

  const invoiceColumns = [
    { label: "Month", key: "month" },
    { label: "Total", render: (row) => formatMoney(row.amount) },
    { label: "Actions", render: (row) => <button type="button" className={secondaryButtonClass} onClick={() => downloadInvoice(row)}>Download PDF</button> },
  ];

  const profileItems = [
    ["Name", profile?.name],
    ["Email", profile?.email],
    ["Mobile", profile?.mobileNumber],
    ["KYC status", profile?.kycStatus],
  ];

  const incomeChange = Number(dashboard?.changeFromLastMonth || 0);

  return (
    <FeaturePage title="Account" description="Review balances, wallet activity, settlements, disputes, invoices, and your profile.">
      {error ? <ErrorNotice onRetry={loadData}>{error}</ErrorNotice> : null}
      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}
      <Card><Tabs items={accountTabs} value={tab} onChange={setTab} /></Card>

      {tab === "overview" ? (
        <div className="space-y-5">
          {loading ? <Card><LoadingSkeleton rows={4} /></Card> : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Wallet balance", formatMoney(dashboard?.balance)],
                  ["Money in this month", formatMoney(dashboard?.moneyIn)],
                  ["Money out this month", formatMoney(dashboard?.moneyOut)],
                  ["Change from last month", `${incomeChange >= 0 ? "+" : ""}${incomeChange}%`],
                ].map(([label, value]) => (
                  <Card key={label} className="!p-4">
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-2 text-xl font-extrabold text-[#0C3D4C]">{value}</p>
                  </Card>
                ))}
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                <Card title="Usage by service">
                  {Object.keys(dashboard?.usageByService || {}).length ? (
                    <div className="space-y-3">
                      {Object.entries(dashboard.usageByService).map(([name, count]) => (
                        <div key={name} className="flex items-center justify-between gap-3 rounded-lg bg-[#f7fbfc] px-3 py-2 text-sm">
                          <span className="font-semibold text-[#24444f]">{name.replace(/_/g, " ")}</span><span className="font-bold text-[#026381]">{count}</span>
                        </div>
                      ))}
                    </div>
                  ) : <EmptyState title="No service activity" description="Usage will appear when account activity is available." />}
                </Card>
                <Card title="Recent transactions" action={<button type="button" className={secondaryButtonClass} onClick={() => setTab("statement")}>View statement</button>}>
                  <HistoryTable columns={transactionColumns} rows={statement.slice(0, 5)} loading={loading} emptyTitle="No recent transactions" emptyDescription="Your activity will appear here." />
                </Card>
              </div>
            </>
          )}
        </div>
      ) : null}

      {tab === "statement" ? (
        <Card title="Business wallet statement" description="Filter the activity and download the visible rows as CSV.">
          <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <Field label="From"><input type="date" value={from} onChange={(event) => setFrom(event.target.value)} className={inputClass} /></Field>
            <Field label="To"><input type="date" value={to} onChange={(event) => setTo(event.target.value)} className={inputClass} /></Field>
            <Field label="Status"><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className={inputClass}><option value="all">All</option>{["created", "pending", "success", "failed", "refunded"].map((item) => <option value={item} key={item}>{item}</option>)}</select></Field>
            <Field label="Service"><input value={serviceFilter} onChange={(event) => setServiceFilter(event.target.value)} className={inputClass} placeholder="Service type" /></Field>
            <Field label="Search"><input value={search} onChange={(event) => setSearch(event.target.value)} className={inputClass} placeholder="Reference or service" /></Field>
          </div>
          <div className="mb-4 flex justify-end"><button type="button" className={secondaryButtonClass} disabled={!visibleStatement.length} onClick={downloadStatement}>Download CSV</button></div>
          <HistoryTable columns={transactionColumns} rows={visibleStatement} loading={loading} emptyTitle="No statement entries" emptyDescription="Try changing the filters or date range." />
        </Card>
      ) : null}

      {tab === "settlements" ? (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
          <Card title="Request a settlement" description="Submit a settlement request for review.">
            <div className="space-y-4">
              <Field label="Amount"><input type="number" min="1" value={settlementAmount} onChange={(event) => setSettlementAmount(event.target.value)} className={inputClass} inputMode="decimal" /></Field>
              <Field label="Preferred date"><input type="date" value={settlementDate} onChange={(event) => setSettlementDate(event.target.value)} className={inputClass} /></Field>
              <button type="button" className={buttonClass} onClick={() => setConfirmRequest("settlement")} disabled={busy === "settlement"}>Review request</button>
            </div>
          </Card>
          <Card title="Settlement history"><HistoryTable columns={settlementColumns} rows={settlements} loading={loading} emptyTitle="No settlements" emptyDescription="Settlement requests will appear here." /></Card>
        </div>
      ) : null}

      {tab === "disputes" ? (
        <div className="space-y-5">
          <Card title="Raise a dispute" description="Select a transaction and describe the issue for review.">
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]">
              <Field label="Transaction">
                <select value={disputeTransaction} onChange={(event) => setDisputeTransaction(event.target.value)} className={inputClass}>
                  <option value="">Select a transaction</option>
                  {statement.map((row) => <option value={row._id} key={row._id}>{row.externalRef} · {formatMoney(row.amount)} · {row.status}</option>)}
                </select>
              </Field>
              <Field label="Reason"><input value={disputeReason} onChange={(event) => setDisputeReason(event.target.value)} className={inputClass} maxLength={500} /></Field>
              <div className="md:pt-6"><button type="button" className={buttonClass} onClick={() => setConfirmRequest("dispute")} disabled={!disputeTransaction || !disputeReason.trim() || busy === "dispute"}>Review dispute</button></div>
            </div>
          </Card>
          <Card title="My disputes"><HistoryTable columns={disputeColumns} rows={disputes} loading={loading} emptyTitle="No disputes" emptyDescription="Your support cases will appear here." /></Card>
        </div>
      ) : null}

      {tab === "invoices" ? (
        <Card title="Invoices" description="Generate or download monthly account invoices.">
          <div className="mb-4 flex flex-wrap items-end gap-3">
            <Field label="Invoice month"><input type="month" value={invoiceMonth} onChange={(event) => setInvoiceMonth(event.target.value)} className={inputClass} /></Field>
            <button type="button" className={buttonClass} onClick={createInvoice} disabled={busy === "invoice" || !invoiceMonth}>{busy === "invoice" ? "Preparing…" : "Prepare invoice"}</button>
          </div>
          <HistoryTable columns={invoiceColumns} rows={invoices} loading={loading} emptyTitle="No invoices yet" emptyDescription="Choose a month to prepare an invoice." />
        </Card>
      ) : null}

      {tab === "profile" ? (
        <Card title="Profile and verification">
          {loading ? <LoadingSkeleton rows={4} /> : profile ? (
            <dl className="grid gap-3 sm:grid-cols-2">
              {profileItems.map(([label, value]) => <div key={label} className="rounded-xl bg-[#f7fbfc] p-4"><dt className="text-sm text-slate-500">{label}</dt><dd className="mt-1 break-all font-bold text-[#0C3D4C]">{value || "Not available"}</dd></div>)}
            </dl>
          ) : <EmptyState title="Profile unavailable" description="Your profile details could not be loaded." />}
        </Card>
      ) : null}

      <ConfirmDialog
        open={Boolean(confirmRequest)}
        title={confirmRequest === "settlement" ? "Submit settlement request?" : "Submit dispute?"}
        description={confirmRequest === "settlement"
          ? `Request a settlement of ${formatMoney(settlementAmount)}${settlementDate ? ` for ${settlementDate}` : ""}?`
          : `Raise a dispute for this transaction? Reason: ${disputeReason || "—"}`}
        confirmLabel={confirmRequest === "settlement" ? "Submit request" : "Submit dispute"}
        busy={Boolean(busy)}
        onCancel={() => !busy && setConfirmRequest("")}
        onConfirm={confirmRequest === "settlement" ? createSettlement : createDispute}
      />
    </FeaturePage>
  );
}
