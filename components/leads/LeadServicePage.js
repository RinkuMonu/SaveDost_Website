"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import api from "../../lib/api";
import { getClientSession } from "../auth/sessionClient";
import { Button, Skeleton, ToastProvider, useToast } from "../ui";
import {
  ArrowRight,
  BatteryCharging,
  Languages,
  Volume2,
  Wifi,
  BellRing,
  ShieldCheck,
  BarChart3,
} from "lucide-react";
import { LeadFriendlyErrorBox } from "./LeadFriendlyError";
import { KycLock } from "./KycLock";
import { StepIndicator } from "./StepIndicator";
import { DetailsStep } from "./DetailsStep";
import { AddressStep } from "./AddressStep";
import { ReviewStep } from "./ReviewStep";
import { SuccessScreen } from "./SuccessScreen";
import { ProductHero } from "./ProductHero";
import { HowItWorks } from "./HowItWorks";
import { BenefitsGrid } from "./BenefitsGrid";
import { FaqList } from "./FaqList";
import { SubTypeCards } from "./SubTypeCards";
import { PlansList } from "./PlansList";
import { getDetailsComponent } from "./detailsRegistry";
import { formatINR, maskPhone, normalizeSubTypes, toArray } from "./leadConstants";
import { validateStep1, validateStep2, validateStep3, validateStep4 } from "./leadValidation";

const INITIAL_FORM = {
  name: "",
  mobile: "",
  email: "",
  otpVerified: false,
  addressLine1: "",
  addressLine2: "",
  landmark: "",
  pincode: "",
  city: "",
  state: "",
  propertyType: "",
  monthlyBill: "",
  roofArea: "",
  systemSize: "",
  preference: "",
  businessName: "",
  monthlyVolume: "",
  installationTime: "",
  notes: "",
  alreadyHaveRouter: false,
  preferredCallbackTime: "",
  consentAccepted: false,
  solutionType: "",
  businessType: "",
  websiteLink: "",
};

const UTILITY_LOGIN_URL =
  process.env.NEXT_PUBLIC_UTILITY_LOGIN_URL ||
  "https://utility.finuniques.in/login";

