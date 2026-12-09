"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Pencil, Plus, Search, Trash2, UserRoundCheck } from "lucide-react";
import { paymentApi, mapPaymentError } from "./walletBillApi";
import { Card, Field, FeaturePage, inputClass, buttonClass, secondaryButtonClass, StatusBadge, maskValue } from "./PartTwoShared";
import { ConfirmDialog, EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { useServiceMode } from "./useServiceMode";

const emptyForm = {
  name: "",
  type: "bank_account",
  category: "",
  account: "",
  ifsc: "",
  upi: "",
  mobile: "",
  notes: "",
};

function contactAccount(contact) {
  if (contact.type === "upi") return contact.upi || contact.account;
  if (contact.type === "mobile") return contact.mobile || contact.account;
  return contact.account;
}

export default function ContactBookPage() {
  const { config, loading: modeLoading, error: modeError } = useServiceMode();
  const active = config?.services?.contact_book?.active;
  const canEdit = active === true;
  const [contacts, setContacts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");
  const [saving, setSaving] = useState(false);
  const [verifyNames, setVerifyNames] = useState({});
  const [verifyResults, setVerifyResults] = useState({});
  const [busyContact, setBusyContact] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const actionLock = useRef(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const query = new URLSearchParams();
      if (search.trim()) query.set("search", search.trim());
      if (categoryFilter) query.set("category", categoryFilter);
      const [contactResponse, categoryResponse] = await Promise.all([
        paymentApi(`contacts?${query.toString()}`),
        paymentApi("contacts/categories"),
      ]);
      setContacts(Array.isArray(contactResponse?.data) ? contactResponse.data : []);
      setCategories(Array.isArray(categoryResponse?.data) ? categoryResponse.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setContacts([]);
    } finally {
      setLoading(false);
    }
  }, [search, categoryFilter]);

  useEffect(() => {
    const timer = window.setTimeout(load, 220);
    return () => window.clearTimeout(timer);
  }, [load]);

  const startNew = () => {
    setEditingId("");
    setForm(emptyForm);
    setFormError("");
    setNotice("");
  };

  const startEdit = (contact) => {
    setEditingId(contact._id);
    setForm({
      name: contact.name || "",
      type: contact.type || "bank_account",
      category: contact.category || "",
      account: contact.type === "bank_account" ? contact.account || "" : "",
      ifsc: contact.ifsc || "",
      upi: contact.type === "upi" ? contact.upi || contact.account || "" : "",
      mobile: contact.type === "mobile" ? contact.mobile || contact.account || "" : contact.mobile || "",
      notes: contact.notes || "",
    });
    setFormError("");
    setNotice("");
  };

  const saveContact = async (event) => {
    event.preventDefault();
    if (actionLock.current) return;
    const account = form.type === "upi" ? form.upi.trim() : form.type === "mobile" ? form.mobile.trim() : form.account.trim();
    if (!form.name.trim() || !account || (form.type === "bank_account" && !form.ifsc.trim())) {
      setFormError("Add a name and the required account details.");
      return;
    }
    actionLock.current = true;
    setSaving(true);
    setFormError("");
    setNotice("");
    try {
      const body = {
        ...form,
        name: form.name.trim(),
        category: form.category.trim() || "Other",
        account,
        ifsc: form.type === "bank_account" ? form.ifsc.trim().toUpperCase() : "",
        upi: form.type === "upi" ? account : "",
        mobile: form.type === "mobile" ? account : form.mobile.trim(),
      };
      if (editingId) {
        await paymentApi(`contacts/${encodeURIComponent(editingId)}`, { method: "PUT", body });
      } else {
        await paymentApi("contacts", { method: "POST", body });
      }
      setNotice(editingId ? "Contact updated." : "Contact added.");
      setForm(emptyForm);
      setEditingId("");
      await load();
    } catch (requestError) {
      setFormError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setSaving(false);
    }
  };

  const deleteContact = async () => {
    if (!deleteTarget || actionLock.current) return;
    actionLock.current = true;
    setBusyContact(deleteTarget._id);
    setError("");
    try {
      await paymentApi(`contacts/${encodeURIComponent(deleteTarget._id)}`, { method: "DELETE" });
      setDeleteTarget(null);
      if (editingId === deleteTarget._id) startNew();
      setNotice("Contact removed.");
      await load();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusyContact("");
    }
  };

  const verifyContact = async (contact) => {
    if (actionLock.current) return;
    const name = String(verifyNames[contact._id] || "").trim();
    if (!name) {
      setVerifyResults((current) => ({ ...current, [contact._id]: "Enter the name shown by the bank or account holder." }));
      return;
    }
    actionLock.current = true;
    setBusyContact(contact._id);
    setVerifyResults((current) => ({ ...current, [contact._id]: "" }));
    try {
      const result = await paymentApi(`contacts/${encodeURIComponent(contact._id)}/verify`, {
        method: "POST",
        body: { account: contactAccount(contact), name },
      });
      setVerifyResults((current) => ({
        ...current,
        [contact._id]: result?.data?.verified ? "Name matches." : "Name does not match.",
      }));
      await load();
    } catch (requestError) {
      setVerifyResults((current) => ({ ...current, [contact._id]: mapPaymentError(requestError) }));
    } finally {
      actionLock.current = false;
      setBusyContact("");
    }
  };

  const contactColumns = [
    { label: "Contact", render: (contact) => <><span className="font-bold">{contact.name}</span><span className="block text-xs text-slate-500">{contact.category || "Other"}</span></> },
    { label: "Type", render: (contact) => contact.type.replace("_", " ") },
    { label: "Account", render: (contact) => maskValue(contactAccount(contact)) },
    { label: "Verification", render: (contact) => <StatusBadge status={contact.verified ? "verified" : "pending"} /> },
    {
      label: "Actions",
      render: (contact) => (
        <div className="flex flex-wrap gap-2">
          {canEdit ? <button type="button" onClick={() => startEdit(contact)} className={secondaryButtonClass}><Pencil size={14} /> Edit</button> : null}
          <button type="button" onClick={() => setDeleteTarget(contact)} disabled={busyContact === contact._id} className={secondaryButtonClass}><Trash2 size={14} /> Delete</button>
        </div>
      ),
    },
  ];

  return (
    <FeaturePage title="Contact Book" description="Keep verified bank, UPI and mobile recipients organized for your payment services.">
      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}
      {!modeLoading && modeError ? <ErrorNotice>{modeError}</ErrorNotice> : null}
      {active === false ? <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Contact Book changes are temporarily unavailable. You can still review saved contacts.</p> : null}
      <ErrorNotice>{error}</ErrorNotice>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.8fr)]">
        <Card title="Saved contacts" description="Search by name or narrow the list by a custom category.">
          <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_220px]">
            <label className="relative block">
              <span className="sr-only">Search contacts</span>
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} className={`${inputClass} pl-10`} placeholder="Search contacts" />
            </label>
            <select aria-label="Filter by category" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className={inputClass}>
              <option value="">All categories</option>
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </div>
          {loading ? <LoadingSkeleton rows={4} /> : contacts.length ? (
            <>
              <div className="space-y-3 sm:hidden">
                {contacts.map((contact) => (
                  <article key={contact._id} className="rounded-xl border border-[#d9edf2] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div><h3 className="font-bold text-[#0C3D4C]">{contact.name}</h3><p className="mt-1 text-xs capitalize text-slate-500">{contact.category} · {contact.type.replace("_", " ")}</p></div>
                      <StatusBadge status={contact.verified ? "verified" : "pending"} />
                    </div>
                    <p className="mt-3 text-sm text-slate-600">{maskValue(contactAccount(contact))}</p>
                    <Field label="Name shown by the account holder">
                      <input value={verifyNames[contact._id] || ""} onChange={(event) => setVerifyNames((current) => ({ ...current, [contact._id]: event.target.value }))} className={inputClass} placeholder="Enter account name" />
                    </Field>
                    {verifyResults[contact._id] ? <p className="mt-2 text-xs font-semibold text-[#026381]">{verifyResults[contact._id]}</p> : null}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {canEdit ? <button type="button" onClick={() => verifyContact(contact)} disabled={busyContact === contact._id} className={secondaryButtonClass}><UserRoundCheck size={15} /> Verify name</button> : null}
                      {canEdit ? <button type="button" onClick={() => startEdit(contact)} className={secondaryButtonClass}><Pencil size={15} /> Edit</button> : null}
                      <button type="button" onClick={() => setDeleteTarget(contact)} disabled={busyContact === contact._id} className={secondaryButtonClass}><Trash2 size={15} /> Delete</button>
                    </div>
                  </article>
                ))}
              </div>
              <div className="hidden sm:block">
                <HistoryTable columns={contactColumns} rows={contacts} loading={false} />
              </div>
              <div className="mt-3 hidden sm:grid gap-3 lg:grid-cols-2">
                {contacts.map((contact) => (
                  <div key={contact._id} className="rounded-xl border border-[#e4eff2] p-3">
                    <Field label={`Name match for ${contact.name}`}>
                      <input value={verifyNames[contact._id] || ""} onChange={(event) => setVerifyNames((current) => ({ ...current, [contact._id]: event.target.value }))} className={inputClass} placeholder="Enter account-holder name" />
                    </Field>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-500">{verifyResults[contact._id]}</span>
                      {canEdit ? <button type="button" onClick={() => verifyContact(contact)} disabled={busyContact === contact._id} className={secondaryButtonClass}><UserRoundCheck size={15} /> Verify name</button> : null}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <EmptyState title="No contacts yet" description="Add a bank account, UPI ID or mobile recipient to get started." action={canEdit ? <button type="button" onClick={startNew} className={`${buttonClass} mt-4`}><Plus size={16} /> Add contact</button> : null} />
          )}
        </Card>

        <Card title={editingId ? "Edit contact" : "Add a contact"} description="Contact details stay in your account and are never saved in this browser.">
          <form onSubmit={saveContact} className="space-y-4">
            <Field label="Name">
              <input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} className={inputClass} autoComplete="name" required maxLength={100} />
            </Field>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Field label="Contact type">
                <select value={form.type} onChange={(event) => setForm((current) => ({ ...current, type: event.target.value }))} className={inputClass}>
                  <option value="bank_account">Bank account</option>
                  <option value="upi">UPI</option>
                  <option value="mobile">Mobile</option>
                </select>
              </Field>
              <Field label="Category">
                <input list="contact-categories" value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} className={inputClass} placeholder="Family, bills, etc." maxLength={60} />
                <datalist id="contact-categories">{categories.map((category) => <option key={category} value={category} />)}</datalist>
              </Field>
            </div>
            {form.type === "bank_account" ? (
              <>
                <Field label="Account number"><input value={form.account} onChange={(event) => setForm((current) => ({ ...current, account: event.target.value }))} className={inputClass} inputMode="numeric" autoComplete="off" required maxLength={80} /></Field>
                <Field label="IFSC"><input value={form.ifsc} onChange={(event) => setForm((current) => ({ ...current, ifsc: event.target.value.toUpperCase() }))} className={inputClass} autoComplete="off" required maxLength={20} /></Field>
              </>
            ) : form.type === "upi" ? (
              <Field label="UPI ID"><input value={form.upi} onChange={(event) => setForm((current) => ({ ...current, upi: event.target.value }))} className={inputClass} autoComplete="off" required maxLength={80} /></Field>
            ) : (
              <Field label="Mobile number"><input value={form.mobile} onChange={(event) => setForm((current) => ({ ...current, mobile: event.target.value }))} className={inputClass} inputMode="tel" autoComplete="tel" required maxLength={20} /></Field>
            )}
            <Field label="Notes (optional)">
              <textarea value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} className={`${inputClass} min-h-20`} maxLength={250} />
            </Field>
            {formError ? <ErrorNotice>{formError}</ErrorNotice> : null}
            <div className="flex flex-wrap gap-2">
              <button type="submit" disabled={!canEdit || saving} className={buttonClass}>{saving ? "Saving…" : editingId ? <><Check size={16} /> Save changes</> : <><Plus size={16} /> Add contact</>}</button>
              {editingId ? <button type="button" onClick={startNew} className={secondaryButtonClass}>Cancel edit</button> : null}
            </div>
          </form>
        </Card>
      </div>
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Remove this contact?"
        description={`Remove ${deleteTarget?.name || "this contact"} from your Contact Book?`}
        confirmLabel="Remove contact"
        busy={Boolean(busyContact)}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={deleteContact}
      />
    </FeaturePage>
  );
}
