"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MdOutlineMail } from "react-icons/md";
import { FaRegClock } from "react-icons/fa6";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  FileText,
  Landmark,
  Phone,
  Plane,
  ReceiptText,
  ShieldAlert,
  ShieldCheck,
  UserCog,
  Headphones,
  MessageCircle,
  Send,
  Clock3,
  LockKeyhole,
} from "lucide-react";
import FAQ from "../../../components/Bike Insurance/FAQ";
import Swal from "sweetalert2";
import saveDostData from "../../../save_dost.json";

const supportCategories = [
  {
    icon: ReceiptText,
    title: "Recharge & Bill Payments",
    text: "Help with mobile or DTH recharges, BBPS utility bills, confirmation delays, and biller fetch errors.",
    number: "01",
  },
  {
    icon: CreditCard,
    title: "Payments, Failed & Refunds",
    text: "Assistance with debited-but-failed transactions, duplicate charges, pending reversals, or Add Money status.",
    number: "02",
  },
  {
    icon: ShieldCheck,
    title: "Insurance Guidance",
    text: "Questions about car, bike, taxi, commercial vehicle, health, life, hospicash, or credit-life pages.",
    number: "03",
  },
  {
    icon: Landmark,
    title: "Loans & Credit Cards",
    text: "Queries about loan application facilitation, eligibility steps, or supported credit-card journeys.",
    number: "04",
  },
  {
    icon: Plane,
    title: "Travel & Gift Cards",
    text: "Support regarding flight, bus, train, or hotel booking references and branded gift-card queries.",
    number: "05",
  },
  {
    icon: UserCog,
    title: "Account, Privacy & Grievances",
    text: "Help with account access, KYC updates, privacy requests, technical bugs, or complaint escalation.",
    number: "06",
  },
];

const policyLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Grievance Redressal", href: "/grievance-redressal-policy" },
];

const contactFaqs = [
  {
    question: "What are finUnique support hours?",
    answer:
      "Support is available Monday to Saturday, 9:30 AM to 6:30 PM (closed on Sundays). Emails and contact-form messages sent outside office hours are reviewed on the next working day.",
  },
  {
    question: "My payment was debited, but the bill or recharge failed. What should I do?",
    answer:
      "Avoid repeating the payment immediately. Check the transaction status and your bank/UPI statement, keep the Transaction ID ready, and email or submit the form so the team can verify the reversal/settlement status.",
  },
  {
    question: "What details help support resolve my request faster?",
    answer:
      "Share your registered mobile number, Transaction ID/Reference Number, transaction date, amount, service name, and a brief description. You may include screenshots if helpful—never share OTPs or passwords.",
  },
  {
    question: "How do I report a suspected unauthorized transaction?",
    answer:
      "Contact support immediately with your registered mobile number and transaction reference, and simultaneously notify your bank or payment provider so they can take protective action.",
  },
  {
    question: "How can I escalate an unresolved complaint?",
    answer:
      "Reply to your existing complaint thread requesting escalation, or review the Grievance Redressal Policy linked on this page for full complaint-handling details.",
  },
  {
    question: "Can I reach out about partnerships or general feedback?",
    answer:
      "Yes. Use the contact form or email with your organisation details and query summary, and your message will be routed to the relevant team.",
  },
  {
    question: "Should I share OTPs, UPI PINs, or card CVVs when requesting help?",
    answer:
      "Never. finUnique support only needs your registered mobile number, Transaction ID/reference, date, amount, and a description of the issue.",
  },
];

