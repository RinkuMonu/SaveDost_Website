"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { ConfirmDialog, EmptyState, ErrorNotice, LoadingSkeleton } from "./WalletBillShared";
import { clearIdempotencyKey, formatMoney, formatPaymentDate, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";
import { Card, Field, FeaturePage, inputClass, buttonClass, ServiceModeNotice, StatusBadge } from "./PartTwoShared";

export default function PayoutClaimPage() {
  const params = useParams();
  const token = String(params?.token || "");
  const [loading, setLoading] = useState(true);
  const [link, setLink] = useState(null);
  const [account, setAccount] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [claimed, setClaimed] = useState(null);
  const actionLock = useRef(false);

  const loadLink = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const response = await paymentApi(`payout-links/public/${encodeURIComponent(token)}`);
      setLink(response?.data || null);
    } catch (requestError) {
      setLink(null);
      setError(mapPaymentError(requestError));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { loadLink(); }, [loadLink]);

  const claim = async () => {
    if (actionLock.current) return;
    if (account.trim().length < 2) {
      setError("Enter the account or UPI details requested by the payout owner.");
      return;
    }
    actionLock.current = true;
    setBusy(true);
    setError("");
    try {
      const response = await paymentApi(`payout-links/${encodeURIComponent(token)}/claim-public`, {
        method: "POST",
        body: { account: account.trim(), idempotencyKey: makeIdempotencyKey(`payout-link-claim:${token}`) },
      });
      clearIdempotencyKey(`payout-link-claim:${token}`);
      setClaimed(response?.data || { amount: link?.amount });
      setConfirmOpen(false);
      setAccount("");
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy(false);
    }
  };

  const available = link?.status === "held" && new Date(link?.expiresAt).getTime() > Date.now();

  return (
    <FeaturePage title="Claim payout" description="Review the request before submitting recipient details.">
      {loading ? <Card><LoadingSkeleton rows={3} /></Card> : null}
      {!loading && error ? <ErrorNotice onRetry={loadLink}>{error}</ErrorNotice> : null}
      {!loading && link ? (
        <div className="mx-auto max-w-xl">
          {link.testOnly ? <ServiceModeNotice mode="mock" active /> : null}
          <Card title="Payout details">
            <dl className="grid gap-4 rounded-xl bg-[#f3f9fa] p-4 sm:grid-cols-2">
              <div><dt className="text-sm text-slate-500">Amount</dt><dd className="mt-1 text-xl font-extrabold text-[#0C3D4C]">{formatMoney(link.amount)}</dd></div>
              <div><dt className="text-sm text-slate-500">Status</dt><dd className="mt-1"><StatusBadge status={link.status} /></dd></div>
              <div className="sm:col-span-2"><dt className="text-sm text-slate-500">Expires</dt><dd className="mt-1 font-semibold text-[#0C3D4C]">{formatPaymentDate(link.expiresAt)}</dd></div>
            </dl>
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              Submitting this claim records the recipient details for the payout owner. It does not confirm that money has been transferred.
            </div>
            {claimed ? (
              <div role="status" className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <p className="font-bold">Claim recorded</p>
                <p className="mt-1">The payout owner can review the claim. This is not a transfer receipt.</p>
                <p className="mt-2 break-all text-xs">Reference: {claimed.externalRef || "—"}</p>
              </div>
            ) : available ? (
              <div className="mt-5 space-y-4">
                <Field label="Bank account or UPI details" hint="This request is sent securely and is not saved in browser storage.">
                  <input type="password" value={account} onChange={(event) => setAccount(event.target.value)} className={inputClass} autoComplete="off" maxLength={80} />
                </Field>
                <button type="button" onClick={() => setConfirmOpen(true)} disabled={busy} className={buttonClass}>Review claim</button>
              </div>
            ) : (
              <div className="mt-4"><EmptyState title="This payout link is not available" description="It may have expired or already been claimed. Contact the person who shared it for help." /></div>
            )}
          </Card>
        </div>
      ) : null}
      {!loading && !link && !error ? <EmptyState title="Payout link unavailable" description="The link may be invalid or expired. Ask the sender to check its status." /> : null}
      <ConfirmDialog
        open={confirmOpen}
        title="Submit claim details?"
        description={`Submit the recipient details for the ${formatMoney(link?.amount)} claim? This records a claim only; it does not send money.`}
        confirmLabel="Submit claim"
        busy={busy}
        onCancel={() => !busy && setConfirmOpen(false)}
        onConfirm={claim}
      />
    </FeaturePage>
  );
}
