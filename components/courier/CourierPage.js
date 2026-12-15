"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getClientSession } from "../auth/sessionClient";
import api, { clearIdempotencyKey, makeIdempotencyKey } from "../../lib/api";
import { paymentApi } from "../payments/walletBillApi";
import { ArrowRight } from "lucide-react";
import { Button, Card, StepIndicator, Tabs, ToastProvider, useToast } from "../ui";
import CourierHero from "./CourierHero";
import CourierErrorBox, { courierFriendlyMessage } from "./CourierErrorBox";
import AddressStep from "./AddressStep";
import ParcelStep from "./ParcelStep";
import CourierStep from "./CourierStep";
import ReviewStep from "./ReviewStep";
import SuccessStep from "./SuccessStep";
import TrackTab from "./TrackTab";
import ShipmentsTab from "./ShipmentsTab";
import AddressesTab from "./AddressesTab";
import RateCalculator from "./RateCalculator";
import WhyChooseUs from "./WhyChooseUs";

const STEPS = ["Addresses", "Parcel", "Choose courier", "Review & pay"];
const TABS = [
  { value: "book", label: "Book Shipment" },
  { value: "track", label: "Track" },
  { value: "shipments", label: "My Shipments" },
  { value: "addresses", label: "Saved Addresses" },
];

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(amount) || 0);
}