const photo = {
  hero: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
  support: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
  payment: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1000&q=85",
  team: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85",
};

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [isMobile, setIsMobile] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Mobile Number is required";
    } else if (!/^\d+$/.test(formData.phone)) {
      newErrors.phone = "Only digits are allowed";
    } else if (formData.phone.length !== 10) {
      newErrors.phone = "Phone number must be 10 digits";
    } else if (!/^[6789]/.test(formData.phone)) {
      newErrors.phone = "Mobile number must start with 6, 7, 8 or 9";
    }

    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (!formData.terms) newErrors.terms = "You must accept the terms";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "phone") {
      setFormData({ ...formData, [name]: value.replace(/\D/g, "") });
    } else if (name === "name") {
      setFormData({ ...formData, [name]: value.replace(/[^a-zA-Z\s]/g, "") });
    } else {
      setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (submitting) return;
    setSubmitting(true);
    setErrors({});

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          mobile: formData.phone.trim(),
          subject: "Contact Query",
          message: formData.message.trim(),
        }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data?.success !== true) {
        throw new Error(data?.message || "Unable to send your message. Please try again.");
      }

      Swal.fire({
        icon: "success",
        title: "Thank you!",
        text: data?.message || "Your message has been sent.",
        confirmButtonColor: "#087f9b",
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
        terms: false,
      });
      setErrors({});
    } catch (error) {
      console.error("Error sending message:", error);
      const msg =
        error?.name === "AbortError"
          ? "The request took too long. Please try again."
          : error?.message || "Unable to send your message. Please try again.";
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: msg,
        confirmButtonColor: "#087f9b",
      });
    } finally {
      clearTimeout(timeout);
      setSubmitting(false);
    }
  };

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const email = saveDostData.contact_us.customer_support_email;
  const phoneNumber = saveDostData.contact_us.customer_support_phone;

  return (
    <main className="overflow-hidden bg-white text-slate-800">
      {/* 1. HERO */}
      <section className="relative isolate bg-[#082f3d]">
        <div className="absolute inset-0 -z-10">
          <img
            src={photo.hero}
            alt="Customer support professionals working together"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#062b38] via-[#073b4c]/95 to-[#073b4c]/65" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1fr_0.85fr] lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-100">
              <Headphones size={15} /> Contact finUnique
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              We’re here to make things{" "}
              <span className="text-[#71d5e7]">easier for you.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              Need help with a payment, service, booking or your account? Tell us what happened.
              We’ll help direct your query to the right team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 rounded-xl bg-[#f4b942] px-6 py-3.5 text-sm font-extrabold text-[#183744] shadow-lg transition hover:-translate-y-1 hover:bg-[#ffd16f]"
              >
                Send an enquiry <ArrowRight size={17} />
              </a>
              <a
                href={isMobile ? `mailto:${email}?subject=finUnique%20support` : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=finUnique%20support`}
                target={isMobile ? undefined : "_blank"}
                rel={isMobile ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <MdOutlineMail size={18} /> Email support
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-cyan-50/90">
              <span className="inline-flex items-center gap-2"><Clock3 size={16} /> Mon–Sat, 9:30 AM–6:30 PM</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck size={16} /> Support with care</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="overflow-hidden rounded-[30px] border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-sm">
              <img
                src={photo.support}
                alt="Support team collaborating in a modern office"
                className="h-[300px] w-full rounded-[23px] object-cover sm:h-[390px]"
              />
            </div>
            <div className="absolute -bottom-5 -left-2 rounded-2xl bg-white p-4 shadow-xl sm:-left-8 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e4f6f8] text-[#087f9b]"><MessageCircle size={22} /></span>
                <div>
                  <p className="text-sm font-extrabold text-[#0c3d4c]">We’re listening</p>
                  <p className="mt-0.5 text-xs text-slate-500">Your query matters to us</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK CONTACT STRIP */}
      <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_15px_45px_rgba(10,55,70,0.09)] sm:grid-cols-3">
          <a href={`mailto:${email}`} className="flex items-center gap-4 border-b border-slate-100 p-5 transition hover:bg-[#f3fbfc] sm:border-b-0 sm:border-r sm:p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e5f6f8] text-[#087f9b]"><MdOutlineMail size={23} /></span>
            <span className="min-w-0"><span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Email us</span><span className="mt-1 block break-all text-sm font-extrabold text-[#0c3d4c]">{email}</span></span>
          </a>
          <a href={`tel:${phoneNumber}`} className="flex items-center gap-4 border-b border-slate-100 p-5 transition hover:bg-[#f3fbfc] sm:border-b-0 sm:border-r sm:p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e5f6f8] text-[#087f9b]"><Phone size={21} /></span>
            <span><span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Call support</span><span className="mt-1 block text-sm font-extrabold text-[#0c3d4c]">{phoneNumber}</span></span>
          </a>
          <div className="flex items-center gap-4 p-5 sm:p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#fff4df] text-[#b77910]"><FaRegClock size={21} /></span>
            <span><span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Working hours</span><span className="mt-1 block text-sm font-extrabold text-[#0c3d4c]">Mon–Sat · 9:30 AM–6:30 PM</span></span>
          </div>
        </div>
      </section>

      {/* 3. CONTACT FORM */}
      <section id="contact-form" className="bg-[#f4f9fb] px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div className="lg:sticky lg:top-24">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0786a2]">Let’s talk</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c3d4c] sm:text-4xl">
              Tell us how we can help.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Fill in the details and share a little context about your query. The more clearly you
              describe it, the easier it is for our team to guide you.
            </p>
            <div className="mt-7 overflow-hidden rounded-3xl shadow-lg">
              <img src={photo.payment} alt="Customer making a secure digital payment" className="h-56 w-full object-cover sm:h-64" />
            </div>
            <div className="mt-5 rounded-2xl border border-[#d8ebef] bg-white p-5">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e7f7f9] text-[#087f9b]"><LockKeyhole size={19} /></span>
                <div>
                  <p className="font-extrabold text-[#0c3d4c]">Your safety comes first</p>
                  <p className="mt-1 text-sm leading-6 text-slate-500">Never share OTPs, UPI PINs, card CVVs or passwords in your message.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#e0edf0] bg-white p-5 shadow-[0_20px_60px_rgba(9,54,69,0.09)] sm:p-8 lg:p-10">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0786a2]">Contact form</p>
                <h3 className="mt-2 text-2xl font-extrabold text-[#0c3d4c]">Send us a message</h3>
                <p className="mt-2 text-sm text-slate-500">Fields marked below are required.</p>
              </div>
              <span className="hidden h-12 w-12 place-items-center rounded-2xl bg-[#e7f7f9] text-[#087f9b] sm:grid"><Send size={22} /></span>
            </div>
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-slate-700">Full name</label>
                  <input id="contact-name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" className="w-full rounded-xl border border-slate-200 bg-[#fbfdfe] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#0786a2] focus:ring-4 focus:ring-[#0786a2]/10" />
                  {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-bold text-slate-700">Email address</label>
                  <input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 bg-[#fbfdfe] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#0786a2] focus:ring-4 focus:ring-[#0786a2]/10" />
                  {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="contact-phone" className="mb-2 block text-sm font-bold text-slate-700">Registered mobile number</label>
                <input id="contact-phone" type="text" inputMode="numeric" name="phone" value={formData.phone} onChange={handleChange} maxLength={10} placeholder="10-digit Indian mobile number" className="w-full rounded-xl border border-slate-200 bg-[#fbfdfe] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#0786a2] focus:ring-4 focus:ring-[#0786a2]/10" />
                {errors.phone && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-slate-700">How can we help?</label>
                <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} rows={5} placeholder="Describe your query. Include service name and Transaction ID if applicable..." className="w-full resize-y rounded-xl border border-slate-200 bg-[#fbfdfe] px-4 py-3.5 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-[#0786a2] focus:ring-4 focus:ring-[#0786a2]/10" />
                {errors.message && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>}
              </div>
              <div>
                <label htmlFor="contact-terms" className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
                  <input id="contact-terms" type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} className="mt-1 h-4 w-4 accent-[#087f9b]" />
                  <span>I accept the <Link href="/terms-of-use" className="font-bold text-[#087f9b] underline underline-offset-2">Terms &amp; Conditions</Link>.</span>
                </label>
                {errors.terms && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.terms}</p>}
              </div>
              <button type="submit" disabled={submitting} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#087f9b] px-6 py-4 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(8,127,155,0.22)] transition hover:-translate-y-0.5 hover:bg-[#075f76] disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? "Sending your message..." : "Submit enquiry"} {!submitting && <ArrowRight size={17} />}
              </button>
              <p className="text-center text-xs leading-5 text-slate-400">Your information will be used to respond to your enquiry.</p>
            </form>
          </div>
        </div>
      </section>

      {/* 4. SUPPORT TOPICS */}
      <section className="bg-white px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0786a2]">How we can assist</span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0c3d4c] sm:text-4xl">What would you like help with?</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">Choose the topic closest to your query so you can share the right information with our team.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supportCategories.map(({ icon: Icon, title, text, number }) => (
              <article key={title} className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#a8dce5] hover:shadow-[0_16px_35px_rgba(8,75,94,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#e8f7f9] text-[#087f9b] transition group-hover:bg-[#087f9b] group-hover:text-white"><Icon size={22} /></span>
                  <span className="text-sm font-extrabold tracking-widest text-slate-200">{number}</span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-[#0c3d4c]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SUPPORT JOURNEY */}
      <section className="bg-[#eff7f9] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <img src={photo.team} alt="Customer care team discussing how to assist customers" className="h-[300px] w-full rounded-[28px] object-cover shadow-xl sm:h-[430px]" />
            <div className="absolute -bottom-5 right-4 max-w-[250px] rounded-2xl bg-white p-4 shadow-xl sm:right-8 sm:p-5">
              <p className="text-sm font-extrabold text-[#0c3d4c]">A clear query helps us help you</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">Share the relevant details and reference numbers.</p>
            </div>
          </div>
          <div className="pt-3 lg:pt-0">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0786a2]">Simple process</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0c3d4c] sm:text-4xl">What happens after you contact us?</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">We use the information you provide to understand your concern and direct it to the appropriate support team.</p>
            <div className="mt-8 space-y-6">
              {[
                ["01", "Share your query", "Fill in the contact form with your details and a clear description."],
                ["02", "Your request is reviewed", "The relevant team reviews the information you submitted."],
                ["03", "Get guidance", "The team uses your contact details to respond and guide you further."],
              ].map(([step, title, text]) => (
                <div key={step} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#b9e1e8] bg-white text-sm font-extrabold text-[#087f9b]">{step}</span>
                  <div><h3 className="font-extrabold text-[#0c3d4c]">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PREPARE + SAFETY + POLICIES */}
      <section className="bg-white px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-[26px] border border-[#dcebef] bg-[#f7fbfc] p-6 sm:p-9">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#e2f4f7] text-[#087f9b]"><FileText size={23} /></span>
              <h2 className="mt-5 text-2xl font-extrabold text-[#0c3d4c]">Keep these details handy</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">For transaction-related requests, these details can help the support team understand the issue more quickly.</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {saveDostData.contact_us.support_request_details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                    <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#0786a2]" /> <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
            <div className="flex flex-col gap-5">
              <article className="rounded-[26px] border border-rose-100 bg-[#fff8f7] p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-100 text-rose-700"><ShieldAlert size={21} /></span>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0c3d4c]">Protect your account</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">finUnique support will <strong>never</strong> ask for your OTP, UPI PIN, card CVV, or account password. Do not share these details with anyone.</p>
                  </div>
                </div>
              </article>
              <article className="flex-1 rounded-[26px] border border-slate-200 bg-white p-6 sm:p-7">
                <h3 className="text-lg font-extrabold text-[#0c3d4c]">Policies &amp; complaint support</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">Find information about privacy, terms, refunds and complaint escalation.</p>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {policyLinks.map(({ label, href }) => (
                    <Link key={href} href={href} className="inline-flex items-center justify-between rounded-xl border border-slate-200 bg-[#f8fbfc] px-4 py-3 text-sm font-bold text-[#0c3d4c] transition hover:border-[#0786a2] hover:text-[#0786a2]">
                      {label}<ArrowRight size={15} />
                    </Link>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <FAQ
        faqs={contactFaqs.slice(0, 7)}
        label="Support help"
        title="Frequently asked questions"
        subheading="Quick answers about support hours, failed payments, required details, safety reminders, and complaint escalation."
        backgroundClass="bg-[#EEF4F8]"
      />
    </main>
  );
}

export default Contact;
