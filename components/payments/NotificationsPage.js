"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import ScrollReveal from "../ScrollReveal";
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
  ArrowRight,
  LockKeyhole,
  ReceiptText,
  Sparkles,
  Smartphone,
  Mail,
  MessageSquareText,
  Globe2,
  FileCheck2,
  Layers,
  Headphones,
} from "lucide-react";

import {
  Card,
  FeaturePage,
  StatusBadge,
  secondaryButtonClass,
} from "./PartTwoShared";

import { ErrorNotice, LoadingSkeleton } from "./WalletBillShared";

import {
  formatMoney,
  formatPaymentDate,
  mapPaymentError,
  paymentApi,
} from "./walletBillApi";

const images = {
  hero: "/expense-cards/ec-security.jpg",
  payments: "/account-hub/group-retailers-partners.jpg",
  refunds: "/payouts/payroll-planning.jpg",
  security: "/account-hub/account-compliance.jpg",
  account: "/account-hub/hero-account-overview.jpg",
  empty: "/account-hub/tab-invoices-tax.jpg",
  channels: "/bank-transfer/digital-banking.jpg",
  protection: "/account-hub/tab-disputes-support.jpg",
  digests: "/bank-transfer/business-finance.jpg",
  travel: "/expense-cards/ec-travel.jpg",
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

const deliveryChannels = [
  {
    icon: Smartphone,
    title: "Live In-App Feed",
    text: "Track payment confirmations, refunds, and pending actions the moment you sign in.",
  },
  {
    icon: Mail,
    title: "Registered Email Alerts",
    text: "Receive clean confirmation records and important account notices in your inbox.",
  },
  {
    icon: MessageSquareText,
    title: "Priority SMS Prompts",
    text: "Stay informed about urgent sign-ins or critical payment events away from your desk.",
  },
];

const protectionPoints = [
  [
    "Instant Unfamiliar Login Warnings",
    "Get notified immediately if your account is accessed from a new browser or device.",
  ],
  [
    "Zero OTP or PIN Requests",
    "Official finUnique alerts never ask you to share your OTP, UPI PIN, or password.",
  ],
  [
    "Guided Support Verification",
    "Always cross-check suspicious updates directly inside your dashboard before taking action.",
  ],
];

const digestStats = [
  {
    label: "Settlements",
    value: "Timestamped",
    detail: "Pair every batch payout update with its UTR trail.",
  },
  {
    label: "Exceptions",
    value: "Flagged Early",
    detail: "Spot failed transfers before end-of-day reconciliation.",
  },
  {
    label: "Audit Logs",
    value: "Organized",
    detail: "Keep clean reference trails for smooth reporting.",
  },
];

function SummaryCard({ title, value, icon: Icon, color, bg, note }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#087C91]/40 hover:shadow-xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold text-[#123B49]">{value}</p>
          <p className="mt-1 text-xs text-slate-500">{note}</p>
        </div>
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${bg} ${color}`}
        >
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
      className={`group overflow-hidden rounded-2xl border bg-white text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
        active
          ? "border-[#087C91] ring-2 ring-[#087C91]/15"
          : "border-slate-200 hover:border-[#087C91]/40"
      }`}
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#123B49] shadow-sm transition-transform duration-300 group-hover:translate-x-0.5">
          {count} updates
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-[#123B49] transition-colors group-hover:text-[#07566A]">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
    </button>
  );
}

function PhotoShowcase({ src, alt, badge, caption }) {
  return (
    <figure className="group overflow-hidden rounded-3xl border border-[#d6e8ec] bg-white shadow-[0_18px_45px_rgba(7,59,76,0.10)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#eef8fa]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        {badge ? (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#0C3D4C] shadow-md backdrop-blur">
            <Sparkles size={13} className="text-[#65ae31]" />
            {badge}
          </span>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="border-t border-[#e2eff2] px-5 py-3 text-xs leading-5 text-slate-500">
          {caption}
        </figcaption>
      ) : null}
    </figure>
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
      <div className="space-y-8">
        {/* Hero banner */}
        <section className="group relative isolate min-h-[280px] overflow-hidden rounded-3xl bg-[#073B4C] shadow-lg">
          <img
            src={images.hero}
            alt="Secure digital payment counter and alert management"
            className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#062F40]/95 via-[#06465A]/85 to-[#07566A]/45" />

          <div className="relative flex min-h-[280px] flex-col justify-center p-6 text-white sm:p-9 lg:max-w-3xl">
            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide backdrop-blur">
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
              <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#07566A] transition-transform duration-300 hover:-translate-y-0.5">
                <Inbox size={17} />
                {unreadCount} unread updates
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/20">
                <ShieldCheck size={17} />
                Account activity
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-[#123B49]">
              Activity Overview
            </h2>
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

        {/* Real image category cards */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-[#123B49]">
              Explore Updates
            </h2>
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

        {/* Notifications Feed */}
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
                <RotateCw
                  size={15}
                  className={loading ? "animate-spin" : ""}
                />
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
                    className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      active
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
                      className={`group relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${
                        isUnread
                          ? "border-sky-200 bg-sky-50/60 hover:border-sky-300"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      {isUnread && (
                        <span className="absolute bottom-0 left-0 top-0 w-1 bg-[#0786A0]" />
                      )}

                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${content.bg} ${content.color}`}
                        >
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
                            {item.message ||
                              item.description ||
                              content.description}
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
                                <RotateCw
                                  size={15}
                                  className="animate-spin"
                                />
                              ) : (
                                <Check size={15} />
                              )}
                              {busy === item._id
                                ? "Updating..."
                                : "Mark as Read"}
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
                <div className="grid items-center gap-5 p-6 sm:grid-cols-[160px_1fr] sm:p-8">
                  <div className="group overflow-hidden rounded-xl">
                    <img
                      src={images.empty}
                      alt="Invoices and notification activity records"
                      className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-28"
                      loading="lazy"
                    />
                  </div>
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

            {!loading &&
              notifications.length > 0 &&
              unreadCount === 0 &&
              activeFilter === "all" && (
                <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                  <ShieldCheck size={18} />
                  All notifications have been read.
                </div>
              )}
          </div>
        </Card>

        {/* NEW PAGE SECTION 1: Multi-Channel Alert Delivery */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#dcebed] bg-[linear-gradient(135deg,#f4fbfc_0%,#ffffff_55%,#f4faee_100%)] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <ScrollReveal direction="left" className="order-2 lg:order-1">
            <PhotoShowcase
              src={images.channels}
              alt="Reviewing real-time mobile payment notifications beside laptop"
              badge="Multi-Channel"
              caption="Stay synced across web dashboard, email summaries, and mobile alerts."
            />
          </ScrollReveal>

          <ScrollReveal direction="right" className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e5f4db] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#46871b]">
              <Layers size={15} />
              Connected Channels
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#082f3b] sm:text-4xl">
              Alerts Delivered Where You Work Best
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Keep every critical update within reach—whether you are managing
              counter operations on a desktop or reviewing approvals on your
              phone.
            </p>

            <div className="mt-6 space-y-3.5">
              {deliveryChannels.map(({ icon: Icon, title, text }, idx) => (
                <ScrollReveal key={title} delay={idx * 0.08}>
                  <div className="group flex items-start gap-4 rounded-2xl border border-[#dcebed] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#087C91]/40 hover:shadow-md">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eef8fa] text-[#026381] transition-transform duration-300 group-hover:scale-110">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="font-bold text-[#082f3b]">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {text}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* NEW PAGE SECTION 2: Real-Time Fraud & Sign-In Protection */}
        <section className="grid items-center gap-8 rounded-3xl bg-[linear-gradient(135deg,#082d38_0%,#0C3D4C_60%,#115165_100%)] p-6 text-white shadow-lg sm:p-10 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <ShieldCheck size={15} />
              Account Security
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Act Fast on Every Security &amp; Login Alert
            </h2>
            <p className="mt-4 text-sm leading-7 text-cyan-50/85 sm:text-base">
              Timely awareness keeps your account safe. Review security flags
              immediately and verify suspicious messages directly inside the
              official portal.
            </p>

            <div className="mt-6 space-y-3.5">
              {protectionPoints.map(([title, desc], idx) => (
                <ScrollReveal key={title} delay={idx * 0.08}>
                  <div className="rounded-2xl border border-white/12 bg-white/[0.07] p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.12]">
                    <h3 className="font-bold text-emerald-300">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-cyan-50/80">
                      {desc}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <PhotoShowcase
              src={images.protection}
              alt="Support and security team reviewing live account alerts"
              badge="Protected Access"
              caption="Dedicated support teams help verify unfamiliar activity rapidly."
            />
          </ScrollReveal>
        </section>

        {/* NEW PAGE SECTION 3: Daily Settlement Digests & Audit Logs */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#dcebed] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <ScrollReveal direction="left" className="order-2 lg:order-1">
            <PhotoShowcase
              src={images.digests}
              alt="Finance specialist organizing audit binders and settlement digests"
              badge="Audit Ready"
              caption="Clean chronological alert logs simplify daily closing and dispute reviews."
            />
          </ScrollReveal>

          <ScrollReveal direction="right" className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
              <FileCheck2 size={15} />
              Daily Digests
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#082f3b] sm:text-4xl">
              Clear Reconciliation Trails for Every Closing Day
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Match payout confirmations, failed transactions, and refund
              notices directly against your wallet statements without manual
              guesswork.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {digestStats.map(({ label, value, detail }, i) => (
                <ScrollReveal key={label} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-[#dcebed] bg-[#f8fbfc] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#087C91]/40 hover:shadow-md">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#026381]">
                      {label}
                    </p>
                    <p className="mt-1.5 text-lg font-extrabold text-[#082f3b]">
                      {value}
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-slate-600">
                      {detail}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* NEW PAGE SECTION 4: Stay Connected Anywhere You Travel */}
        <section className="grid items-center gap-8 rounded-3xl border border-[#dcebed] bg-[linear-gradient(135deg,#eef8fa_0%,#ffffff_55%,#f2f9ed_100%)] p-6 shadow-sm sm:p-10 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f4f7] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026381]">
              <Globe2 size={15} />
              Anywhere Visibility
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#082f3b] sm:text-4xl">
              Real-Time Updates Even When You Are On The Move
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Whether traveling between branches or managing remote teams, stay
              instantly informed about high-value settlements, account logins,
              and pending approvals.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#07566A] px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0C3D4C]"
              >
                <Headphones size={16} />
                Contact Support
                <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <PhotoShowcase
              src={images.travel}
              alt="Busy modern airport concourse representing notifications anywhere"
              badge="Always On"
              caption="Reliable status alerts follow your workflow wherever business takes you."
            />
          </ScrollReveal>
        </section>

        {/* Helpful information section */}
        <section className="grid gap-4 md:grid-cols-2">
          <div className="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#087C91]/40 hover:shadow-lg">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 transition-transform duration-300 group-hover:scale-110">
              <ReceiptText size={22} />
            </div>
            <div>
              <h3 className="font-bold text-[#123B49]">
                Stay Updated on Payments
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Check transaction updates and review payment notifications
                whenever you need them.
              </p>
            </div>
          </div>

          <div className="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#087C91]/40 hover:shadow-lg">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-transform duration-300 group-hover:scale-110">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h3 className="font-bold text-[#123B49]">
                Keep Your Account Informed
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Review important account updates and stay aware of activity
                related to your account.
              </p>
            </div>
          </div>
        </section>
      </div>
    </FeaturePage>
  );
}
