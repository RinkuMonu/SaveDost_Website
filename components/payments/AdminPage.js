"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

const adminTabs = [
  { value: "users", label: "Users" },
  { value: "transactions", label: "Transactions" },
  { value: "services", label: "Services" },
  { value: "limits", label: "Limits & commission" },
  { value: "refunds", label: "Refunds" },
  { value: "disputes", label: "Disputes" },
  { value: "reconciliation", label: "Reconciliation" },
  { value: "reports", label: "Reports" },
];

export default function AdminPage() {
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [services, setServices] = useState([]);
  const [disputes, setDisputes] = useState([]);
  const [reconciliation, setReconciliation] = useState([]);
  const [reports, setReports] = useState([]);
  const [serviceDrafts, setServiceDrafts] = useState({});
  const [disputeDrafts, setDisputeDrafts] = useState({});
  const [confirmation, setConfirmation] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const actionLock = useRef(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const profileResponse = await paymentApi("account/profile");
      if (String(profileResponse?.data?.role || "").toUpperCase() !== "ADMIN") {
        setAuthorized(false);
        setLoading(false);
        return;
      }
      setAuthorized(true);
      const [
        userResponse,
        transactionResponse,
        serviceResponse,
        disputeResponse,
        reconciliationResponse,
        reportResponse,
      ] = await Promise.all([
        paymentApi("admin/users"),
        paymentApi("admin/transactions"),
        paymentApi("admin/service-catalog"),
        paymentApi("admin/disputes"),
        paymentApi("admin/reconciliation"),
        paymentApi("admin/reports"),
      ]);
      setUsers(Array.isArray(userResponse?.data) ? userResponse.data : []);
      setTransactions(Array.isArray(transactionResponse?.data) ? transactionResponse.data : []);
      setServices(Array.isArray(serviceResponse?.data) ? serviceResponse.data : []);
      setDisputes(Array.isArray(disputeResponse?.data) ? disputeResponse.data : []);
      setReconciliation(Array.isArray(reconciliationResponse?.data) ? reconciliationResponse.data : []);
      setReports(Array.isArray(reportResponse?.data) ? reportResponse.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setAuthorized(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const withAction = async (key, operation, successMessage) => {
    if (actionLock.current) return false;
    actionLock.current = true;
    setBusy(key);
    setError("");
    setNotice("");
    try {
      await operation();
      setNotice(successMessage);
      setConfirmation(null);
      await loadData();
      return true;
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      return false;
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const saveService = async (service, updates) => {
    const saved = await withAction(
      service.key,
      () => paymentApi(`admin/service-catalog/${encodeURIComponent(service.key)}`, { method: "PATCH", body: updates }),
      "Service settings updated."
    );
    if (saved) {
      setServiceDrafts((current) => {
        const next = { ...current };
        delete next[service.key];
        return next;
      });
    }
  };

  const updateDispute = (dispute) => {
    const draft = disputeDrafts[dispute._id] || {};
    if (draft.refund) {
      setConfirmation({ kind: "dispute-refund", dispute });
      return;
    }
    withAction(
      dispute._id,
      () => paymentApi(`admin/disputes/${encodeURIComponent(dispute._id)}`, {
        method: "PATCH",
        body: { status: draft.status || dispute.status, ...(draft.text?.trim() ? { text: draft.text.trim() } : {}) },
      }),
      "Dispute updated."
    );
  };

  const confirmRefund = () => {
    if (!confirmation) return;
    if (confirmation.kind === "transaction-refund") {
      const scope = `admin-refund:${confirmation.transaction._id}`;
      return withAction(
        confirmation.transaction._id,
        async () => {
          await paymentApi(`admin/refunds/${encodeURIComponent(confirmation.transaction._id)}`, {
            method: "POST",
            body: { idempotencyKey: makeIdempotencyKey(scope) },
          });
          clearIdempotencyKey(scope);
        },
        "Refund processed."
      );
    }
    const dispute = confirmation.dispute;
    const draft = disputeDrafts[dispute._id] || {};
    const refundScope = `admin-dispute-refund:${dispute._id}`;
    return withAction(
      dispute._id,
      async () => {
        await paymentApi(`admin/disputes/${encodeURIComponent(dispute._id)}`, {
          method: "PATCH",
          body: {
            status: draft.status || dispute.status,
            ...(draft.refund ? { refund: {}, idempotencyKey: makeIdempotencyKey(refundScope) } : {}),
            ...(draft.text?.trim() ? { text: draft.text.trim() } : {}),
          },
        });
        if (draft.refund) clearIdempotencyKey(refundScope);
      },
      "Dispute updated and refund submitted."
    );
  };

  const transactionColumns = [
    { label: "Date", render: (row) => formatPaymentDate(row.createdAt) },
    { label: "Reference", render: (row) => <span className="break-all">{row.externalRef || "—"}</span> },
    { label: "Service", render: (row) => String(row.serviceType || "—").replace(/_/g, " ") },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    {
      label: "Action",
      render: (row) => row.status === "success" ? (
        <button type="button" className={secondaryButtonClass} onClick={() => setConfirmation({ kind: "transaction-refund", transaction: row })}>Review refund</button>
      ) : <span className="text-sm text-slate-500">{row.status === "refunded" ? "Refunded" : "Not eligible"}</span>,
    },
  ];

  const disputeColumns = [
    { label: "Transaction",     render: (row) => {
      const transactionId = row.transactionId?._id || row.transactionId;
      const transaction = transactions.find((item) => String(item._id) === String(transactionId));
      return <span className="break-all">{transaction?.externalRef || transactionId || "—"}</span>;
    } },
    { label: "Reason", key: "reason" },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    {
      label: "Review",
      render: (row) => {
        const draft = disputeDrafts[row._id] || {};
        return (
          <div className="min-w-60 space-y-2">
            <select aria-label="Dispute status" value={draft.status || row.status} onChange={(event) => setDisputeDrafts((current) => ({ ...current, [row._id]: { ...current[row._id], status: event.target.value } }))} className={inputClass}>
              {["open", "investigating", "resolved", "rejected"].map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
            <input aria-label="Dispute response" value={draft.text || ""} onChange={(event) => setDisputeDrafts((current) => ({ ...current, [row._id]: { ...current[row._id], text: event.target.value } }))} className={inputClass} maxLength={500} placeholder="Add a response" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(draft.refund)} onChange={(event) => setDisputeDrafts((current) => ({ ...current, [row._id]: { ...current[row._id], refund: event.target.checked } }))} />Include a refund</label>
            <button type="button" className={buttonClass} disabled={busy === row._id} onClick={() => updateDispute(row)}>Save review</button>
          </div>
        );
      },
    },
  ];

  const userColumns = [
    { label: "Name", key: "name" },
    { label: "Email", key: "email" },
    { label: "Mobile", key: "mobileNumber" },
    { label: "KYC", render: (row) => <StatusBadge status={row.kycStatus || "pending"} /> },
  ];
  const reconciliationColumns = [
    { label: "Reference", key: "externalRef" },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];
  const reportColumns = [
    { label: "Status", key: "_id" },
    { label: "Transactions", key: "count" },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
  ];

  const downloadReport = async (path, filename) => {
    try {
      await downloadAuthenticatedFile(path, filename);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    }
  };

  if (!loading && !authorized) {
    return (
      <FeaturePage title="Admin" description="Administrative controls are restricted to authorized accounts.">
        {error ? <ErrorNotice onRetry={loadData}>{error}</ErrorNotice> : null}
        <Card><EmptyState title="Access restricted" description="This area is available only to an authorized administrator." /></Card>
      </FeaturePage>
    );
  }

  return (
    <FeaturePage title="Admin" description="Manage account access, service availability, transactions, disputes, and reports.">
      {error ? <ErrorNotice onRetry={loadData}>{error}</ErrorNotice> : null}
      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}
      {loading ? <Card><LoadingSkeleton rows={5} /></Card> : (
        <>
          <Card><Tabs items={adminTabs} value={tab} onChange={setTab} /></Card>
          {tab === "users" ? <Card title="Users"><HistoryTable columns={userColumns} rows={users} loading={loading} emptyTitle="No users found" emptyDescription="User accounts will appear here." /></Card> : null}
          {tab === "transactions" ? (
            <Card title="Transactions">
              <div className="mb-4 flex justify-end"><button type="button" className={secondaryButtonClass} disabled={!transactions.length} onClick={() => downloadCsv(transactions, "admin-transactions.csv", ["externalRef", "user", "serviceType", "amount", "status", "createdAt"])}>Download CSV</button></div>
              <HistoryTable columns={transactionColumns} rows={transactions} loading={loading} emptyTitle="No transactions" emptyDescription="Transactions will appear here." />
            </Card>
          ) : null}
          {tab === "services" || tab === "limits" ? (
            <Card title={tab === "services" ? "Service availability" : "Service limits and commission"} description="Changes are saved to the service configuration.">
              {services.length ? <div className="space-y-3">
                {services.map((service) => {
                  const draft = serviceDrafts[service.key] || {};
                  return (
                    <section key={service.key} className="grid gap-3 rounded-xl border border-[#d9edf2] p-4 lg:grid-cols-[minmax(0,1.3fr)_repeat(4,minmax(100px,0.65fr))_auto] lg:items-end">
                      <div className="lg:pb-2"><p className="font-bold text-[#0C3D4C]">{service.name}</p><p className="text-xs text-slate-500">{service.key} · {service.category || "Service"}</p></div>
                      <Field label="Minimum"><input type="number" min="0" value={draft.minAmount ?? service.minAmount ?? 0} onChange={(event) => setServiceDrafts((current) => ({ ...current, [service.key]: { ...current[service.key], minAmount: event.target.value } }))} className={inputClass} /></Field>
                      <Field label="Maximum"><input type="number" min="0" value={draft.maxAmount ?? service.maxAmount ?? 0} onChange={(event) => setServiceDrafts((current) => ({ ...current, [service.key]: { ...current[service.key], maxAmount: event.target.value } }))} className={inputClass} /></Field>
                      <Field label="Commission"><input type="number" min="0" value={draft.commission ?? service.commission ?? 0} onChange={(event) => setServiceDrafts((current) => ({ ...current, [service.key]: { ...current[service.key], commission: event.target.value } }))} className={inputClass} /></Field>
                      <Field label="Commission type"><select value={draft.commissionType ?? service.commissionType ?? "fixed"} onChange={(event) => setServiceDrafts((current) => ({ ...current, [service.key]: { ...current[service.key], commissionType: event.target.value } }))} className={inputClass}><option value="fixed">Fixed</option><option value="percentage">Percentage</option></select></Field>
                      <div className="flex items-center gap-2 lg:pb-0.5">
                        {tab === "services" ? <label className="flex min-h-11 items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={draft.active ?? service.active} onChange={(event) => setServiceDrafts((current) => ({ ...current, [service.key]: { ...current[service.key], active: event.target.checked } }))} />Active</label> : null}
                        <button type="button" className={secondaryButtonClass} disabled={busy === service.key} onClick={() => {
                          const updates = tab === "services"
                            ? { active: draft.active ?? service.active }
                            : {
                                minAmount: Number(draft.minAmount ?? service.minAmount ?? 0),
                                maxAmount: Number(draft.maxAmount ?? service.maxAmount ?? 0),
                                commission: Number(draft.commission ?? service.commission ?? 0),
                                commissionType: draft.commissionType ?? service.commissionType ?? "fixed",
                              };
                          if (tab === "limits") {
                            const minAmount = Number(updates.minAmount);
                            const maxAmount = Number(updates.maxAmount);
                            const commission = Number(updates.commission);
                            if (![minAmount, maxAmount, commission].every(Number.isFinite)
                              || minAmount < 0 || maxAmount < minAmount || commission < 0
                              || (updates.commissionType === "percentage" && commission > 100)) {
                              setError("Enter valid limits and commission values before saving.");
                              return;
                            }
                          }
                          saveService(service, updates);
                        }}>Save</button>
                      </div>
                    </section>
                  );
                })}
              </div> : <EmptyState title="No service settings" description="Service settings are not available." />}
            </Card>
          ) : null}
          {tab === "refunds" ? <Card title="Refunds" description="Choose a transaction to review a refund."><HistoryTable columns={transactionColumns} rows={transactions} loading={loading} emptyTitle="No transactions" emptyDescription="There are no transactions to review." /></Card> : null}
          {tab === "disputes" ? <Card title="Dispute review"><HistoryTable columns={disputeColumns} rows={disputes} loading={loading} emptyTitle="No disputes" emptyDescription="Disputes will appear here." /></Card> : null}
          {tab === "reconciliation" ? (
            <Card title="Reconciliation">
              <div className="mb-4 flex justify-end"><button type="button" className={secondaryButtonClass} disabled={!reconciliation.length} onClick={() => downloadReport("admin/reconciliation?format=csv", "reconciliation.csv")}>Download CSV</button></div>
              <HistoryTable columns={reconciliationColumns} rows={reconciliation} loading={loading} emptyTitle="No reconciliation items" emptyDescription="No transactions need reconciliation." />
            </Card>
          ) : null}
          {tab === "reports" ? (
            <Card title="Reports">
              <div className="mb-4 flex justify-end"><button type="button" className={secondaryButtonClass} onClick={() => downloadReport("admin/reports?format=csv", "admin-report.csv")}>Download CSV</button></div>
              <HistoryTable columns={reportColumns} rows={reports} loading={loading} emptyTitle="No report data" emptyDescription="Report data will appear here." />
            </Card>
          ) : null}
        </>
      )}
      <ConfirmDialog
        open={Boolean(confirmation)}
        title="Confirm refund"
        description={confirmation?.kind === "transaction-refund"
          ? `This will credit ${formatMoney(confirmation.transaction?.totalCharged || confirmation.transaction?.amount)} to the original wallet.`
          : (() => {
              const dispute = confirmation?.dispute;
              const transactionId = dispute?.transactionId?._id || dispute?.transactionId;
              const transaction = transactions.find((item) => String(item._id) === String(transactionId));
              const amount = transaction?.totalCharged || transaction?.amount;
              return `This will credit ${amount !== undefined ? formatMoney(amount) : "the eligible transaction amount"} while updating the dispute.`;
            })()}
        confirmLabel="Confirm refund"
        busy={Boolean(busy)}
        onCancel={() => !busy && setConfirmation(null)}
        onConfirm={confirmRefund}
      />
    </FeaturePage>
  );
}
