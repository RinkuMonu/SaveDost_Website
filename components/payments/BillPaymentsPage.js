"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { Button, Card, EmptyState, Input, PageHeader, Skeleton } from "../ui";
import { paymentApi } from "./walletBillApi";

const POPULAR = ["Electricity", "Mobile Postpaid", "DTH", "Broadband", "FASTag", "Gas", "Water", "Credit Card", "Loan EMI"];

const categoryIcons = {
  electricity: <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 0114.146 1.646a9 9 0 000 12.708A9 9 0 0120.354 15.354z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>,
  mobile: <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 011 1.716D7.846 9.148 6 10.296V12a2 2 0 002 2h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 01-2 2z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17v2a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2h2l3 3 3-3h2a2 2 0 012 2z"></path></svg>,
  dth: <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 12h20M12 2v20m-7-3h14m0 0H2m0 12V2m0 0v20"></path></svg>,
  broadband: <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>,
  fastag: <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.335-1.857M7 20H2v-2a3 3 0 005.356-1.857M7 20v-2c0-.656.126-1.283.335-1.857m0 0a5.002 5.002 0 019.238 0M17 20H3m12 0c0-.656.126-1.283.335-1.857m0 0a5.002 5.002 0 019.238 0m-9.238 0a3 3 0 01-5.356-1.857M7 20v-2c0-.656-.126-1.283-.335-1.857m0 0a3 3 0 005.356-1.857m0 0a5.002 5.002 0 01-9.238 0"></path></svg>,
  gas: <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18v-6m0 0v-6m0 6a3 3 0 110-6m0 6a3 3 0 100-6m0 6v3a3 3 0 110-6v3zm-9-6a3 3 0 100-6m0 6v3a3 3 0 01-3 3H6a3 3 0 01-3-3v-3m12-6H9m12 0v3a3 3 0 01-3 3h-3a3 3 0 01-3-3V6m12 6a3 3 0 100-6m0 6v3a3 3 0 003 3h3a3 3 0 003-3v-3m-9 6a3 3 0 100-6m0 6v3a3 3 0 013 3h3a3 3 0 003-3v-3m-9-6v-3a3 3 0 00-3-3H6a3 3 0 00-3 3v3m12-6h-3a3 3 0 00-3 3v3a3 3 0 003 3h3a3 3 0 003-3V9m-9 3h3a3 3 0 003-3V6a3 3 0 00-3-3H9a3 3 0 00-3 3v3a3 3 0 003 3h3m12 0h-3a3 3 0 00-3 3v3a3 3 0 003 3h3a3 3 0 003-3z"></path></svg>,
  water: <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>,
  creditcard: <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 3"></path></svg>,
  loanemi: <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>,
};

function getIcon(name) {
  const key = String(name || "").toLowerCase().replace(/[^a-z]/g, "");
  return categoryIcons[key] || <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>;
}

const SKELETON_CARDS = Array.from({ length: 8 });

