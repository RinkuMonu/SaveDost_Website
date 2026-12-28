
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Bell,
  Check,
  Clock3,
  RotateCw,
  XCircle,
  Wallet,
  CreditCard,
  CircleCheck,
  RefreshCw,
  ShieldCheck,
  BellRing,
  Inbox,
  CheckCheck,
  ArrowUpRight,
  LockKeyhole,
  ReceiptText,
  Sparkles,
} from "lucide-react";

import {
  Card,
  FeaturePage,
  StatusBadge,
  secondaryButtonClass,
} from "./PartTwoShared";

import {
  ErrorNotice,
  LoadingSkeleton,
} from "./WalletBillShared";

import {
  formatMoney,
  formatPaymentDate,
  mapPaymentError,
  paymentApi,
} from "./walletBillApi";

const images = {
  hero: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85",
  payments: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=85",
  refunds: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=600&q=85",
  security: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=600&q=85",
  account: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=600&q=85",
};

function getNotificationInfo(notification) {
  const type = String(notification.type || "").toLowerCase();

  if (type.includes("refund")) {
    return {
      label: "Refund Update",
      category: "refunds",
      description: "Your refund transaction has been updated.",
      icon: RefreshCw,
      color: "text-violet-700",
      bg: "bg-violet-50",
      border: "border-violet-200",
    };
  }

  if (type.includes("fail")) {
    return {
      label: "Payment Failed",
      category: "payments",
      description: "Your transaction could not be completed.",
      icon: XCircle,
      color: "text-rose-700",
      bg: "bg-rose-50",
      border: "border-rose-200",
    };
  }

  if (type.includes("success") || type.includes("paid")) {
    return {
      label: "Payment Successful",
      category: "payments",
      description: "Your transaction was completed successfully.",
      icon: CircleCheck,
      color: "text-emerald-700",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
    };
  }

  if (type.includes("security") || type.includes("login")) {
    return {
      label: "Security Update",
      category: "account",
      description: "There is an important security update for your account.",
      icon: LockKeyhole,
      color: "text-amber-700",
      bg: "bg-amber-50",
      border: "border-amber-200",
    };
  }

  return {
    label: "Account Update",
    category: "account",
    description: "There is a new update for your account.",
    icon: Bell,
    color: "text-sky-700",
    bg: "bg-sky-50",
    border: "border-sky-200",
  };
}

const filters = [
  { id: "all", label: "All Updates" },
  { id: "unread", label: "Unread" },
  { id: "payments", label: "Payments" },
  { id: "refunds", label: "Refunds" },
  { id: "account", label: "Account" },
];

