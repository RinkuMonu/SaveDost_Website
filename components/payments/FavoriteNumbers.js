"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Pencil, Star, Trash2, X } from "lucide-react";
import { clearClientSession } from "../auth/sessionClient";
import { apiFetch, normalizeList, toErrorMessage } from "./rechargeShared";

export default function FavoriteNumbers({ type, number, operatorCode, circleCode, onSelect, onAuthError }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [manageId, setManageId] = useState(null);
  const [rename, setRename] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [msg, setMsg] = useState("");
  const router = useRouter();

  const localAuthError = async (err) => {
    if (err?.status === 401) {
      try { await fetch("/api/auth/logout", { method: "POST" }); } catch {}
      clearClientSession();
      router.push(`/login?returnTo=/service-payment/${type}`);
      setMsg("Please login again to save numbers");
      return true;
    }
    return false;
  };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetch("/api/recharge/favorites");
      const list = normalizeList(data, ["data.items", "data.favorites", "items", "favorites", "data"]);
      setItems((Array.isArray(list) ? list : []).filter((f) => String(f.type) === type));
    } catch (e) {
      if (await localAuthError(e)) return;
      if (!(await onAuthError?.(e))) setMsg(toErrorMessage(e?.data?.message || e?.message, "Unable to load favorites."));
    }
    finally { setLoading(false); }
  }, [type, onAuthError, router, clearClientSession]);

  useEffect(() => { load(); }, [load]);

  const exists = items.find((f) => String(f.number) === String(number));
  const toggleAdd = () => { setMsg(""); setShowAdd((s) => !s); setName(""); };
  const save = async () => {
    const n = String(name || "").trim();
    if (!n) { setMsg("Enter a short name."); return; }
    if (!number) { setMsg("Enter number first."); return; }
    if (!operatorCode) { setMsg("Select operator first."); return; }
    setSaving(true); setMsg("");
    try {
      await apiFetch("/api/recharge/favorites", { method: "POST", body: { name: n, number, type, operatorCode, circleCode: circleCode || "" } });
      setShowAdd(false); setName(""); await load();
    } catch (e) {
      if (await localAuthError(e)) return;
      const code = e?.data?.code || e?.data?.data?.code;
      if (e?.status === 400 && (code === "FAVORITE_LIMIT_REACHED" || String(e?.message).toLowerCase().includes("limit"))) setMsg("You've reached the 20 favorite limit. Remove one to add another.");
      else if (e?.status === 409 || code === "FAVORITE_DUPLICATE") setMsg("This number is already saved.");
      else setMsg(toErrorMessage(e?.data?.message || e?.message, "Unable to save favorite."));
    } finally { setSaving(false); }
  };
  const doRename = async (id) => {
    const n = String(rename || "").trim(); if (!n) return;
    try { await apiFetch(`/api/recharge/favorites/${id}`, { method: "PUT", body: { name: n } }); setManageId(null); setRename(""); await load(); }
    catch (e) { if (await localAuthError(e)) return; if (!(await onAuthError?.(e))) setMsg(toErrorMessage(e?.data?.message || e?.message, "Unable to rename.")); }
  };
  const doDelete = async (id) => {
    try { await apiFetch(`/api/recharge/favorites/${id}`, { method: "DELETE" }); setConfirmDeleteId(null); setManageId(null); await load(); }
    catch (e) { if (await localAuthError(e)) return; if (!(await onAuthError?.(e))) setMsg(toErrorMessage(e?.data?.message || e?.message, "Unable to delete.")); }
  };

  return (
    <div className="mb-2">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium text-slate-500">Saved</span>
        <button type="button" onClick={exists ? () => { setManageId(exists._id || exists.id); setConfirmDeleteId(exists._id || exists.id); } : toggleAdd} className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#026381] hover:text-[#00a8e8]">
          <Star size={12} className={exists ? "fill-[#f0b429] text-[#f0b429]" : ""} /> {exists ? "Saved" : "Save number"}
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {loading ? <div className="h-8 w-24 animate-pulse rounded-full bg-[#eef7fa]" /> : items.length === 0 ? <span className="text-[11px] text-slate-400">No saved numbers</span> : items.map((f) => {
          const id = f._id || f.id;
          return (
            <div key={id} className="shrink-0">
              <button type="button" onClick={() => onSelect?.(f)} className="rounded-full border border-[#d7ebf0] bg-[#f7fafb] px-3 py-1.5 text-[11px] font-medium text-[#0C3D4C] hover:border-[#8ecfe0] hover:bg-white">
                {f.name}: {f.number}
              </button>
              <div className="mt-1 flex justify-center gap-2">
                <button type="button" aria-label={`Rename ${f.name}`} onClick={() => { setManageId(id); setRename(f.name || ""); setConfirmDeleteId(null); }} className="text-slate-400 hover:text-[#026381]"><Pencil size={11} /></button>
                <button type="button" aria-label={`Delete ${f.name}`} onClick={() => { setManageId(id); setConfirmDeleteId(id); setRename(""); }} className="text-slate-400 hover:text-red-600"><Trash2 size={11} /></button>
              </div>
            </div>
          );
        })}
      </div>
      {showAdd && (
        <div className="mt-2 flex gap-2">
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={30} placeholder="Short name" className="h-9 min-w-0 flex-1 rounded-lg border border-[#cfe5eb] px-3 text-sm outline-none focus:border-[#00a8e8]" />
          <button type="button" disabled={saving} onClick={save} className="h-9 rounded-lg bg-[#026381] px-3 text-xs font-semibold text-white disabled:opacity-60">{saving ? <Loader2 size={14} className="animate-spin" /> : "Save"}</button>
          <button type="button" onClick={() => setShowAdd(false)} className="h-9 rounded-lg border border-[#cfe5eb] px-3 text-xs font-semibold text-slate-600"><X size={14} /></button>
        </div>
      )}
      {manageId && (
        <div className="mt-2 rounded-xl border border-[#dceef2] bg-[#f7fafb] p-3 text-sm">
          {confirmDeleteId === manageId ? (
            <div>
              <p className="text-xs text-slate-700">Delete this saved number?</p>
              <div className="mt-2 flex gap-2"><button type="button" onClick={() => doDelete(manageId)} className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white">Delete</button><button type="button" onClick={() => { setConfirmDeleteId(null); setManageId(null); }} className="rounded-lg border border-[#cfe5eb] px-3 py-1.5 text-xs font-semibold text-slate-600">Cancel</button></div>
            </div>
          ) : (
            <div className="flex gap-2"><input value={rename} onChange={(e)=>setRename(e.target.value)} maxLength={30} className="h-9 min-w-0 flex-1 rounded-lg border border-[#cfe5eb] px-3 text-sm" /><button type="button" onClick={() => doRename(manageId)} className="h-9 rounded-lg bg-[#026381] px-3 text-xs font-semibold text-white">Rename</button><button type="button" onClick={() => setManageId(null)} className="h-9 rounded-lg border border-[#cfe5eb] px-3 text-xs font-semibold text-slate-600">Cancel</button></div>
          )}
        </div>
      )}
      {msg ? <p className="mt-1 text-[11px] text-red-600">{msg}</p> : null}
    </div>
  );
}
