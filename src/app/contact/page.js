"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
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
} from "lucide-react";
import FAQ from "../../../components/Bike Insurance/FAQ";

import Swal from "sweetalert2";
import saveDostData from "../../../save_dost.json";

const supportCategories = [
  {
    icon: ReceiptText,
    title: "Recharge & Bill Payments",
    text: "Help with mobile/DTH recharges, BBPS utility bills, confirmation delays, or biller fetch errors.",
  },
  {
    icon: CreditCard,
    title: "Payments, Failed & Refund Requests",
    text: "Assistance with debited-but-failed transactions, duplicate charges, pending reversals, or Add Money status.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance Guidance",
    text: "Questions about car, bike, taxi, commercial vehicle, health, life, hospicash, or credit-life pages.",
  },
  {
    icon: Landmark,
    title: "Loans & Credit Cards",
    text: "Queries about loan application facilitation, eligibility steps, or supported credit-card journeys.",
  },
  {
    icon: Plane,
    title: "Travel Bookings & Gift Cards",
    text: "Support regarding flight, bus, train, or hotel booking references and branded gift-card queries.",
  },
  {
    icon: UserCog,
    title: "Account, Privacy & Grievances",
    text: "Help with account access, KYC updates, privacy requests, technical bugs, or complaint escalation.",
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
      "Share your registered mobile number, Transaction ID/Reference Number, transaction date, amount, service name, and a brief description (plus screenshots if helpful—never share OTPs or passwords).",
  },
  {
    question: "How do I report a suspected unauthorized transaction?",
    answer:
      "Contact support immediately with your registered mobile number and transaction reference, and simultaneously notify your bank or payment provider so they can take protective action.",
  },
  {
    question: "How can I escalate an unresolved complaint?",
    answer:
      "Reply to your existing complaint thread requesting escalation, or review the Grievance Redressal Policy linked above for full complaint-handling details.",
  },
  {
    question: "Can I reach out about partnerships or general feedback?",
    answer:
      "Yes. Use the contact form or email above with your organisation details and query summary, and your message will be routed to the relevant team.",
  },
  {
    question: "What response expectation should I keep in mind after submitting the form?",
    answer:
      "Queries received during office hours (Mon–Sat, 9:30 AM – 6:30 PM) are picked up by the relevant team as promptly as possible. Messages sent after hours or on Sundays are reviewed on the next working day.",
  },
  {
    question: "What types of technical issues can I report through Contact Us?",
    answer:
      "You can report login issues, OTP delays, page errors, form failures, or broken receipt downloads—mention your browser/device and brief steps so our technical team can reproduce the issue.",
  },
  {
    question: "Should I share OTPs, UPI PINs, or card CVVs when requesting help?",
    answer:
      "Never. finUnique support only needs your registered mobile number, Transaction ID/reference, date, amount, and a description of the issue.",
  },
];

