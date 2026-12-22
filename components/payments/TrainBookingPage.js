"use client";
import PaymentAppModal from "./PaymentAppModal";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Checkout from "./Checkout";
import {
  Card,
  Field,
  FeaturePage,
  inputClass,
  buttonClass,
  secondaryButtonClass,
  ServiceModeNotice,
  StatusBadge,
  Tabs,
} from "./PartTwoShared";
import {
  ConfirmDialog,
  EmptyState,
  ErrorNotice,
  HistoryTable,
  LoadingSkeleton,
} from "./WalletBillShared";
import {
  clearIdempotencyKey,
  downloadAuthenticatedFile,
  formatMoney,
  formatPaymentDate,
  isTerminalPaymentStatus,
  makeIdempotencyKey,
  mapPaymentError,
  paymentApi,
} from "./walletBillApi";
import { useServiceMode } from "./useServiceMode";
import TravelBookingGuide from "../TravelBookingGuide";

const pageTabs = [
  { value: "search", label: "Find a train" },
  { value: "bookings", label: "My bookings" },
];

const emptyPassenger = () => ({ name: "", age: "", gender: "female" });

const formatJourneyDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-IN", { dateStyle: "medium" });
};

export default function TrainBookingPage() {
  const [showPaymentApp, setShowPaymentApp] = useState(false);

  const { config, loading: modeLoading, error: modeError } = useServiceMode();
  const service = config?.services?.train_booking;
  const gateway = config?.paymentGateway;
  const commission = Number(service?.commission || 0);
  const canBook =
    service?.mode === "mock" &&
    service?.active === true &&
    gateway?.mode === "mock" &&
    gateway?.active === true;
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("search");
  const [stations, setStations] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [journeyDate, setJourneyDate] = useState("");
  const [today, setToday] = useState("");
  const [trains, setTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [classes, setClasses] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [passengers, setPassengers] = useState([emptyPassenger()]);
  const [checkoutDraft, setCheckoutDraft] = useState(null);
  const [bookingResult, setBookingResult] = useState(null);
  const [statusLookup, setStatusLookup] = useState("");
  const [statusResult, setStatusResult] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const actionLock = useRef(false);
  const bookedCheckout = useRef("");
  const bookingIdempotency = useRef({ referenceId: "", key: "" });
  const pendingBookingCheckout = useRef(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [stationResponse, bookingResponse] = await Promise.all([
        paymentApi("trains/stations"),
        paymentApi("trains/bookings"),
      ]);
      setStations(Array.isArray(stationResponse?.data) ? stationResponse.data : []);
      setBookings(Array.isArray(bookingResponse?.data) ? bookingResponse.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setStations([]);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);
  useEffect(() => {
    const now = new Date();
    setToday(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`
    );
  }, []);

  const selectedFare = useMemo(
    () => classes.find((item) => item.code === selectedClass),
    [classes, selectedClass]
  );
  const baseTotal = selectedFare ? selectedFare.fare * passengers.length : 0;
  const payableTotal = baseTotal + commission;

  const searchTrains = async () => {
    if (!from || !to || from === to || !journeyDate) {
      setError("Choose different departure and arrival stations and a travel date.");
      return;
    }
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy("search");
    setError("");
    setNotice("");
    setSelectedTrain(null);
    setClasses([]);
    setAvailability([]);
    setSelectedClass("");
    try {
      const query = new URLSearchParams({ from, to });
      const response = await paymentApi(`trains/search?${query.toString()}`);
      setTrains(Array.isArray(response?.data) ? response.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setTrains([]);
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const selectTrain = async (train) => {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy(`fare-${train.number}`);
    setError("");
    setSelectedTrain(train);
    setClasses([]);
    setAvailability([]);
    setSelectedClass("");
    try {
      const query = `trainNumber=${encodeURIComponent(train.number)}`;
      const [fareResponse, classResponse] = await Promise.all([
        paymentApi(`trains/fare?${query}`),
        paymentApi(`trains/classes?${query}`),
      ]);
      setAvailability(
        Array.isArray(fareResponse?.data?.availability) ? fareResponse.data.availability : []
      );
      setClasses(Array.isArray(classResponse?.data?.classes) ? classResponse.data.classes : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setClasses([]);
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const updatePassenger = (index, key, value) => {
    setPassengers((current) =>
      current.map((passenger, passengerIndex) =>
        passengerIndex === index ? { ...passenger, [key]: value } : passenger
      )
    );
  };

  const beginCheckout = () => {
    if (
      !selectedTrain ||
      !selectedFare ||
      passengers.some((passenger) => !passenger.name.trim() || !Number(passenger.age))
    ) {
      setError("Choose a fare class and complete every passenger detail.");
      return;
    }
    if (!canBook) return;
    setError("");
    setCheckoutDraft({
      train: selectedTrain,
      travelClass: selectedClass,
      journeyDate,
      passengers: passengers.map((passenger) => ({ ...passenger, age: Number(passenger.age) })),
      amount: payableTotal,
    });
    setBookingResult(null);
    setNotice("");
  };


  const beginCheckoutApp = () => {
    if (!selectedTrain || !selectedFare || !journeyDate ||
        passengers.some((passenger) =>
          !passenger.name.trim() ||
          !Number.isInteger(Number(passenger.age)) ||
          Number(passenger.age) < 1 ||
          Number(passenger.age) > 120)) {
      setError("Choose a fare class and complete every passenger detail.");
      return;
    }
    setError("");
    setShowPaymentApp(true);
  };

  const finishBooking = async (checkoutOrder) => {
    if (checkoutOrder?.status !== "success" || bookedCheckout.current === checkoutOrder.referenceId)
      return;
    if (actionLock.current) return;
    pendingBookingCheckout.current = checkoutOrder;
    if (bookingIdempotency.current.referenceId !== checkoutOrder.referenceId) {
      bookingIdempotency.current = {
        referenceId: checkoutOrder.referenceId,
        key: makeIdempotencyKey(`train-booking:${checkoutOrder.referenceId}`),
      };
    }
    bookedCheckout.current = checkoutOrder.referenceId;
    actionLock.current = true;
    setBusy("booking");
    setError("");
    try {
      const response = await paymentApi("trains/book-selected", {
        method: "POST",
        body: {
          trainNumber: checkoutDraft.train.number,
          from: checkoutDraft.train.from,
          to: checkoutDraft.train.to,
          journeyDate: new Date(`${checkoutDraft.journeyDate}T23:59:59`).toISOString(),
          travelClass: checkoutDraft.travelClass,
          passengers: checkoutDraft.passengers,
          idempotencyKey: bookingIdempotency.current.key,
        },
      });
      if (isTerminalPaymentStatus(response?.status || response?.data?.status)) {
        clearIdempotencyKey(`train-booking:${checkoutOrder.referenceId}`);
      }
      setBookingResult(
        response?.data
          ? { ...response.data, status: response.status || response.data.status }
          : null
      );
      setNotice(
        response?.status === "pending"
          ? "Booking confirmation is pending."
          : "Your booking is confirmed."
      );
      setTab("bookings");
      await loadData();
    } catch (requestError) {
      bookedCheckout.current = "";
      setBookingResult({ status: "failed", error: mapPaymentError(requestError) });
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const checkPnr = async () => {
    const pnr = statusLookup.trim();
    if (!pnr || actionLock.current) return;
    actionLock.current = true;
    setBusy("status");
    setError("");
    setStatusResult(null);
    try {
      const response = await paymentApi(`trains/status/${encodeURIComponent(pnr)}`);
      setStatusResult(response?.data || null);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const cancelBooking = async () => {
    if (!cancelTarget || actionLock.current) return;
    actionLock.current = true;
    setBusy("cancel");
    setError("");
    try {
      const scope = `train-cancel:${cancelTarget.pnr || cancelTarget.externalRef}`;
      const response = await paymentApi(
        `trains/cancel/${encodeURIComponent(cancelTarget.pnr || cancelTarget.externalRef)}`,
        {
          method: "POST",
          body: { idempotencyKey: makeIdempotencyKey(scope) },
        }
      );
      if (isTerminalPaymentStatus(response?.status || response?.data?.status))
        clearIdempotencyKey(scope);
      setNotice(
        response?.data?.refund !== undefined
          ? `Booking cancelled. Refund credited: ${formatMoney(response.data.refund)}.`
          : "Booking cancellation was processed."
      );
      setCancelTarget(null);
      await loadData();
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  const downloadTicket = async (booking) => {
    try {
      await downloadAuthenticatedFile(
        `trains/bookings/${encodeURIComponent(booking.pnr || booking.externalRef)}/pdf`,
        `finunique-ticket-${booking.pnr || "booking"}.pdf`
      );
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    }
  };

  const bookingColumns = [
    { label: "PNR", render: (row) => <span className="font-bold">{row.pnr || "—"}</span> },
    {
      label: "Train",
      render: (row) => `${row.trainNumber || "—"} · ${row.from || "—"} → ${row.to || "—"}`,
    },
    { label: "Class", render: (row) => row.travelClass || "SL" },
    { label: "Journey", render: (row) => formatJourneyDate(row.journeyDate) },
    { label: "Amount", render: (row) => formatMoney(row.amount) },
    { label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    {
      label: "Actions",
      render: (row) => (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={secondaryButtonClass}
            onClick={() => downloadTicket(row)}
          >
            Ticket PDF
          </button>
          {["confirmed", "success"].includes(row.status) ? (
            <button
              type="button"
              className={secondaryButtonClass}
              onClick={() => setCancelTarget(row)}
            >
              Cancel
            </button>
          ) : null}
        </div>
      ),
    },
  ];

  const hoursToJourney = cancelTarget
    ? (new Date(cancelTarget.journeyDate).getTime() - Date.now()) / 3600000
    : 0;
  const refundPercent = hoursToJourney > 48 ? 0.75 : hoursToJourney > 24 ? 0.5 : 0.25;
  const estimatedRefund = cancelTarget
    ? Number((Number(cancelTarget.amount || 0) * refundPercent).toFixed(2))
    : 0;

  return (
    <FeaturePage
      title="Train Booking"
      description="Search routes, compare class fares, add passengers, and manage your bookings."
    >
      {!modeLoading && modeError ? <ErrorNotice>{modeError}</ErrorNotice> : null}
      {!modeLoading && service ? (
        <ServiceModeNotice
          mode={service.mode}
          active={service.active}
          unavailableMessage={
            !canBook ? "Checkout is unavailable for the current service configuration." : undefined
          }
        />
      ) : null}
      {error ? <ErrorNotice onRetry={loadData}>{error}</ErrorNotice> : null}
      {notice ? (
        <p
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800"
        >
          {notice}
        </p>
      ) : null}

      <TravelBookingGuide service="train-booking" />

      <Card>
        <Tabs items={pageTabs} value={tab} onChange={setTab} />
      </Card>

      {tab === "search" ? (
        <>
          <Card title="Search trains">
            {loading ? (
              <LoadingSkeleton rows={3} />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
                <Field label="From station">
                  <input
                    list="train-station-options"
                    value={from}
                    onChange={(event) => setFrom(event.target.value.toUpperCase())}
                    className={inputClass}
                    placeholder="Station code"
                    maxLength={5}
                  />
                </Field>
                <Field label="To station">
                  <input
                    list="train-station-options"
                    value={to}
                    onChange={(event) => setTo(event.target.value.toUpperCase())}
                    className={inputClass}
                    placeholder="Station code"
                    maxLength={5}
                  />
                </Field>
                <Field label="Journey date">
                  <input
                    type="date"
                    min={today}
                    value={journeyDate}
                    onChange={(event) => setJourneyDate(event.target.value)}
                    className={inputClass}
                  />
                </Field>
                <div className="sm:col-span-2 lg:col-span-1 lg:pt-6">
                  <button
                    type="button"
                    className={buttonClass}
                    onClick={searchTrains}
                    disabled={busy === "search"}
                  >
                    {busy === "search" ? "Searching…" : "Search"}
                  </button>
                </div>
                <datalist id="train-station-options">
                  {stations.map((station) => (
                    <option key={station} value={station} />
                  ))}
                </datalist>
              </div>
            )}
          </Card>

          {trains.length ? (
            <Card title="Train results">
              <div className="grid gap-3 md:grid-cols-2">
                {trains.map((train) => (
                  <article
                    key={train.number}
                    className="rounded-xl border border-[#d9edf2] bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-[#0284a8]">
                          {train.number}
                        </p>
                        <h3 className="mt-1 font-extrabold text-[#0C3D4C]">{train.name}</h3>
                      </div>
                      <button
                        type="button"
                        className={secondaryButtonClass}
                        onClick={() => selectTrain(train)}
                        disabled={busy === `fare-${train.number}`}
                      >
                        {busy === `fare-${train.number}` ? "Loading fares…" : "View classes"}
                      </button>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">
                      {train.from} → {train.to}
                    </p>
                  </article>
                ))}
              </div>
            </Card>
          ) : !loading && busy !== "search" && from && to && journeyDate ? (
            <EmptyState
              title="No trains found"
              description="Try a different route or travel date."
            />
          ) : null}

          {selectedTrain ? (
            <Card
              title={`${selectedTrain.number} · ${selectedTrain.name}`}
              description="Availability and fares are returned by the booking service."
            >
              {classes.length ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {classes.map((fareClass) => (
                    <button
                      type="button"
                      key={fareClass.code}
                      onClick={() => setSelectedClass(fareClass.code)}
                      className={`rounded-xl border p-4 text-left transition ${selectedClass === fareClass.code ? "border-[#00a8e8] bg-[#eff9fb] ring-2 ring-[#00a8e8]/20" : "border-[#d9edf2] bg-white hover:bg-[#f7fbfc]"}`}
                    >
                      <span className="font-extrabold text-[#0C3D4C]">{fareClass.code}</span>
                      <span className="mt-1 block text-sm text-slate-600">{fareClass.name}</span>
                      <span className="mt-3 block text-lg font-bold text-[#026381]">
                        {formatMoney(fareClass.fare)}
                      </span>
                    </button>
                  ))}
                </div>
              ) : busy === `fare-${selectedTrain.number}` ? (
                <LoadingSkeleton rows={2} />
              ) : (
                <EmptyState
                  title="Fare information unavailable"
                  description="Choose another train or try again."
                />
              )}
              {availability.length ? (
                <p className="mt-4 text-sm text-slate-600">
                  Availability: {availability.join(" · ")}
                </p>
              ) : null}

              {selectedFare ? (
                <div className="mt-5 space-y-4 border-t border-[#e7f0f2] pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-extrabold text-[#0C3D4C]">Passenger details</h3>
                    <button
                      type="button"
                      className={secondaryButtonClass}
                      onClick={() =>
                        setPassengers((current) =>
                          current.length < 6 ? [...current, emptyPassenger()] : current
                        )
                      }
                      disabled={passengers.length >= 6}
                    >
                      Add passenger
                    </button>
                  </div>
                  {passengers.map((passenger, index) => (
                    <div
                      key={index}
                      className="grid gap-3 rounded-xl border border-[#d9edf2] p-3 sm:grid-cols-[1fr_120px_150px_auto]"
                    >
                      <Field label={`Passenger ${index + 1} name`}>
                        <input
                          value={passenger.name}
                          onChange={(event) => updatePassenger(index, "name", event.target.value)}
                          className={inputClass}
                          maxLength={100}
                        />
                      </Field>
                      <Field label="Age">
                        <input
                          type="number"
                          min="1"
                          max="120"
                          value={passenger.age}
                          onChange={(event) => updatePassenger(index, "age", event.target.value)}
                          className={inputClass}
                        />
                      </Field>
                      <Field label="Gender">
                        <select
                          value={passenger.gender}
                          onChange={(event) => updatePassenger(index, "gender", event.target.value)}
                          className={inputClass}
                        >
                          <option value="female">Female</option>
                          <option value="male">Male</option>
                          <option value="other">Other</option>
                        </select>
                      </Field>
                      {passengers.length > 1 ? (
                        <button
                          type="button"
                          className={`${secondaryButtonClass} self-end`}
                          onClick={() =>
                            setPassengers((current) =>
                              current.filter((_, itemIndex) => itemIndex !== index)
                            )
                          }
                        >
                          Remove
                        </button>
                      ) : null}
                    </div>
                  ))}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f3f9fa] p-4">
                    <div>
                      <p className="text-sm text-slate-600">
                        Fare {formatMoney(baseTotal)} + service fee {formatMoney(commission)}
                      </p>
                      <p className="text-lg font-extrabold text-[#0C3D4C]">
                        Total {formatMoney(payableTotal)}
                      </p>
                    </div>
<button
                      type="button"
                      className={buttonClass}
                      onClick={canBook ? beginCheckout : beginCheckoutApp}
                      disabled={!journeyDate || busy === "booking"}
                    >
                      Continue to checkout
                    </button>
                    <PaymentAppModal
                      open={showPaymentApp}
                      onClose={() => setShowPaymentApp(false)}
                      service="Train Booking"
                    />
                  </div>
                </div>
              ) : null}
            </Card>
          ) : null}

          {checkoutDraft && !bookingResult ? (
            <Card
              title="Secure checkout"
              description="In simulation mode, checkout funding is added to your wallet before the booking is submitted. If booking cannot be completed, funds remain in your wallet."
            >
              <Checkout
                kind="wallet_topup"
                amount={checkoutDraft.amount}
                onComplete={finishBooking}
              />
              {busy === "booking" ? (
                <div className="mt-3">
                  <LoadingSkeleton rows={2} />
                </div>
              ) : null}
            </Card>
          ) : null}

          {bookingResult ? (
            <Card title="Booking status">
              <div className="rounded-xl border border-[#d9edf2] bg-[#f7fbfc] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold text-[#0C3D4C]">
                    {bookingResult.pnr ? `PNR ${bookingResult.pnr}` : "Booking result"}
                  </p>
                  <StatusBadge status={bookingResult.status} />
                </div>
                {bookingResult.error ? (
                  <p className="mt-2 text-sm text-rose-700">{bookingResult.error}</p>
                ) : null}
                {bookingResult.externalRef ? (
                  <p className="mt-2 break-all text-sm text-slate-600">
                    Reference: {bookingResult.externalRef}
                  </p>
                ) : null}
                {bookingResult.pnr ? (
                  <button
                    type="button"
                    className={`${secondaryButtonClass} mt-3`}
                    onClick={() => downloadTicket(bookingResult)}
                  >
                    Download ticket PDF
                  </button>
                ) : null}
                {bookingResult.status === "failed" && pendingBookingCheckout.current ? (
                  <button
                    type="button"
                    className={`${secondaryButtonClass} mt-3`}
                    onClick={() => finishBooking(pendingBookingCheckout.current)}
                    disabled={busy === "booking"}
                  >
                    Retry booking request
                  </button>
                ) : null}
              </div>
            </Card>
          ) : null}
        </>
      ) : null}

      {tab === "bookings" ? (
        <>
          <Card title="Check PNR status">
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <Field label="PNR or booking reference">
                <input
                  value={statusLookup}
                  onChange={(event) => setStatusLookup(event.target.value)}
                  className={inputClass}
                  maxLength={40}
                />
              </Field>
              <div className="sm:pt-6">
                <button
                  type="button"
                  className={buttonClass}
                  onClick={checkPnr}
                  disabled={!statusLookup.trim() || busy === "status"}
                >
                  {busy === "status" ? "Checking…" : "Check status"}
                </button>
              </div>
            </div>
            {statusResult ? (
              <div className="mt-4 rounded-xl bg-[#f3f9fa] p-4 text-sm">
                <p className="font-bold">PNR {statusResult.pnr || "—"}</p>
                <div className="mt-2">
                  <StatusBadge status={statusResult.status} />
                </div>
                <p className="mt-2">
                  {statusResult.from} → {statusResult.to} ·{" "}
                  {formatJourneyDate(statusResult.journeyDate)}
                </p>
              </div>
            ) : null}
          </Card>
          <Card title="My bookings">
            <HistoryTable
              columns={bookingColumns}
              rows={bookings}
              loading={loading}
              emptyTitle="No bookings yet"
              emptyDescription="Your train bookings will appear here."
            />
          </Card>
        </>
      ) : null}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title="Cancel this booking?"
        description={`The estimated refund is ${formatMoney(estimatedRefund)}. The final amount is confirmed by the booking service.`}
        confirmLabel="Cancel booking"
        busy={busy === "cancel"}
        onCancel={() => !busy && setCancelTarget(null)}
        onConfirm={cancelBooking}
      />

      {/* finUnique Train Booking Information */}
      <section className="mt-10 space-y-8 border-t border-[#E2E8F0] pt-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C3D4C]/70">
            finUnique Rail Reservations
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#0C3D4C] sm:text-2xl">
            Fast, Reliable IRCTC Train Ticket Bookings
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#6B7280]">
            Search trains, check live seat availability across Sleeper, 3A, 2A, 1A, and Chair Car, and book confirmed railway tickets in minutes.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Live Seat Availability", desc: "Check real-time seat status across General, Tatkal, Ladies, and Senior Citizen quotas." },
              { title: "Instant PNR & E-Ticket", desc: "Receive your confirmed IRCTC e-ticket and PNR details immediately after payment." },
              { title: "Easy Cancellations", desc: "Cancel tickets online with transparent refund estimates and fast settlement." },
              { title: "24x7 Support", desc: "Get assistance with train schedules, boarding points, and booking queries anytime." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-[#0C3D4C]">{item.title}</h3>
                <p className="mt-1.5 text-xs text-[#6B7280]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
          <h3 className="text-base font-bold text-[#0C3D4C]">Popular Train Routes</h3>
          <div className="mt-3 grid gap-2 text-xs text-[#374151] sm:grid-cols-2 lg:grid-cols-3">
            {[
              "New Delhi (NDLS) → Mumbai Central (MMCT)",
              "New Delhi (NDLS) → Howrah (HWH)",
              "Bengaluru (SBC) → Chennai (MAS)",
              "Jaipur (JP) → New Delhi (NDLS)",
              "Pune (PUNE) → Mumbai (CSMT)",
              "Ahmedabad (ADI) → Mumbai (MMCT)",
            ].map((route) => (
              <div key={route} className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 font-medium">
                {route}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-[#0C3D4C]">Train Booking FAQs</h3>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {[
              { q: "How do I book a train ticket on finUnique?", a: "Enter your origin, destination, and journey date, select your train and class, add passenger details, and pay securely." },
              { q: "Which quotas and classes are supported?", a: "You can book General, Tatkal, Ladies, and Senior Citizen quotas across SL, 3A, 2A, 1A, and CC classes." },
              { q: "How will I receive my train ticket?", a: "Your e-ticket and PNR are generated immediately after payment and available in your booking history." },
              { q: "Can I cancel my train ticket online?", a: "Yes, you can cancel eligible bookings directly from this page with an instant refund estimate." },
            ].map((faq) => (
              <div key={faq.q} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                <h4 className="text-sm font-semibold text-[#0C3D4C]">{faq.q}</h4>
                <p className="mt-1 text-xs text-[#6B7280]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FeaturePage>
  );
}
