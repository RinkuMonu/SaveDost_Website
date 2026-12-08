"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { MdOutlineMail } from "react-icons/md";
import { FaRegClock } from "react-icons/fa6";
import { apiFetch } from "../../../components/payments/rechargeShared";
import Swal from "sweetalert2";
import saveDostData from "../../../save_dost.json";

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
  const [copied, setCopied] = useState(false);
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

    const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5005";

    try {
      const data = await apiFetch(`${API_BASE}/api/contact`, {
        method: "POST",
        body: {
          name: formData.name,
          email: formData.email,
          mobile: formData.phone,
          subject: "Contact Query",
          message: formData.message,
        },
      });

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
      const msg = error?.data?.message || error?.message || "Failed to send message. Please try again later.";
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: msg,
        confirmButtonColor: "#ffb300",
      });
    } finally {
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
              Contact SaveDost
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
                      ? `mailto:${saveDostData.contact_us.customer_support_email}?subject=SaveDost%20support`
                      : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(saveDostData.contact_us.customer_support_email)}&su=SaveDost%20support`
                  }
                  target={isMobile ? undefined : "_blank"}
                  rel={isMobile ? undefined : "noopener noreferrer"}
                  className="pan-hero-button gap-2"
                >
                  <MdOutlineMail className="text-lg" /> Email Us
                </a>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] text-slate-500">{saveDostData.contact_us.customer_support_email}</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(saveDostData.contact_us.customer_support_email);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="h-6 w-6 rounded-full border border-[#cfe5eb] bg-white text-xs font-semibold text-[#026381] flex items-center justify-center hover:bg-[#f7fafb]"
                  >
                    {copied ? "Copied" : <span className="text-[10px]">📋</span>}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[660px]">
            <div className="relative h-[330px] sm:h-[420px] lg:h-[460px]">
              <Image
                src={data.centerImage}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="SaveDost customer support"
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
                  placeholder="Enter your name"
                />
                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
              </div>

              {/* Business Email */}
              <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Business Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#cfe5eb] bg-[#fbfdfe] px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/15"
                  placeholder="Enter your email"
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
              </div>

              <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Mobile Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength="10"
                  className="w-full rounded-xl border border-[#cfe5eb] bg-[#fbfdfe] px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/15"
                  placeholder="Enter your phone number"
                />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
              </div>

              {/* Message */}
              <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold text-slate-700">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-[#cfe5eb] bg-[#fbfdfe] px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/15"
                  rows="3"
                  placeholder="Tell us about your needs.."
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
                    <a href={`mailto:${saveDostData.contact_us.customer_support_email}`} className="hover:underline">
                      {saveDostData.contact_us.customer_support_email}
                    </a>
                  </p>

                  {/* <p className="text-gray-500 text-sm">
                    <a
                      href="mailto:support@savedost.com"
                      className="hover:underline"
                    >
                      support@savedost.com
                    </a>
                  </p> */}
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
                  <p className="font-bold">Email support</p>
                  <p className="mt-1 text-sm leading-5 text-slate-600">
                    For assistance, write to {saveDostData.contact_us.customer_support_email}.
                  </p>
                  {/* <p className="text-gray-500 text-sm">
                    <span className="font-bold">Corporate Office:</span>Office
                    No. 101/2, Vakratunda Corporate Park Premises Co-operative
                    Society Limited, Off Aarey Road, Goregaon (East), Mumbai –
                    400 063
                  </p> */}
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
      {/* <section className="py-16">
        <BenefitsSection2 />
      </section>
      <section className="py-16">
        <PartnersSection />
      </section>
      <section className="pt-6">
        <TestimonialSlider />
      </section>
      <ContactBanner /> */}
    </>
  );
}

export default Contact;