function Contact() {
  const data = {
    id: 1,
    subheading: "Contact",
    heading: "We’re Here to Help Get in Touch",
    description:
      "If you have any questions or need assistance, send us an email or use the contact form. Our support team will respond as soon as possible.",
    bgImage: "/image/contact-bg-img.png",
    centerImage: "/image/contact-support-hero.png",
  };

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
    let newErrors = {};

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
      const digitsOnly = value.replace(/\D/g, "");
      setFormData({ ...formData, [name]: digitsOnly });
    } else if (name === "name") {
      // Allow only alphabets and spaces
      const lettersOnly = value.replace(/[^a-zA-Z\s]/g, "");
      setFormData({ ...formData, [name]: lettersOnly });
    } else {
      // Handle all other inputs normally
      setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value,
      });
    }
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (validate()) {
  //     alert("Form submitted successfully!");
  //     console.log(formData);
  //     setFormData({
  //       name: "",
  //       email: "",
  //       phone: "",
  //       message: "",
  //       terms: false,
  //     });
  //     setErrors({});
  //   }
  // };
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
        confirmButtonColor: "#ffb300",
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
      const msg = error?.name === "AbortError"
        ? "The request took too long. Please try again."
        : (error?.message || "Unable to send your message. Please try again.");
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: msg,
        confirmButtonColor: "#ffb300",
      });
    } finally {
      clearTimeout(timeout);
      setSubmitting(false);
    }
  };

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  return (
    <>
      {/* UI REDESIGN: Contact hero only; form and submission logic are unchanged. */}
      <section className="overflow-hidden bg-[#eaf6f9] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="text-center lg:text-left">
            <span className="inline-flex rounded-full border border-[#b9e1e9] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#026381] shadow-sm">
              Contact finUnique
            </span>
            <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#0C3D4C] sm:text-4xl lg:text-[52px] lg:leading-[1.1]">
              Let&apos;s find the right <span className="text-[#0289ad]">solution together.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 lg:mx-0 lg:text-lg">
              Questions about our services, partnership opportunities, or your account? Share your
              query and our support team will help you.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <div className="flex flex-col items-center gap-2">
                <a
                  href={
                    isMobile
                      ? `mailto:${saveDostData.contact_us.customer_support_email}?subject=finUnique%20support`
                      : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(saveDostData.contact_us.customer_support_email)}&su=finUnique%20support`
                  }
                  target={isMobile ? undefined : "_blank"}
                  rel={isMobile ? undefined : "noopener noreferrer"}
                  className="pan-hero-button gap-2"
                >
                  <MdOutlineMail className="text-lg" /> Email Us
                </a>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[660px]">
            <div className="relative h-[330px] sm:h-[420px] lg:h-[460px]">
              <Image
                src={data.centerImage}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="finUnique customer support"
                className="object-contain mix-blend-multiply"
                priority
              />
            </div>
            <div className="absolute bottom-5 left-5 rounded-2xl border border-[#d9edf2] bg-white px-4 py-3 shadow-lg sm:bottom-7 sm:left-7">
              <p className="text-xs font-extrabold text-[#0C3D4C]">Support hours</p>
              <p className="mt-1 text-[11px] text-slate-500">Mon–Sat, 9:30 AM–6:30 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* UI REDESIGN: Compact introduction replaces the oversized repeated title. */}
      <section className="bg-[#f5f9fb] px-4 pt-12 text-center sm:px-6 lg:px-8 lg:pt-16">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0289ad]">
            Send us a message
          </p>
          <h2 className="mt-3 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            How can we help you today?
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Complete the form or email us. We&apos;ll connect you with the right team.
          </p>
        </div>
      </section>

      {/* ----------- FORM + INFO SECTION ----------- */}
      {/* UI REDESIGN: Existing controlled inputs and submit handler are preserved. */}
      <section className="bg-[#f5f9fb] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left Form */}
          <div className="rounded-[24px] border border-[#d9edf2] bg-white p-6 shadow-[0_18px_45px_rgba(12,61,76,0.08)] sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#0C3D4C]">Tell us what you need</h2>
            <p className="mb-7 mt-2 text-sm leading-6 text-slate-500">
              Share your details below and our team will get back to you.
            </p>
            <form onSubmit={handleSubmit} noValidate>
              {/* Full Name */}
              <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#cfe5eb] bg-[#fbfdfe] px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/15"
                  placeholder="Enter your full name (letters only)"
                />
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
              </div>

              {/* Business Email */}
              <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#cfe5eb] bg-[#fbfdfe] px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/15"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
              </div>

              <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Registered Mobile Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength="10"
                  className="w-full rounded-xl border border-[#cfe5eb] bg-[#fbfdfe] px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/15"
                  placeholder="10-digit Indian mobile number"
                />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
              </div>

              {/* Message */}
              <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Message (include service name &amp; Transaction ID if applicable)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-[#cfe5eb] bg-[#fbfdfe] px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/15"
                  rows="3"
                  placeholder="Tell us whether this is a general, service, technical, or business enquiry..."
                ></textarea>
                {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
              </div>

              {/* Terms */}
              <div className="mb-4">
                <label htmlFor="contact-terms" className="native-choice-label inline-flex items-start gap-2 text-sm text-gray-600">
                  <input
                    id="contact-terms"
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                    className="native-choice mt-0.5"
                  />
                  <span>
                    I accept{" "}
                    <a href="/terms-of-use" className="font-semibold text-[#026381] underline underline-offset-2">terms &amp; conditions</a>.
                  </span>
                </label>
              </div>
              {errors.terms && <p className="text-red-500 text-sm mb-4">{errors.terms}</p>}

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className={`w-full rounded-xl py-3.5 text-sm font-bold text-white shadow-[0_9px_20px_rgba(2,99,129,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#0C3D4C] disabled:opacity-60 disabled:cursor-not-allowed ${submitting ? "bg-[#0C3D4C]" : "bg-[#026381]"}`}
              >
                {submitting ? "Sending..." : "Submit"}
              </button>
            </form>
          </div>

          {/* Right Info Section */}
          <aside className="flex h-full flex-col rounded-[24px] border border-[#c7e5eb] bg-[#dff2f6] p-6 text-[#0C3D4C] shadow-[0_18px_45px_rgba(12,61,76,0.09)] sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0289ad]">
              Contact details
            </p>
            <h2 className="mt-3 max-w-lg text-2xl font-extrabold leading-tight sm:text-3xl">
              Reach our support team by email.
            </h2>
            <p className="mb-6 mt-3 text-sm leading-6 text-slate-600">
              Our support team is available to answer service, account and transaction-related
              questions.
            </p>

            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3 rounded-xl border border-white bg-white/80 p-3 shadow-sm">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#026381]">
                  <MdOutlineMail className="text-lg text-white" />
                </span>
                <div>
                  <p className="font-bold">Email</p>
                   <p className="mt-1 text-sm text-slate-600">
                     <a href="mailto:Help@finuniques.in" className="hover:underline">
                       Help@finuniques.in
                     </a>
                   </p>

                  {/* <p className="text-gray-500 text-sm">
                    <a
                      href="mailto:support@finuniques.in"
                      className="hover:underline"
                    >
                      support@finuniques.in
                    </a>
                  </p> */}
                </div>
              </li>

              <li className="flex items-start gap-3 rounded-xl border border-white bg-white/80 p-3 shadow-sm">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#026381]">
                  <Phone className="h-4 w-4 text-white" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-bold">Support Phone</p>
                  <p className="mt-1 text-sm text-slate-600">
                    <a
                      href={`tel:${saveDostData.contact_us.customer_support_phone}`}
                      className="hover:underline"
                    >
                      {saveDostData.contact_us.customer_support_phone}
                    </a>
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 rounded-xl border border-white bg-white/80 p-3 shadow-sm">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#026381]">
                  <FaRegClock className="text-white" />
                </span>
                <div>
                  <p className="font-bold">Office Hours: </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Mon–Sat: 9:30 AM to 6:30 PM <br />
                    Sun: Closed
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3 rounded-xl border border-white bg-white/80 p-3 shadow-sm">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#026381]">
                  <MdOutlineMail className="text-lg text-white" />
                </span>
                <div>
                  <p className="font-bold">Enquiry &amp; Response Expectations</p>
                  <p className="mt-1 text-sm leading-5 text-slate-600">
                    For general, service, technical, or business queries, write to{" "}
                    <a href="mailto:Help@finuniques.in" className="hover:underline">
                      Help@finuniques.in
                    </a>
                    . Messages outside office hours are reviewed on the next working day.
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-auto pt-6">
              <div className="rounded-2xl bg-[#0C3D4C] p-5 text-white shadow-[0_12px_28px_rgba(12,61,76,0.18)]">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9de4ef]">
                  Before contacting support
                </p>
                <p className="mt-2 text-sm leading-6 text-white/75">
                  Keep your registered mobile number and transaction reference ready so we can
                  assist you more efficiently.
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
                  <FaRegClock className="text-[#8ac954]" />
                  Support is available during published office hours
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ----------- Additional Sections ----------- */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
              What We Help With
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
              Choose the right topic for your query
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Our team supports questions across everyday payments, bookings, insurance guides, and
              account concerns.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {supportCategories.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-[0_8px_22px_rgba(12,61,76,0.04)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 shadow-[0_10px_28px_rgba(12,61,76,0.05)] sm:p-8">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]">
              <FileText size={21} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-[#0C3D4C]">
              Include these details for faster resolution
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              When writing about a transaction or service issue, sharing these details upfront helps
              our support team look up your record quickly:
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {saveDostData.contact_us.support_request_details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-[#0289ad]"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </article>

          <div className="flex flex-col gap-5">
            <article className="rounded-[24px] border border-[#f2d0d4] bg-[#fff8f8] p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-rose-100 text-rose-700">
                  <ShieldAlert size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                    Safety reminder: Protect your account
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    finUnique support will <strong>never</strong> ask for your OTP, UPI PIN, card
                    CVV, or account password. Share only your registered mobile number and
                    transaction reference when requesting assistance.
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-[24px] border border-[#d7e9ed] bg-white p-6 sm:p-7">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                Helpful policy &amp; escalation links
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Review refund timelines, privacy rights, and complaint escalation procedures:
              </p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {policyLinks.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className="inline-flex items-center justify-between rounded-xl border border-[#d7e9ed] bg-[#f7fbfc] px-4 py-3 text-sm font-bold text-[#0C3D4C] transition hover:border-[#0289ad] hover:text-[#0289ad]"
                  >
                    <span>{label}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <FAQ
        faqs={contactFaqs}
        label="Support Help"
        title="Contact & Support FAQs"
        subheading="Quick answers about office hours, failed payments, required details, safety reminders, and escalations."
      />
    </>
  );
}

export default Contact;