export default function CourierPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState("book");
  const [step, setStep] = useState(1);
  const [mounted, setMounted] = useState(false);

  const [savedAddresses, setSavedAddresses] = useState([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [addressesBusy, setAddressesBusy] = useState(false);
  const [pickupAddress, setPickupAddress] = useState(null);
  const [deliveryAddress, setDeliveryAddress] = useState(null);
  const [parcel, setParcel] = useState({ weightKg: "", length: "", breadth: "", height: "", contents: "", declaredValue: "" });
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [couriers, setCouriers] = useState([]);
  const [couriersLoading, setCouriersLoading] = useState(false);
  const [couriersError, setCouriersError] = useState("");
  const [sortBy, setSortBy] = useState("price");
  const [selectedCourier, setSelectedCourier] = useState(null);
  const [walletBalance, setWalletBalance] = useState(null);
  const [walletLoading, setWalletLoading] = useState(true);
  const [kyc, setKyc] = useState(null);
  const [kycLoading, setKycLoading] = useState(true);
  const [bookingBusy, setBookingBusy] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [rateChangeConfirm, setRateChangeConfirm] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [trackAwb, setTrackAwb] = useState("");
  const [ratesRefresh, setRatesRefresh] = useState(0);
  const idemRef = useRef(null);

  useEffect(() => {
    let active = true;
    getClientSession({ force: true }).then((session) => {
      if (active && !(session?.authenticated)) {
        window.location.assign(`/login?returnTo=${encodeURIComponent("/courier")}`);
      }
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const valid = ["book", "track", "shipments", "addresses"];
    let target = null;
    try {
      const params = new URLSearchParams(window.location.search);
      target = params.get("tab") || window.location.hash.replace(/^#/, "");
    } catch {}
    if (target && valid.includes(target)) setTab(target);
    setMounted(true);
  }, []);

  const loadAddresses = useCallback(async () => {
    setAddressesLoading(true);
    try {
      const res = await api.courier.getAddresses();
      setSavedAddresses(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      setSavedAddresses([]);
      toast("Unable to load addresses", courierFriendlyMessage(err));
    } finally {
      setAddressesLoading(false);
    }
  }, []);

  const loadWalletKyc = useCallback(async () => {
    try {
      const [summary, kycResponse] = await Promise.all([paymentApi("wallet/summary"), paymentApi("kyc/status")]);
      setWalletBalance(Number(summary?.data?.balance || 0));
      setKyc(kycResponse?.data || null);
    } catch {
      setWalletBalance(0);
      setKyc(null);
    } finally {
      setWalletLoading(false);
      setKycLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAddresses();
    loadWalletKyc();
  }, [loadAddresses, loadWalletKyc]);

  const verified = ["min", "full"].includes(String(kyc?.level || "").toLowerCase()) || String(kyc?.status || kyc?.kycStatus || "").toLowerCase() === "verified";
  const balance = Number(walletBalance || 0);
  const price = Number(selectedCourier?.price || 0);
  const kycRequired = !verified;
  const insufficient = price > 0 && balance < price;

  const parcelErrors = parcelValidation(parcel, declarationAccepted);
  const isParcelValid = Object.keys(parcelErrors).length === 0;
  const stepComplete = step === 1 ? Boolean(pickupAddress && deliveryAddress) : step === 2 ? isParcelValid : step === 3 ? Boolean(selectedCourier) : false;

  useEffect(() => {
    if (step !== 3 || !pickupAddress?.pincode || !deliveryAddress?.pincode || Number(parcel.weightKg || 0) <= 0) {
      setCouriers([]);
      setCouriersError("");
      return;
    }
    let active = true;
    const loadCouriers = async () => {
      setCouriersLoading(true);
      setCouriersError("");
      try {
        const res = await api.courier.serviceability({
          pickupPincode: String(pickupAddress.pincode),
          deliveryPincode: String(deliveryAddress.pincode),
          weightKg: Number(parcel.weightKg),
          length: Number(parcel.length || 0),
          breadth: Number(parcel.breadth || 0),
          height: Number(parcel.height || 0),
        });
        const data = res?.data || {};
        const list = Array.isArray(data) ? data : Array.isArray(data.couriers) ? data.couriers : [];
        if (active) setCouriers(list);
      } catch (err) {
        if (active) setCouriersError(courierFriendlyMessage(err));
      } finally {
        if (active) setCouriersLoading(false);
      }
    };
    loadCouriers();
    return () => { active = false; };
  }, [step, pickupAddress?.pincode, deliveryAddress?.pincode, parcel.weightKg, parcel.length, parcel.breadth, parcel.height, ratesRefresh]);

  const onSelectPickup = useCallback((address) => setPickupAddress(address), []);
  const onSelectDelivery = useCallback((address) => setDeliveryAddress(address), []);

  const onAddAddress = useCallback(async (kind, form) => {
    setAddressesBusy(true);
    try {
      const res = await api.courier.createAddress(form);
      const created = (res?.data && res.data.address) || res?.data || res || {};
      const addr = created;
      setSavedAddresses((prev) => [...prev, addr]);
      if (kind === "pickup") setPickupAddress(addr); else setDeliveryAddress(addr);
      toast("Address saved", "Your address has been added.");
    } catch (err) {
      toast("Failed to save address", courierFriendlyMessage(err));
    } finally {
      setAddressesBusy(false);
    }
  }, [toast]);

  const onParcelChange = useCallback((updates) => {
    setParcel((prev) => ({ ...prev, ...updates }));
  }, []);

  const onToggleDeclaration = useCallback(() => setDeclarationAccepted((v) => !v), []);

  const onSelectCourier = useCallback((courier) => setSelectedCourier(courier), []);

  const buildShipmentBody = useCallback((idempotencyKey, rateConfirmed) => {
    const body = {
      declarationAccepted: true,
      idempotencyKey,
      parcel: {
        weightKg: Number(parcel.weightKg || 0),
        length: Number(parcel.length || 0),
        breadth: Number(parcel.breadth || 0),
        height: Number(parcel.height || 0),
        contents: String(parcel.contents || ""),
        declaredValue: Number(parcel.declaredValue || 0),
      },
      courierId: selectedCourier?.id || selectedCourier?._id || null,
    };
    const pickupId = pickupAddress?.id || pickupAddress?._id;
    const deliveryId = deliveryAddress?.id || deliveryAddress?._id;
    if (pickupId != null && String(pickupId) !== "") body.pickupAddressId = String(pickupId);
    else body.pickupAddress = pickupAddress || {};
    if (deliveryId != null && String(deliveryId) !== "") body.deliveryAddressId = String(deliveryId);
    else body.deliveryAddress = deliveryAddress || {};
    if (rateConfirmed) body.rateConfirmed = true;
    return body;
  }, [parcel, selectedCourier, pickupAddress, deliveryAddress]);

  const handlePay = useCallback((idempotencyKey, rateConfirmed = false) => {
    if (bookingBusy) return;
    setBookingError("");
    setBookingBusy(true);
    const key = idempotencyKey || makeIdempotencyKey("courier-shipment");
    idemRef.current = key;
    api.courier.createShipment(buildShipmentBody(key, rateConfirmed))
      .then((res) => {
        const data = res?.data || {};
        setBookingSuccess(data);
        setRateChangeConfirm(null);
        setParcel({ weightKg: "", length: "", breadth: "", height: "", contents: "", declaredValue: "" });
        setDeclarationAccepted(false);
        setSelectedCourier(null);
        setCouriers([]);
        idemRef.current = null;
        clearIdempotencyKey("courier-shipment");
        const awb = data.awb || data.trackingNumber || data.shipmentId || "";
        toast("Shipment booked", awb ? `AWB: ${awb}` : "Your parcel has been booked.");
      })
      .catch((err) => {
        if (err.code === "COURIER_RATE_CHANGED") {
          setRateChangeConfirm({ newPrice: err.data?.newPrice ?? err.data?.amount ?? err.data?.rate });
        } else {
          setBookingError(courierFriendlyMessage(err));
        }
        idemRef.current = null;
        clearIdempotencyKey("courier-shipment");
      })
      .finally(() => setBookingBusy(false));
  }, [bookingBusy, buildShipmentBody]);

  const startPay = useCallback((rateConfirmed) => {
    const key = makeIdempotencyKey("courier-shipment");
    handlePay(key, rateConfirmed);
  }, [handlePay]);

  const onConfirmRate = useCallback(() => {
    setRateChangeConfirm(null);
    startPay(true);
  }, [startPay]);

  const onCancelRate = useCallback(() => setRateChangeConfirm(null), []);

  const handleBookAgain = useCallback((shipment) => {
    setPickupAddress(shipment.pickupAddress || null);
    setDeliveryAddress(shipment.deliveryAddress || null);
    setParcel(shipment.parcel || {});
    setDeclarationAccepted(true);
    setSelectedCourier(null);
    setCouriers([]);
    setStep(1);
    setTab("book");
    setTrackAwb("");
  }, []);

  const handleRateBook = useCallback((courier, pickupPincode, deliveryPincode, weightKg) => {
    setTab("book");
    setStep(1);
  }, []);

  const handleTrackAwb = useCallback((awb) => {
    setTrackAwb(awb);
    setTab("track");
  }, []);

  const handleBookAnother = useCallback(() => {
    setBookingSuccess(null);
    setParcel({ weightKg: "", length: "", breadth: "", height: "", contents: "", declaredValue: "" });
    setDeclarationAccepted(false);
    setSelectedCourier(null);
    setCouriers([]);
    setStep(1);
    setTab("book");
  }, []);

  const goNext = useCallback(() => {
    if (step >= 4 || bookingBusy) return;
    setStep((s) => s + 1);
  }, [step, bookingBusy]);

  const goBack = useCallback(() => {
    if (bookingBusy) return;
    setStep((s) => Math.max(1, s - 1));
  }, [bookingBusy]);

  const bookPanel = (
    <Card className="rounded-3xl border border-[#E2E8F0] bg-white p-4 sm:p-6 shadow-sm">
      {!bookingSuccess && <StepIndicator steps={STEPS} activeStep={step - 1} />}
      <div className="mt-6 relative overflow-hidden">
        {step === 1 && (
          <div className="step-panel">
            <AddressStep
              savedAddresses={savedAddresses}
              addressesLoading={addressesLoading}
              addressesBusy={addressesBusy}
              pickupAddress={pickupAddress}
              deliveryAddress={deliveryAddress}
              onSelectPickup={onSelectPickup}
              onSelectDelivery={onSelectDelivery}
              onAddAddress={onAddAddress}
            />
          </div>
        )}
        {step === 2 && (
          <div className="step-panel">
            <ParcelStep
              parcel={parcel}
              errors={parcelErrors}
              onChange={onParcelChange}
              declarationAccepted={declarationAccepted}
              onToggleDeclaration={onToggleDeclaration}
            />
          </div>
        )}
        {step === 3 && (
          <div className="step-panel">
            <CourierStep
              couriers={couriers}
              loading={couriersLoading}
              error={couriersError}
              selectedCourier={selectedCourier}
              onSelect={onSelectCourier}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onRetry={() => setRatesRefresh((r) => r + 1)}
            />
          </div>
        )}
        {step === 4 && !bookingSuccess && (
          <div className="step-panel">
            <ReviewStep
              pickupAddress={pickupAddress}
              deliveryAddress={deliveryAddress}
              parcel={parcel}
              selectedCourier={selectedCourier}
              walletBalance={walletBalance}
              walletLoading={walletLoading}
              kyc={kyc}
              kycLoading={kycLoading}
              bookingBusy={bookingBusy}
              onPay={startPay}
              rateChangeConfirm={rateChangeConfirm}
              onConfirmRate={onConfirmRate}
              onCancelRate={onCancelRate}
            />
          </div>
        )}
        {bookingSuccess && (
          <div className="step-panel">
            <SuccessStep
              booking={bookingSuccess}
              onCopyAWB={() => {
                const awb = bookingSuccess?.awb || bookingSuccess?.trackingNumber || "";
                if (awb) navigator.clipboard?.writeText(awb);
              }}
              onDownloadLabel={() => {
                const id = bookingSuccess?.id || bookingSuccess?._id;
                if (!id) return;
                api.courier.downloadLabel(id, `label-${bookingSuccess?.awb || bookingSuccess?.trackingNumber || "shipment"}.pdf`);
              }}
              onTrackShipment={() => { setTrackAwb(bookingSuccess?.awb || bookingSuccess?.trackingNumber || ""); setTab("track"); }}
              onBookAgain={handleBookAnother}
            />
          </div>
        )}
      </div>
      {bookingError && (
        <div className="mt-4">
          <CourierErrorBox title="Booking failed" error={{ code: "BOOK_ERROR", message: bookingError } } onRetry={() => setBookingError("")} retryLabel="Dismiss" />
        </div>
      )}
      {step <= 4 && !bookingSuccess && (
        <>
          {step === 1 && !(pickupAddress && deliveryAddress) && (
            <p className="mb-3 text-xs text-[#6B7280] text-center sm:text-left">Please select both pickup and delivery addresses.</p>
          )}
          {step === 2 && !isParcelValid && (
            <p className="mb-3 text-xs text-[#6B7280] text-center sm:text-left">Please complete parcel details and accept the declaration.</p>
          )}
          {step === 3 && !selectedCourier && (
            <p className="mb-3 text-xs text-[#6B7280] text-center sm:text-left">Please choose a courier.</p>
          )}
          <div className={`sticky-bottom ${step <= 4 ? "" : "hidden"}`}>
            <div className="bg-white border-t border-[#E2E8F0] p-4 sm:p-6 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {step > 1 && (
                  <Button variant="outline" onClick={goBack} disabled={bookingBusy} className="sm:w-auto">Back</Button>
                )}
                <div className="flex items-end gap-2 w-full sm:w-auto">
                  {step === 4 ? null : (
                    <Button type="button" onClick={goNext} disabled={!stepComplete || bookingBusy} className="ml-auto">
                      Continue <ArrowRight size={16} />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </Card>
  );

  const trackPanel = <TrackTab active={tab === "track"} initialAwb={trackAwb} />;
  const shipmentsPanel = (
    <ShipmentsTab onTrackAwb={handleTrackAwb} onBookAgain={handleBookAgain} />
  );
  const addressesPanel = <AddressesTab />;

  return (
    <ToastProvider>
      <main className="courier-shell min-h-screen bg-[#f1f8fa] px-4 py-6 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5">
          <CourierHero walletBalance={walletBalance} kyc={kyc} />
          {mounted ? (
            <Tabs items={TABS.map((item) => ({ ...item, children: item.value === "book" ? bookPanel : item.value === "track" ? trackPanel : item.value === "shipments" ? shipmentsPanel : addressesPanel }))} value={tab} onValueChange={setTab} />
          ) : null}
          <RateCalculator onBookThisCourier={handleRateBook} />
          <WhyChooseUs />
        </div>
        <style jsx>{`
          .step-panel { animation: stepFade 0.35s ease-out both; }
          @keyframes stepFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
          .sticky-bottom { position: sticky; bottom: 0; }
        `}</style>
      </main>
    </ToastProvider>
  );
}

function parcelValidation(values, declarationAccepted) {
  const errors = {};
  const weight = Number(values.weightKg);
  if (!values.weightKg || !Number.isFinite(weight) || weight <= 0) errors.weightKg = "Enter a valid weight greater than 0.";
  const length = Number(values.length);
  if (!values.length || !Number.isFinite(length) || length <= 0) errors.length = "Enter a valid length greater than 0.";
  const breadth = Number(values.breadth);
  if (!values.breadth || !Number.isFinite(breadth) || breadth <= 0) errors.breadth = "Enter a valid breadth greater than 0.";
  const height = Number(values.height);
  if (!values.height || !Number.isFinite(height) || height <= 0) errors.height = "Enter a valid height greater than 0.";
  if (!String(values.contents || "").trim()) errors.contents = "Please describe the parcel contents.";
  const declaredValue = Number(values.declaredValue);
  if (!values.declaredValue || !Number.isFinite(declaredValue) || declaredValue < 0) errors.declaredValue = "Enter a valid declared value.";
  if (!declarationAccepted) errors.declaration = "You must accept the prohibited-items declaration.";
  return errors;
}