export default function LeadServicePage({ productType }) {
  const { toast } = useToast();
  const [session, setSession] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState(1);
  const [bookingBusy, setBookingBusy] = useState(false);
  const [bookingError, setBookingError] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const [productData, setProductData] = useState(null);
  const [selectedSubType, setSelectedSubType] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [plans, setPlans] = useState([]);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [form, setForm] = useState({ ...INITIAL_FORM });
  const idemRef = useRef(null);
  const applySectionRef = useRef(null);

  useEffect(() => {
    let active = true;
    getClientSession().then((s) => {
      if (!active) return;
      setSession(s);
      if (!s?.authenticated) {
        window.location.assign(UTILITY_LOGIN_URL);
      }
    });
    setMounted(true);
    return () => {
      active = false;
    };
  }, []);

  const scrollToApply = useCallback(() => {
    if (applySectionRef.current) {
      applySectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const scrollToHowItWorks = useCallback(() => {
    // HowItWorks section is near the top; scroll slightly to bring it into view
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const loadProduct = useCallback(async () => {
    setError(null);
    try {
      const res = await api.leads.getLeadProduct(productType);
      setProductData(res?.data || res || null);
    } catch (err) {
      setError(err);
    }
  }, [productType]);

  const loadAddresses = useCallback(async () => {
    try {
      const res = await api.courier.getAddresses();
      setSavedAddresses(Array.isArray(res?.data) ? res.data : []);
    } catch {
      setSavedAddresses([]);
    }
  }, []);

  useEffect(() => {
    if (session === null || !mounted) return;
    if (!session?.authenticated) return;
    loadProduct();
    loadAddresses();
  }, [session, productType, mounted, loadProduct, loadAddresses]);

  const subTypes = useMemo(() => toArray(productData?.subTypes), [productData]);
  const normalizedSubTypes = useMemo(() => normalizeSubTypes(subTypes), [subTypes]);

  useEffect(() => {
    if (!selectedSubType && normalizedSubTypes.length === 1) {
      setSelectedSubType(normalizedSubTypes[0].value);
    }
  }, [normalizedSubTypes, selectedSubType]);

  const benefitList = useMemo(() => toArray(productData?.benefits), [productData]);
  const faqList = useMemo(() => toArray(productData?.faqs), [productData]);
  const howItWorks = useMemo(
    () =>
      toArray(productData?.howItWorks) || ["Apply", "We verify", "Partner contacts you", "Done"],
    [productData]
  );
  const planRequired = useMemo(() => plans.length > 0, [plans]);

  const kycRequired = productData?.kycRequired !== false;
  const otpRequired = productData?.otpRequired !== false;
  const verified = productData?.kycRequired === false;

  const handleInput = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
  }, []);

  const handleOtpVerified = useCallback(() => {
    setForm((prev) => ({ ...prev, otpVerified: true }));
  }, []);

  const handleSelectSubType = useCallback((value) => {
    setSelectedSubType(String(value || ""));
    setSelectedPlan(null);
    setStep(2);
  }, []);

  const handleSelectPlan = useCallback((plan) => {
    setSelectedPlan(plan);
  }, []);

  const handleUseSavedAddress = useCallback((addr) => {
    setForm((prev) => ({
      ...prev,
      addressLine1: addr.addressLine1 || "",
      addressLine2: addr.addressLine2 || "",
      landmark: addr.landmark || "",
      pincode: addr.pincode || "",
      city: addr.city || "",
      state: addr.state || "",
    }));
  }, []);

  const buildLeadBody = useCallback(() => {
    if (!idemRef.current) idemRef.current = api.makeIdempotencyKey("lead-create");
    return {
      productType,
      subType: selectedSubType || "",
      planId: selectedPlan?.id || selectedPlan?.name || "",
      applicant: { name: form.name, mobile: form.mobile, email: form.email },
      address: {
        addressLine1: form.addressLine1,
        addressLine2: form.addressLine2,
        landmark: form.landmark,
        pincode: form.pincode,
        city: form.city,
        state: form.state,
      },
      details: {
        propertyType: form.propertyType,
        monthlyBill: form.monthlyBill,
        roofArea: form.roofArea,
        systemSize: form.systemSize,
        preference: form.preference,
        businessName: form.businessName,
        monthlyVolume: form.monthlyVolume,
        installationTime: form.installationTime,
        notes: form.notes,
        preferredCallbackTime: form.preferredCallbackTime,
        alreadyHaveRouter: form.alreadyHaveRouter,
        solutionType: form.solutionType,
        businessType: form.businessType,
        websiteLink: form.websiteLink,
      },
      preferredCallbackTime: form.installationTime,
      notes: form.notes,
      consentAccepted: form.consentAccepted,
      idempotencyKey: idemRef.current,
    };
  }, [productType, selectedSubType, selectedPlan, form]);

  const handleSubmit = useCallback(async () => {
    if (bookingBusy) return;
    let valid = true;
    if (step === 1) valid = validateStep1(form, otpRequired);
    if (step === 2) valid = validateStep2(form);
    if (step === 3) valid = validateStep3(form, productType, planRequired, selectedPlan);
    if (step === 4) valid = validateStep4(form);
    if (!valid) {
      setBookingError("Please complete all required fields to continue.");
      return;
    }
    setBookingBusy(true);
    setBookingError(null);
    setFieldErrors({});
    try {
      const res = await api.leads.createLead(buildLeadBody());
      const data = res?.data || res || {};
      setBookingSuccess(data);
      idemRef.current = null;
      setForm({ ...INITIAL_FORM });
      setSelectedPlan(null);
      setSelectedSubType("");
      setStep(1);
      toast(
        "Application submitted",
        `Reference: ${data.applicationReference || data.reference || data.id || "—"}`
      );
    } catch (err) {
      idemRef.current = null;
      setBookingError(err?.message || "Submission failed. Please try again.");
      if (err?.data?.fields && typeof err.data.fields === "object") {
        setFieldErrors(err.data.fields);
      }
    } finally {
      setBookingBusy(false);
    }
  }, [
    bookingBusy,
    step,
    form,
    otpRequired,
    productType,
    planRequired,
    selectedPlan,
    buildLeadBody,
    toast,
  ]);

  const isStepValid = (s) => {
    if (s === 1) return validateStep1(form, otpRequired);
    if (s === 2) return validateStep2(form);
    if (s === 3) return validateStep3(form, productType, planRequired, selectedPlan);
    if (s === 4) return validateStep4(form);
    return false;
  };

  if (!mounted || session === null) {
    return (
      <div className="min-h-screen bg-[#f1f8fa] p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} width="100%" height="56" rounded="xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (error && !productData) {
    return (
      <div className="min-h-screen bg-[#f1f8fa] p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-3xl">
          <LeadFriendlyErrorBox
            title="Unable to load service"
            error={error}
            onRetry={loadProduct}
            retryLabel="Try again"
          />
        </div>
      </div>
    );
  }
  if (!productData) {
    return (
      <div className="min-h-screen bg-[#f1f8fa] p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} width="100%" height="56" rounded="xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }
  const DetailsComp = getDetailsComponent(productType);
  const pd = productData;

  return (
    <ToastProvider>
      <main className="min-h-screen bg-[#f1f8fa] pb-24 px-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-[1120px]">
          <ProductHero
            product={pd}
            onApplyClick={scrollToApply}
            onHowItWorksClick={scrollToHowItWorks}
          />
          <HowItWorks steps={howItWorks} />
          <SubTypeCards
            subTypes={normalizedSubTypes}
            selectedSubTypeValue={selectedSubType}
            onSelect={handleSelectSubType}
          />
          {productType === "PAYMENT_SOLUTIONS" && (
            <section className="mt-8 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-sm">
              <div className="border-b border-[#F1F5F9] bg-[#F8FAFC] px-6 py-5 sm:px-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                  Voice-first payment confirmation
                </p>
                <h3 className="mt-2 text-2xl font-extrabold text-[#0C3D4C]">
                  QR Soundbox for faster merchant payments
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                  Help customers pay by dynamic QR and confirm every successful transaction with a
                  clear instant voice alert. A connected Soundbox can reduce payment-checking
                  confusion and keep busy counters moving.
                </p>
              </div>
              <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    icon: BellRing,
                    title: "Instant voice alerts",
                    text: "Hear the payment confirmation immediately after a successful UPI transaction.",
                  },
                  {
                    icon: Wifi,
                    title: "Reliable 4G connectivity",
                    text: "Receive payment updates through a connected device with supported network coverage.",
                  },
                  {
                    icon: Languages,
                    title: "Multi-language alerts",
                    text: "Choose supported announcement languages to suit local customers and staff.",
                  },
                  {
                    icon: Volume2,
                    title: "Clear audio confirmation",
                    text: "Give customers and merchants a visible, audible signal that payment was successful.",
                  },
                  {
                    icon: BatteryCharging,
                    title: "Designed for daily use",
                    text: "Portable hardware with rechargeable power can support busy retail and service counters.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Secure payment journey",
                    text: "Keep QR collection and transaction status part of a verified, supported merchant flow.",
                  },
                ].map(({ icon: Icon, title, text }) => (
                  <article
                    key={title}
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FCFD] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#9DCDD8] hover:shadow-md"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#E3F3F6] text-[#026381]">
                      <Icon size={21} />
                    </span>
                    <h4 className="mt-4 font-extrabold text-[#0C3D4C]">{title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </article>
                ))}
              </div>
              <div className="mx-4 mb-5 flex flex-col gap-3 rounded-2xl bg-[#0C3D4C] p-5 text-white sm:mx-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <BarChart3 size={22} className="mt-0.5 shrink-0 text-[#84D5EB]" />
                  <p className="text-sm leading-6 text-white/85">
                    Suitable for shops, restaurants, service counters, and merchants that need clear
                    real-time payment confirmation.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={scrollToApply}
                  className="min-h-11 shrink-0 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#0C3D4C] transition hover:bg-[#EAF7FA]"
                >
                  Apply for a Soundbox
                </button>
              </div>
            </section>
          )}
          <PlansList
            selectedSubType={selectedSubType}
            plans={plans}
            selectedPlan={selectedPlan}
            handleSelectPlan={handleSelectPlan}
          />
          <section
            ref={applySectionRef}
            id="apply"
            className="mt-8 bg-white rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden"
          >
            <div className="px-6 sm:px-8 py-5 border-b border-[#F1F5F9] bg-[#F8FAFC]">
              <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider">
                Apply now
              </h3>
            </div>
            <div className="p-4 sm:p-6">
              <StepIndicator step={step} />
              {kycRequired && !verified && <KycLock />}
              {(!kycRequired || verified) && (
                <div className="mt-6 space-y-4">
                  {step === 1 && (
                    <DetailsStep
                      form={form}
                      handleInput={handleInput}
                      otpRequired={otpRequired}
                      onError={setBookingError}
                      handleOtpVerified={handleOtpVerified}
                      fieldErrors={fieldErrors}
                    />
                  )}
                  {step === 2 && (
                    <AddressStep
                      form={form}
                      handleInput={handleInput}
                      savedAddresses={savedAddresses}
                      handleUseSavedAddress={handleUseSavedAddress}
                      fieldErrors={fieldErrors}
                    />
                  )}
                  {step === 3 && (
                    <DetailsComp form={form} handleInput={handleInput} fieldErrors={fieldErrors} />
                  )}
                  {step === 4 && (
                    <ReviewStep
                      pd={pd}
                      selectedSubType={selectedSubType}
                      selectedPlan={selectedPlan}
                      formatINR={formatINR}
                      maskPhone={maskPhone}
                      form={form}
                      handleInput={handleInput}
                      fieldErrors={fieldErrors}
                    />
                  )}
                  <div className={`sticky-bottom-mobile ${bookingSuccess ? "hidden" : ""}`}>
                    <div className="bg-white border-t border-[#E2E8F0] p-4 sm:p-6 shadow-md">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        {step > 1 && (
                          <Button
                            variant="outline"
                            onClick={() => setStep((s) => Math.max(1, s - 1))}
                            disabled={bookingBusy}
                            className="sm:w-auto"
                          >
                            Back
                          </Button>
                        )}
                        <div className="flex items-end gap-2 w-full sm:w-auto">
                          <button
                            type="button"
                            disabled={!isStepValid() || bookingBusy || bookingSuccess}
                            onClick={handleSubmit}
                            className={`ml-auto rounded-xl border px-5 py-3 font-bold transition-colors ${!isStepValid() || bookingBusy ? "border-[#CBD5E1] text-[#6B7280] hover:bg-[#F8FAFC]" : "border-[#0C3D4C] bg-[#0C3D4C] text-white hover:bg-[#0A3044]"}`}
                          >
                            {bookingBusy ? (
                              "Submitting…"
                            ) : step === 4 ? (
                              <>Submit application</>
                            ) : (
                              <>
                                Continue <span className="text-[10px] opacity-60 ml-1">→</span>
                              </>
                            )}
                          </button>
                          {bookingError && (
                            <span className="text-xs text-[#EF4444]">{bookingError}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
          <BenefitsGrid benefits={benefitList} />
          <FaqList faqList={faqList} />
          <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#f1f8fa] p-6 sm:p-8 text-center">
            <p className="text-sm text-[#0C3D4C] font-semibold mb-2">Need help?</p>
            <p className="text-xs text-slate-600 mb-4">Have questions before applying?</p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#0C3D4C] px-5 py-2.5 text-[#0C3D4C] font-semibold hover:bg-[#0C3D4C] hover:text-white transition-colors"
            >
              Contact support <ArrowRight size={14} />
            </a>
          </div>
          {bookingSuccess && (
            <SuccessScreen
              bookingSuccess={bookingSuccess}
              onTrack={() => {
                setBookingSuccess(null);
                setStep(1);
              }}
              onApplyAnother={() => {
                setBookingSuccess(null);
                setStep(1);
                setSelectedPlan(null);
                setSelectedSubType("");
              }}
            />
          )}
        </div>
      </main>
    </ToastProvider>
  );
}