export default function BillPaymentsPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryQuery, setCategoryQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [billers, setBillers] = useState([]);
  const [billersLoading, setBillersLoading] = useState(false);
  const prefetchTimeout = useRef(null);

  const loadCategories = useCallback(async () => {
    try {
      const cached = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("savedost:bill:categories") : null;
      if (cached) {
        setCategories(JSON.parse(cached));
        setLoading(false);
        return;
      }
      const res = await paymentApi("bill-payments/categories");
      const data = Array.isArray(res && res.data) ? res.data : [];
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem("savedost:bill:categories", JSON.stringify(data));
        sessionStorage.setItem("savedost:bill:categories:ts", String(Date.now()));
      }
      setCategories(data);
    } catch {
      setError("Could not load categories. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const prefetchBillers = useCallback((cat) => {
    if (prefetchTimeout.current) clearTimeout(prefetchTimeout.current);
    prefetchTimeout.current = setTimeout(async () => {
      try {
        const res = await paymentApi("bill-payments/billers?category=" + encodeURIComponent(cat));
        const data = Array.isArray(res && res.data) ? res.data : [];
        setBillers(data);
      } catch {
        /* ignore prefetch failures */
      } finally {
        setBillersLoading(false);
      }
    }, 150);
  }, []);

  const cancelPrefetch = useCallback(() => {
    if (prefetchTimeout.current) clearTimeout(prefetchTimeout.current);
  }, []);

  const filtered = useMemo(() => {
    const q = String(categoryQuery || "").toLowerCase();
    return categories.filter(function (c) {
      return String(c && c.name || "").toLowerCase().includes(q);
    });
  }, [categories, categoryQuery]);

  const isPopular = function (name) {
    return POPULAR.indexOf(name) !== -1;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Bill Payments" subtitle="Fetch and pay your household bills" />
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {SKELETON_CARDS.map((_, i) => (
            <Skeleton key={i} width="100%" height="140" rounded="xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <PageHeader title="Bill Payments" subtitle="Fetch and pay your household bills" />
        <div className="flex items-center justify-center py-20">
          <EmptyState title="Unable to load categories" description={error} action={loadCategories} actionLabel="Try again" />
        </div>
      </div>
    );
  }

  const popularCats = categories.filter(function (c) { return isPopular(c && c.name); });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bill Payments"
        subtitle="Fetch and pay your household bills"
        actions={
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
            <Input
              id="category-search"
              label=""
              value={categoryQuery}
              onChange={(e) => setCategoryQuery(e.target.value)}
              placeholder="Search categories"
              className="pl-10"
            />
          </div>
        }
      />

      {filtered.length === 0 && (
        <EmptyState title="No categories found" description="Try adjusting your search" />
      )}

      <div className="space-y-4">
        {popularCats.length > 0 && (
          <section>
            <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-3">Popular</p>
            <div className="flex gap-2 sm:flex-wrap">
              {popularCats.map((cat) => (
                <Button
                  key={cat.name}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedCategory(cat.name);
                    prefetchBillers(cat.name);
                  }}
                  className="whitespace-nowrap"
                >
                  {cat.name}
                </Button>
              ))}
            </div>
          </section>
        )}

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {filtered.map((cat) => (
            <Card
              key={cat.name}
              padded={false}
              className="cursor-pointer hover:shadow-md transition-shadow group border-2 border-transparent hover:border-[#0C3D4C] hover:rounded-2xl"
              onMouseEnter={() => prefetchBillers(cat.name)}
              onMouseLeave={cancelPrefetch}
              onClick={() => setSelectedCategory(cat.name)}
            >
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-3 rounded-xl bg-[#F1F5F9] text-[#0C3D4C]">
                    {getIcon(cat.name)}
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#0C3D4C] transition-colors" />
                </div>
                <p className="font-semibold text-[#111827] leading-tight">{cat.name}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {selectedCategory && (
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/service-payment/bill-payments" className="inline-flex items-center gap-2 text-sm font-medium text-[#0C3D4C] hover:text-[#0A3044]">
              <ArrowLeft className="w-4 h-4" /> Back to categories
            </Link>
            <h2 className="text-lg font-bold text-[#0C3D4C]">{selectedCategory}</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {billersLoading ? (
              <div className="col-span-full flex items-center justify-center py-10">
                <Skeleton width="200" height="140" rounded="xl" />
              </div>
            ) : billers.length === 0 ? (
              <div className="col-span-full">
                <EmptyState title="No billers found" description={"No billers available for " + selectedCategory + "."} />
              </div>
            ) : (
              billers.map((biller) => (
                <Card key={biller.code || biller.name} padded={false} className="cursor-pointer hover:shadow-md transition-shadow">
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-3 rounded-xl bg-[#F1F5F9] text-[#0C3D4C]">
                        {getIcon(biller.name)}
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#CBD5E1]" />
                    </div>
                    <h3 className="font-semibold text-[#111827]">{biller.name}</h3>
                    <p className="mt-1 text-xs text-[#6B7280]">{biller.state || ""}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-sm font-medium text-[#0C3D4C]">{biller.minAmount != null ? "\u20B9" + biller.minAmount : "\u2014"}</span>
                      <span className="text-sm font-medium text-[#0C3D4C]">{biller.maxAmount != null ? "\u20B9" + biller.maxAmount : "\u2014"}</span>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </section>
      )}
    </div>
  );
}
