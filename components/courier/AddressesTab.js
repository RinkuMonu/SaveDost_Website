"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import api from "../../lib/api";
import { Badge, Button, Card, ConfirmDialog, EmptyState, Skeleton, useToast } from "../ui";
import { AddressForm } from "./AddressForm";
import { CourierErrorBox } from "./CourierErrorBox";

function maskPhone(value) {
  const s = String(value || "");
  return s.length <= 4 ? s : `XXXXXX${s.slice(-4)}`;
}

const EMPTY_ERRORS = {};

export default function AddressesTab() {
  const { toast } = useToast();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState(null);
  const [formBusy, setFormBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.courier.getAddresses();
      const list = Array.isArray(res?.data) ? res.data : [];
      setAddresses(list);
    } catch (error) {
      setAddresses([]);
      if (!error.status && !error.code) {
        setError({ code: "LOAD_ERROR", message: "Could not reach the server. Check your connection and try again.", data: {} });
      } else {
        setError(error);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleAdd = async (form) => {
    setFormBusy(true);
    try {
      await api.courier.createAddress(form);
      setEditForm(null);
      setNotice("Address saved.");
      toast("Address saved", "Your address has been added.");
      await load();
    } catch (error) {
      toast("Failed to save address", error?.message || "Please try again.");
      throw error;
    } finally {
      setFormBusy(false);
    }
  };

  const handleUpdate = async (form) => {
    const id = editingId;
    if (!id) return;
    setFormBusy(true);
    try {
      await api.courier.updateAddress(id, form);
      setEditingId(null);
      setEditForm(null);
      setNotice("Address updated.");
      toast("Address updated", "Your address has been updated.");
      await load();
    } catch (error) {
      toast("Failed to update address", error?.message || "Please try again.");
      throw error;
    } finally {
      setFormBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!dialog) return;
    try {
      await api.courier.deleteAddress(dialog);
      setDialog(null);
      setNotice("Address deleted.");
      toast("Address deleted", "The address has been removed.");
      await load();
    } catch {
      setDialog(null);
      toast("Failed to delete address", "Please try again.");
    }
  };

  const handleSetDefault = async (id) => {
    try {
      await api.courier.updateAddress(id, { isDefault: true });
      setNotice("Default address updated.");
      toast("Default address updated", "Your default address has been changed.");
      await load();
    } catch (error) {
      toast("Failed to update default address", error?.message || "Please try again.");
      throw error;
    }
  };

  return (
    <Card className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Plus className="shrink-0 text-[#0C3D4C]" size={20} />
          <h3 className="font-semibold text-[#0C3D4C]">Saved addresses</h3>
        </div>
        <Button onClick={() => setEditForm({ name: "", phone: "", addressLine1: "", addressLine2: "", landmark: "", pincode: "", city: "", state: "", saveAddress: true })} className="text-xs px-3 py-1.5">Add address</Button>
      </div>
      {error && <CourierErrorBox title="Unable to load addresses" error={error} onRetry={() => load()} retryLabel="Try again" />}
      {loading && !addresses.length ? <div className="space-y-3">{[1, 2].map((i) => <Skeleton key={i} width="100%" height="80" rounded="xl" />)}</div> : null}
      {addresses.length === 0 && !loading && <EmptyState title="No saved addresses" description="Add an address to speed up future bookings." icon={<Plus className="text-[#0C3D4C]" size={22} />} />}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {addresses.map((address, idx) => {
          const id = address.id || address._id;
          const editing = editingId === id;
          return (
            <Card key={`address-${id || idx}`} padded={false} className={`rounded-xl border p-4 ${editing ? "border-[#0C3D4C] bg-[#f0fafb]" : "border-[#E2E8F0] hover:border-[#026381] transition-colors"}`}>
              {editing ? (
                <AddressForm value={address} busy={formBusy} onSave={handleUpdate} onCancel={() => { setEditingId(null); setEditForm(null); }} mode="edit" errors={EMPTY_ERRORS} />
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-[#173558]">{address.name || "Unnamed address"}</p>
                      <p className="text-xs text-[#6B7280] font-mono">{maskPhone(address.phone)}</p>
                    </div>
                    {address.isDefault && <Badge variant="success" className="text-[10px] px-2">Default</Badge>}
                  </div>
                  <p className="text-sm text-slate-600 break-words">{[address.addressLine1, address.addressLine2, address.landmark].filter(Boolean).join(", ") || "—"}</p>
                  <p className="text-xs font-mono text-slate-600">{[address.pincode, address.city, address.state].filter(Boolean).join(", ") || "—"}</p>
                  <div className="mt-3 flex gap-2">
                    <button type="button" onClick={() => { setEditingId(id); setEditForm({ ...address }); }} className="flex-1 min-h-9 rounded-xl border border-[#0C3D4C] text-[11px] font-bold text-[#0C3D4C] bg-[#f0fafb]">Edit</button>
                    <button type="button" onClick={() => !address.isDefault && handleSetDefault(id)} disabled={address.isDefault} className="min-h-9 rounded-xl border border-[#CBD5E1] px-3 text-[11px] font-semibold text-[#0C3D4C] disabled:opacity-40 hover:bg-[#F8FAFC]">{address.isDefault ? "Default" : "Set default"}</button>
                    <button type="button" onClick={() => setDialog(id)} className="min-h-9 rounded-xl border border-[#CBD5E1] px-3 text-[11px] font-semibold text-[#DC2626] hover:bg-[#FEF2F2]"><Trash2 size={14} className="mr-1" />Delete</button>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
      {editForm && !editingId && (
        <div className="mt-4 pt-4 border-t border-[#F1F5F9]">
          <AddressForm value={editForm} busy={formBusy} onSave={handleAdd} onCancel={() => setEditForm(null)} mode="add" errors={EMPTY_ERRORS} />
        </div>
      )}
      {notice && <div className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#ECFDF5] p-3 text-sm text-[#10B981]">{notice}</div>}
      {dialog && (
        <ConfirmDialog open title="Delete address?" description="This address will be removed from your saved addresses." confirmLabel="Delete" cancelLabel="No, keep it" onConfirm={handleDelete} onCancel={() => setDialog(null)} />
      )}
    </Card>
  );
}
