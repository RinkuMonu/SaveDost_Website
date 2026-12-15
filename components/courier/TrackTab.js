"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RefreshCw, Share2 } from "lucide-react";
import api from "../../lib/api";
import { Button, Card, EmptyState, Input, StatusPill, useToast } from "../ui";
import { CourierErrorBox } from "./CourierErrorBox";
import { ClipboardCopy } from "./ClipboardCopy";

const STAGES = ["Booked", "Pickup scheduled", "Picked up", "In transit", "Out for delivery", "Delivered"];

function mapEventToStage(status) {
  const low = String(status || "").toLowerCase();
  if (low.includes("deliver") && !low.includes("out for")) return 5;
  if (low.includes("out for delivery")) return 4;
  if (low.includes("transit")) return 3;
  if (low.includes("picked up")) return 2;
  if (low.includes("pickup scheduled") || low.includes("pickup schedule")) return 1;
  if (low.includes("book") || low.includes("created") || low.includes("ordered")) return 0;
  return null;
}

function eventTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

export default function TrackTab({ active, initialAwb }) {
  const { toast } = useToast();
  const [awb, setAwb] = useState(initialAwb || "");
  const [busy, setBusy] = useState(false);
  const [tracking, setTracking] = useState(false);
  const [trackData, setTrackData] = useState(null);
  const [trackError, setTrackError] = useState("");
  const timerRef = useRef(null);

  const isDelivered = trackData ? String(trackData.status || "").toLowerCase() === "delivered" : false;

  const refreshTracking = useCallback(async () => {
    if (!awb || busy) return;
    setBusy(true);
    setTrackError("");
    try {
      const res = await api.courier.trackShipment(awb);
      const data = res?.data || {};
      const events = Array.isArray(data.events) ? data.events : Array.isArray(data.timeline) ? data.timeline : [];
      setTrackData({
        awb: data.awb || awb,
        status: data.status || "—",
        estimatedDelivery: data.estimatedDelivery || data.eta || null,
        courier: data.courier || data.courierName || "—",
        events,
      });
      setTracking(true);
      toast("Tracking updated", `AWB ${data.awb || awb} is ${data.status || "—"}`);
    } catch (error) {
      setTrackError(error?.message || "Could not fetch tracking details. Please try again.");
      toast("Tracking failed", error?.message || "Could not fetch tracking details.");
    } finally {
      setBusy(false);
    }
  }, [awb, busy, toast]);

  useEffect(() => {
    setTrackData(null);
    setTrackError("");
    setTracking(false);
  }, [awb]);

  useEffect(() => {
    if (initialAwb) {
      setAwb(initialAwb);
      refreshTracking();
    }
  }, [initialAwb, refreshTracking]);

  useEffect(() => {
    if (!active) return undefined;
    const loop = () => {
      timerRef.current = setTimeout(() => {
        if (document.visibilityState === "visible" && !isDelivered) refreshTracking();
        loop();
      }, 60000);
    };
    loop();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [active, isDelivered, refreshTracking]);

  const handleShare = async () => {
    const url = `${window.location.origin}/courier?track=${encodeURIComponent(awb)}`;
    try {
      if (navigator.share) await navigator.share({ title: `Track ${awb}`, text: "Track your SaveDost shipment", url });
      else await navigator.clipboard.writeText(url);
      toast("Tracking link copied", "Share this link to track your shipment.");
    } catch {}
  };

  const events = trackData?.events || [];
  const currentStageIndex = events.length ? mapEventToStage(events[0]?.status) : null;

  return (
    <Card className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="shrink-0 rounded-full border border-[#0C3D4C] bg-[#026381] flex items-center justify-center text-white text-xs font-bold">T</span>
        <h3 className="font-semibold text-[#0C3D4C]">Track shipment</h3>
      </div>
      {trackError && <CourierErrorBox title="Tracking failed" error={{ code: "TRACK_ERROR", message: trackError } } onRetry={refreshTracking} retryLabel="Retry" />}
      {!tracking && (
        <div className="space-y-4">
          <Input id="courier-track-awb" label="AWB number" value={awb} onChange={(e) => setAwb(e.target.value.replace(/\s/g, ""))} placeholder="Enter AWB number" />
          <div className="flex gap-2">
            <Button type="button" onClick={refreshTracking} disabled={busy || !awb.trim()} className="w-full sm:w-auto">{busy ? <RefreshCw size={16} className="animate-spin" /> : <span>Track</span>}</Button>
            <button type="button" onClick={handleShare} disabled={!awb.trim()} className="min-h-11 rounded-xl border border-[#CBD5E1] px-4 text-sm font-semibold text-[#0C3D4C] hover:bg-[#F8FAFC] disabled:opacity-50">Share</button>
          </div>
          <p className="text-xs text-[#6B7280]">Tracking refreshes automatically every 60 seconds while this tab is open.</p>
        </div>
      )}
      {tracking && trackData && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#6B7280] uppercase tracking-wider">AWB Number</p>
              <p className="font-mono font-bold text-[#0C3D4C] break-all">{trackData.awb}</p>
            </div>
            <div className="flex items-center gap-2">
              <ClipboardCopy value={trackData.awb} />
              <button type="button" onClick={handleShare} className="rounded-lg p-2 text-[#6B7280] hover:bg-[#F1F5F9] transition-colors" aria-label="Share tracking link"><Share2 size={18} /></button>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#173558]">Status</span>
            <StatusPill status={trackData.status} className="font-bold" />
            {trackData.estimatedDelivery && (
              <span className="text-sm text-[#0C3D4C]">Estimated delivery: <b>{trackData.estimatedDelivery}</b></span>
            )}
          </div>
          <div className="relative px-6">
            <div className="absolute inset-0 w-px left-1/2 -translate-x-1/2 bg-[#E2E8F0]" />
            {STAGES.map((stage, i) => {
              const event = events.find((e) => mapEventToStage(e.status) === i);
              const isCurrent = i === currentStageIndex;
              const isCompleted = currentStageIndex != null && i < currentStageIndex;
              const last = i === STAGES.length - 1;
              return (
                <div key={stage} className="relative mb-16 text-center">
                  <div className={`absolute left-1/2 -translate-x-1/2 top-0 h-8 w-8 shrink-0 rounded-full border-2 z-10 flex items-center justify-center ${isCompleted ? "bg-[#10B981] border-[#10B981] text-white" : isCurrent ? "bg-[#0C3D4C] border-[#0C3D4C] text-white animate-pulse" : "bg-[#F1F5F9] border-[#E2E8F0] text-[#9CA3AF]"}`}>
                    <span className="text-[10px] font-bold">{i + 1}</span>
                  </div>
                  <div className={`mt-2 text-sm font-medium ${isCurrent || isCompleted ? "text-[#0C3D4C] font-bold" : "text-[#6B7280]"}`}>{stage}</div>
                  {!last && <span className="absolute left-1/2 -translate-x-1/2 top-8 bottom-3 w-px bg-[#E2E8F0]" aria-hidden="true" />}
                  {event && (
                    <div className="mt-3 text-[11px] text-[#6B7280] leading-relaxed">
                      <span className="block">{eventTime(event.time)}</span>
                      {event.description && <span className="block mt-0.5">{event.description}</span>}
                      {event.location && <span className="block mt-0.5 text-[10px] text-[#9CA3AF]">{event.location}</span>}
                    </div>
                  )}
                  {!event && !isCurrent && !isCompleted && <span className="mt-3 text-[11px] text-[#9CA3AF]">Awaiting update</span>}
                </div>
              );
            })}
          </div>
          {events.length === 0 && <EmptyState title="No tracking events yet" description="Events will appear once the courier picks up your parcel." />}
        </div>
      )}
    </Card>
  );
}
