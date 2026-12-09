"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { paymentApi } from "./walletBillApi";

export default function NotificationBell({ enabled, refreshKey }) {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let active = true;
    if (!enabled) {
      setUnreadCount(0);
      return () => { active = false; };
    }
    paymentApi("notifications")
      .then((response) => {
        if (active) {
          const items = Array.isArray(response?.data) ? response.data : [];
          setUnreadCount(items.filter((item) => !item.readAt).length);
        }
      })
      .catch(() => {
        if (active) setUnreadCount(0);
      });
    return () => { active = false; };
  }, [enabled, refreshKey]);

  if (!enabled) return null;

  return (
    <Link
      href="/notifications"
      aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications"}
      className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#0C3D4C] transition hover:bg-[#eaf6f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00a8e8]"
    >
      <Bell size={20} aria-hidden="true" />
      {unreadCount ? (
        <span className="absolute -right-0.5 -top-0.5 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[#e65757] px-1 text-[10px] font-bold text-white">
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      ) : null}
    </Link>
  );
}
