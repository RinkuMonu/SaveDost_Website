"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, Check, Clock3, RotateCw, XCircle } from "lucide-react";
import { Card, FeaturePage, StatusBadge, secondaryButtonClass } from "./PartTwoShared";
import { EmptyState, ErrorNotice, LoadingSkeleton } from "./WalletBillShared";
import { formatMoney, formatPaymentDate, mapPaymentError, paymentApi } from "./walletBillApi";

function notificationContent(notification) {
  const type = String(notification.type || "").toLowerCase();
  if (type.includes("refund")) return { label: "Refund update", icon: RotateCw, detail: "A refund has been applied to your account." };
  if (type.includes("fail")) return { label: "Payment update", icon: XCircle, detail: "A transaction could not be completed." };
  if (type.includes("success") || type.includes("paid")) return { label: "Payment update", icon: Check, detail: "A transaction was completed successfully." };
  return { label: "Account update", icon: Bell, detail: "There is a new update for your account." };
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const actionLock = useRef(false);

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await paymentApi("notifications");
      setNotifications(Array.isArray(response?.data) ? response.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadNotifications(); }, [loadNotifications]);

  const markRead = async (item) => {
    if (item.readAt || actionLock.current) return;
    actionLock.current = true;
    setBusy(item._id);
    setError("");
    try {
      const response = await paymentApi(`notifications/${encodeURIComponent(item._id)}/read`, { method: "PATCH" });
      setNotifications((current) => current.map((notification) => notification._id === item._id
        ? { ...notification, ...(response?.data || {}), readAt: response?.data?.readAt || new Date().toISOString() }
        : notification));
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const unreadCount = notifications.filter((item) => !item.readAt).length;

  return (
    <FeaturePage title="Notifications" description="Stay up to date with successful transactions, failed payments, refunds, and account updates.">
      {error ? <ErrorNotice onRetry={loadNotifications}>{error}</ErrorNotice> : null}
      <Card title="Your notifications" description={unreadCount ? `${unreadCount} unread update${unreadCount === 1 ? "" : "s"}` : "You are up to date."}>
        {loading ? <LoadingSkeleton rows={4} /> : notifications.length ? (
          <ul className="space-y-3">
            {notifications.map((item) => {
              const content = notificationContent(item);
              const Icon = content.icon;
              return (
                <li key={item._id} className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-start ${item.readAt ? "border-[#d9edf2] bg-white" : "border-sky-200 bg-sky-50/60"}`}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#026381] shadow-sm"><Icon size={18} /></span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2"><h2 className="font-bold text-[#0C3D4C]">{content.label}</h2><StatusBadge status={item.type || "pending"} />{!item.readAt ? <span className="rounded-full bg-sky-100 px-2 py-1 text-[11px] font-bold text-sky-800">New</span> : null}</div>
                    <p className="mt-1 text-sm text-slate-600">{content.detail}</p>
                    {item.amount !== undefined ? <p className="mt-1 text-sm font-bold text-[#24444f]">{formatMoney(item.amount)}</p> : null}
                    <p className="mt-2 flex items-center gap-1 text-xs text-slate-500"><Clock3 size={13} />{formatPaymentDate(item.createdAt)}</p>
                  </div>
                  {!item.readAt ? <button type="button" className={secondaryButtonClass} disabled={busy === item._id} onClick={() => markRead(item)}><Check size={15} />Mark as read</button> : null}
                </li>
              );
            })}
          </ul>
        ) : <EmptyState title="No notifications" description="Account and transaction updates will appear here." />}
        {notifications.length && unreadCount === 0 ? <p className="mt-4 text-center text-sm font-semibold text-emerald-700">All caught up.</p> : null}
      </Card>
    </FeaturePage>
  );
}