function SummaryCard({ title, value, icon: Icon, color, bg, note }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold text-[#123B49]">{value}</p>
          <p className="mt-1 text-xs text-slate-500">{note}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${bg} ${color}`}>
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

function CategoryCard({ image, title, description, count, onClick, active }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group overflow-hidden rounded-2xl border bg-white text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg ${active
          ? "border-[#087C91] ring-2 ring-[#087C91]/15"
          : "border-slate-200 hover:border-slate-300"
        }`}
    >
      <div className="relative h-32 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#123B49]">
          {count} updates
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-[#123B49]">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
    </button>
  );
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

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

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markRead = async (item) => {
    if (item.readAt || actionLock.current) return;

    actionLock.current = true;
    setBusy(item._id);
    setError("");

    try {
      const response = await paymentApi(
        `notifications/${encodeURIComponent(item._id)}/read`,
        { method: "PATCH" }
      );

      setNotifications((current) =>
        current.map((notification) =>
          notification._id === item._id
            ? {
              ...notification,
              ...(response?.data || {}),
              readAt: response?.data?.readAt || new Date().toISOString(),
            }
            : notification
        )
      );
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const unreadCount = notifications.filter((item) => !item.readAt).length;

  const paymentCount = notifications.filter(
    (item) => getNotificationInfo(item).category === "payments"
  ).length;

  const refundCount = notifications.filter(
    (item) => getNotificationInfo(item).category === "refunds"
  ).length;

  const accountCount = notifications.filter(
    (item) => getNotificationInfo(item).category === "account"
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const info = getNotificationInfo(item);

      if (activeFilter === "unread") return !item.readAt;
      if (activeFilter === "payments") return info.category === "payments";
      if (activeFilter === "refunds") return info.category === "refunds";
      if (activeFilter === "account") return info.category === "account";

      return true;
    });
  }, [notifications, activeFilter]);

  return (
    <FeaturePage
      title="Notifications"
      description="Stay connected with every important payment, refund and account update."
    >
      <div className="space-y-7">

        {/* Hero banner */}
        <section className="relative isolate min-h-[270px] overflow-hidden rounded-3xl bg-[#073B4C] shadow-lg">
          <img
            src={images.hero}
            alt="Financial planning and payment management"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#062F40]/95 via-[#06465A]/85 to-[#07566A]/45" />

          <div className="relative flex min-h-[270px] flex-col justify-center p-6 text-white sm:p-9 lg:max-w-3xl">
            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide">
              <BellRing size={15} />
              FINUNIQUE NOTIFICATION CENTER
            </span>

            <h2 className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
              Every Important Update, Right Here.
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-sky-100 sm:text-base">
              Stay informed about your financial activities. Track payments,
              refunds and account updates from one convenient place.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#07566A]">
                <Inbox size={17} />
                {unreadCount} unread updates
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-medium text-white">
                <ShieldCheck size={17} />
                Account activity
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-[#123B49]">Activity Overview</h2>
            <p className="mt-1 text-sm text-slate-500">
              A quick look at your notification activity.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryCard
              title="Total Notifications"
              value={notifications.length}
              icon={Bell}
              color="text-sky-700"
              bg="bg-sky-50"
              note="All received updates"
            />
            <SummaryCard
              title="Unread Notifications"
              value={unreadCount}
              icon={Inbox}
              color="text-amber-700"
              bg="bg-amber-50"
              note="Waiting for your attention"
            />
            <SummaryCard
              title="Payment Updates"
              value={paymentCount}
              icon={CreditCard}
              color="text-emerald-700"
              bg="bg-emerald-50"
              note="Payment activity"
            />
            <SummaryCard
              title="Refund Updates"
              value={refundCount}
              icon={RefreshCw}
              color="text-violet-700"
              bg="bg-violet-50"
              note="Refund activity"
            />
          </div>
        </section>

        {/* Image category cards */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-[#123B49]">Explore Updates</h2>
            <p className="mt-1 text-sm text-slate-500">
              Quickly find the updates that matter to you.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <CategoryCard
              image={images.payments}
              title="Payments"
              description="Successful and failed transaction updates."
              count={paymentCount}
              active={activeFilter === "payments"}
              onClick={() => setActiveFilter("payments")}
            />
            <CategoryCard
              image={images.refunds}
              title="Refunds"
              description="Stay informed about your refund activity."
              count={refundCount}
              active={activeFilter === "refunds"}
              onClick={() => setActiveFilter("refunds")}
            />
            <CategoryCard
              image={images.security}
              title="Account Security"
              description="Important account and security updates."
              count={accountCount}
              active={activeFilter === "account"}
              onClick={() => setActiveFilter("account")}
            />
            <CategoryCard
              image={images.account}
              title="All Notifications"
              description="See all your latest account activities."
              count={notifications.length}
              active={activeFilter === "all"}
              onClick={() => setActiveFilter("all")}
            />
          </div>
        </section>

        {/* Notifications */}
        <Card
          title="Your Notifications"
          description="Manage your latest payment and account activities."
        >
          <div className="space-y-5">

            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-bold text-[#123B49]">
                  Recent Activity
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {filteredNotifications.length} notification
                  {filteredNotifications.length === 1 ? "" : "s"} found
                </p>
              </div>

              <button
                type="button"
                onClick={loadNotifications}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#164B5B] transition hover:border-[#087C91] hover:bg-sky-50 disabled:opacity-50"
              >
                <RotateCw size={15} className={loading ? "animate-spin" : ""} />
                Refresh Notifications
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {filters.map((filter) => {
                const active = activeFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${active
                        ? "bg-[#07566A] text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:bg-sky-50"
                      }`}
                  >
                    {filter.label}
                    {filter.id === "unread" && unreadCount > 0 && (
                      <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {error ? (
              <ErrorNotice onRetry={loadNotifications}>{error}</ErrorNotice>
            ) : null}

            {loading ? (
              <LoadingSkeleton rows={4} />
            ) : filteredNotifications.length ? (
              <ul className="space-y-3">
                {filteredNotifications.map((item) => {
                  const content = getNotificationInfo(item);
                  const Icon = content.icon;
                  const isUnread = !item.readAt;

                  return (
                    <li
                      key={item._id}
                      className={`group relative overflow-hidden rounded-2xl border p-4 transition duration-200 sm:p-5 ${isUnread
                          ? "border-sky-200 bg-sky-50/60 hover:border-sky-300 hover:shadow-sm"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                        }`}
                    >
                      {isUnread && (
                        <span className="absolute bottom-0 left-0 top-0 w-1 bg-[#0786A0]" />
                      )}

                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${content.bg} ${content.color}`}>
                          <Icon size={23} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-bold text-[#123B49]">
                              {item.title || content.label}
                            </h4>
                            <StatusBadge status={item.type || "pending"} />
                            {isUnread && (
                              <span className="rounded-full bg-sky-100 px-2.5 py-1 text-[10px] font-bold uppercase text-sky-800">
                                New
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            {item.message || item.description || content.description}
                          </p>

                          {item.amount !== undefined && (
                            <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-100 bg-white px-3 py-2">
                              <Wallet size={15} className="text-[#087C91]" />
                              <span className="text-sm font-bold text-[#24444F]">
                                {formatMoney(item.amount)}
                              </span>
                            </div>
                          )}

                          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock3 size={14} />
                              {formatPaymentDate(item.createdAt)}
                            </span>
                            {!isUnread && (
                              <span className="inline-flex items-center gap-1 text-emerald-700">
                                <CheckCheck size={13} />
                                Read
                              </span>
                            )}
                          </div>
                        </div>

                        {isUnread && (
                          <div className="shrink-0 sm:pt-1">
                            <button
                              type="button"
                              className={`${secondaryButtonClass} inline-flex items-center justify-center gap-2`}
                              disabled={busy === item._id}
                              onClick={() => markRead(item)}
                            >
                              {busy === item._id ? (
                                <RotateCw size={15} className="animate-spin" />
                              ) : (
                                <Check size={15} />
                              )}
                              {busy === item._id ? "Updating..." : "Mark as Read"}
                            </button>
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-dashed border-slate-200 bg-slate-50">
                <div className="grid items-center gap-5 p-6 sm:grid-cols-[150px_1fr] sm:p-8">
                  <img
                    src={images.account}
                    alt="Account notification center"
                    className="h-32 w-full rounded-xl object-cover sm:h-28"
                    loading="lazy"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <Inbox size={21} className="text-[#087C91]" />
                      <h3 className="text-lg font-bold text-[#123B49]">
                        {activeFilter === "unread"
                          ? "You're all caught up!"
                          : "No notifications found"}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {activeFilter === "unread"
                        ? "You have no unread notifications at the moment. New updates will appear here."
                        : "There are no notifications in this category right now. Check back when you receive a new update."}
                    </p>
                    {activeFilter !== "all" && (
                      <button
                        type="button"
                        onClick={() => setActiveFilter("all")}
                        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#07566A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#064353]"
                      >
                        View All Notifications
                        <ArrowUpRight size={15} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {!loading && notifications.length > 0 && unreadCount === 0 && activeFilter === "all" && (
              <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                <ShieldCheck size={18} />
                All notifications have been read.
              </div>
            )}
          </div>
        </Card>

        {/* Helpful information section */}
        <section className="grid gap-4 md:grid-cols-2">
          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
              <ReceiptText size={22} />
            </div>
            <div>
              <h3 className="font-bold text-[#123B49]">Stay Updated on Payments</h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Check transaction updates and review payment notifications whenever you need them.
              </p>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h3 className="font-bold text-[#123B49]">Keep Your Account Informed</h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Review important account updates and stay aware of activity related to your account.
              </p>
            </div>
          </div>
        </section>
      </div>
    </FeaturePage>
  );
}
