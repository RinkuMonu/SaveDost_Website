"use client";

import { useState, useRef, useEffect } from "react";
import {
  ShieldCheck,
  FileText,
  RefreshCw,
  Clock,
  Smartphone,
  Receipt,
  Car,
  Copy,
  Ban,
  Mail,
  Timer,
  Search,
  XCircle,
  Store,
  Phone,
  HelpCircle,
} from "lucide-react";

const refundSections = [
  {
    id: "introduction",
    icon: <FileText />,
    title: "Introduction",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          At finUnique, we want every transaction to go through smoothly. However, we understand
          that payment failures, pending transactions and technical issues can sometimes happen.
        </p>
        <p>
          If you have made a payment but the service has not been completed, or money has been
          deducted from your account unexpectedly, this policy explains how such cases are handled
          and what you need to do to raise a request.
        </p>
        <p>
          This Refund Policy applies to transactions made through the finUnique website, mobile
          application and related services operated by{" "}
          <strong>Finunique Small Private Limited</strong>, Plot No 97, Dakshinpuri - I, Shrikishan,
          Sanganer, Jagatpura, Jaipur, Rajasthan, India - 302017. By using our services, you agree
          to the refund and cancellation conditions explained below, subject to your rights under
          applicable Indian law.
        </p>
      </div>
    ),
  },
  {
    id: "when-refund-applicable",
    icon: <RefreshCw />,
    title: "1. When Is a Refund Applicable?",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          Not every transaction can be reversed once it has been processed. Whether a refund is
          possible depends on the type of service, the transaction status and confirmation received
          from the concerned service provider. You may be eligible for a refund in situations such
          as:
        </p>
        <ul className="space-y-2">
          {[
            "Money has been deducted from your bank account, but the transaction has failed.",
            "A payment is unsuccessful, but the amount has not been automatically returned.",
            "The same transaction has been charged more than once.",
            "A payment has been completed, but the requested service was not delivered due to a technical issue.",
            "A transaction was cancelled by the service provider before completion.",
            "A refund has been approved by the concerned bank, biller or payment partner.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>Every request is checked against the transaction records before a refund is processed.</p>
      </div>
    ),
  },
  {
    id: "failed-pending-transactions",
    icon: <Clock />,
    title: "2. Failed and Pending Transactions",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Sometimes a payment may not receive an immediate confirmation. You might see the amount
          deducted from your account while the transaction status on finUnique still shows as
          pending or processing.
        </p>
        <p>
          If this happens, please allow the transaction to be checked before attempting the same
          payment again—making another payment immediately could result in a duplicate transaction.
          If the transaction is confirmed as failed, the amount will be handled according to the
          applicable bank, payment network and service-provider refund process.
        </p>
      </div>
    ),
  },
  {
    id: "mobile-dth-recharge-refunds",
    icon: <Smartphone />,
    title: "3. Mobile and DTH Recharge Refunds",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          Before confirming a mobile or DTH recharge, please check the number, operator and recharge
          amount carefully. A recharge may not be refundable once it has been successfully processed
          by the concerned telecom operator. Refund requests may be considered when:
        </p>
        <ul className="space-y-2">
          {[
            "Payment was deducted but the recharge failed.",
            "A technical issue prevented the recharge from being completed.",
            "The same recharge was processed more than once.",
            "The payment was successful but the operator did not provide the requested recharge.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "bill-payment-refunds",
    icon: <Receipt />,
    title: "4. Bill Payment Refunds",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Once a bill payment has been successfully received and updated by the concerned biller, it
          is generally not possible to cancel or reverse it simply because the customer changes
          their mind.
        </p>
        <p>
          However, if an amount has been deducted without the bill payment being completed, or the
          same payment has been made more than once, you can raise a complaint. The final
          resolution will depend on the biller confirmation, transaction records and applicable
          payment-system rules.
        </p>
      </div>
    ),
  },
  {
    id: "fastag-other-services",
    icon: <Car />,
    title: "5. FASTag and Other Service Payments",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Refund requests for FASTag, travel bookings and other supported services are handled
          according to the conditions of the relevant service provider.
        </p>
        <p>
          For bookings, any applicable cancellation fees, refund conditions and processing timelines
          will depend on the booking provider&apos;s terms. Please check the service details before
          confirming your payment.
        </p>
      </div>
    ),
  },
  {
    id: "duplicate-transactions",
    icon: <Copy />,
    title: "6. Duplicate Transactions",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          If the same payment appears more than once for a single service request, please report the
          issue to us. Our team will check the transaction IDs, payment records and confirmation
          received from the relevant service provider.
        </p>
        <p>
          If a duplicate payment is confirmed, the additional amount will be processed for refund
          through the applicable payment channel. Please keep the reference numbers for both
          transactions available when contacting support.
        </p>
      </div>
    ),
  },
  {
    id: "non-refundable-transactions",
    icon: <Ban />,
    title: "7. Transactions That Are Generally Non-Refundable",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>Certain transactions cannot be cancelled or refunded after successful completion:</p>
        <ul className="space-y-2">
          {[
            "Mobile or DTH recharges successfully credited to the correct account.",
            "Utility bill payments already accepted and processed by the biller.",
            "FASTag payments successfully credited to the relevant account.",
            "Completed money transfers and other successfully processed payments.",
            "Travel bookings where the applicable cancellation conditions do not allow a refund.",
            "Transactions completed using incorrect details entered by the customer, where reversal is not supported by the service provider.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "how-to-request-refund",
    icon: <Mail />,
    title: "8. How to Request a Refund",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          To help us investigate a failed payment or unexpected deduction, send your request to{" "}
          <strong>support@finuniques.in</strong> from your registered email address with:
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            "Your registered name and mobile number",
            "Transaction ID or payment reference number",
            "Date and approximate time of payment",
            "Amount paid",
            "Name of the service used (e.g. recharge, bill payment, FASTag)",
            "Short explanation & payment screenshot (if available)",
          ].map((item) => (
            <li key={item} className="flex gap-2.5">
              <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
          Please do not send your OTP, UPI PIN, ATM PIN, password or CVV while raising a refund
          complaint.
        </p>
      </div>
    ),
  },
  {
    id: "refund-processing-time",
    icon: <Timer />,
    title: "9. Refund Processing Time",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          The time required to complete a refund depends on the transaction type and the
          organisations involved in processing it (such as banks, payment gateways, billers, or
          telecom operators).
        </p>
        <p>
          Once a refund is approved, the amount will generally be returned through the applicable
          payment channel or original payment method. The actual time taken for the amount to appear
          in your account may vary depending on the bank or payment provider.
        </p>
      </div>
    ),
  },
  {
    id: "refund-status-followup",
    icon: <Search />,
    title: "10. Refund Status and Follow-up",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        After submitting a refund request, you can contact our support team for an update. Please
        keep your original transaction details available during follow-ups—providing the same
        reference number helps us locate the request and avoid unnecessary delays.
      </p>
    ),
  },
  {
    id: "cancellation-policy",
    icon: <XCircle />,
    title: "11. Cancellation Policy",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        A cancellation request can only be accepted where the concerned service allows it and the
        transaction has not reached a stage where reversal is restricted. For travel bookings and
        other third-party services, cancellation will follow the applicable provider&apos;s rules,
        including any cancellation fees.
      </p>
    ),
  },
  {
    id: "retailer-refunds",
    icon: <Store />,
    title: "12. Refunds for Retailers and Business Partners",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        Refunds relating to retailer, merchant or business transactions may be subject to
        additional settlement and reconciliation checks. Refunds and adjustments will be reviewed
        against the retailer account records, payment confirmation and applicable settlement
        conditions.
      </p>
    ),
  },
  {
    id: "changes-to-refund-policy",
    icon: <Clock />,
    title: "13. Changes to This Refund Policy",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        We may update this Refund Policy when our services, payment processes or applicable
        regulatory requirements change. The latest version will always be available on our website,
        along with the date of the most recent update.
      </p>
    ),
  },
  {
    id: "contact-us",
    icon: <Phone />,
    title: "14. Contact Us",
    content: (
      <div className="grid gap-3 rounded-xl border border-[#d7e9ed] bg-[#f4fafb] p-5 text-sm sm:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Company</p>
          <p className="mt-1 font-bold text-[#0C3D4C]">Finunique Small Private Limited</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</p>
          <p className="mt-1 font-bold text-[#026381]">support@finuniques.in</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone</p>
          <p className="mt-1 font-bold text-[#0C3D4C]">0141-4511098</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Address</p>
          <p className="mt-1 text-slate-700">
            Plot No 97, Dakshinpuri - I, Shrikishan, Sanganer, Jagatpura, Jaipur, Rajasthan,
            India - 302017
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "refund-faqs",
    icon: <HelpCircle />,
    title: "Refund Policy FAQs",
    content: (
      <div className="space-y-3">
        {[
          {
            q: "I made a payment, but the transaction failed. Will I get my money back?",
            a: "If the payment was deducted but the transaction was unsuccessful, the amount will be handled according to the applicable bank and payment partner refund process. If it is not returned within the expected timeframe, contact our support team.",
          },
          {
            q: "What should I do if money is deducted but my recharge is not completed?",
            a: "First, check the recharge status in your finUnique account. If it is still pending, allow time for confirmation from the telecom operator. If the recharge is confirmed as failed, contact us with your transaction ID.",
          },
          {
            q: "Can I get a refund for a successful mobile recharge?",
            a: "Generally, successful recharges cannot be cancelled or refunded once they have been credited to the correct mobile number.",
          },
          {
            q: "What happens if I accidentally make the same payment twice?",
            a: "Contact our support team and share both transaction reference numbers. We will check the records and, if a duplicate payment is confirmed, arrange the applicable refund process.",
          },
          {
            q: "Where will my refund be credited?",
            a: "Refunds are generally returned through the original payment method or the applicable payment channel, depending on the transaction and service provider's process.",
          },
          {
            q: "Whom should I contact if my refund is delayed?",
            a: "You can email support@finuniques.in or call 0141-4511098. Please provide your original transaction ID so our team can check the refund status.",
          },
          {
            q: "Can I cancel a bill payment after it has been completed?",
            a: "A successfully processed bill payment is generally not reversible. However, if there has been a duplicate payment or a payment-related error, you can raise a complaint for review.",
          },
        ].map((faq) => (
          <div key={faq.q} className="rounded-xl border border-[#d9edf2] bg-[#f7fbfc] p-4">
            <p className="font-bold text-[#0C3D4C]">{faq.q}</p>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">{faq.a}</p>
          </div>
        ))}
      </div>
    ),
  },
];

export default function RefundPolicy() {
  const [activeSection, setActiveSection] = useState("introduction");
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    const observedSections = sectionRefs.current.filter(Boolean);
    observedSections.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      observedSections.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="relative overflow-hidden bg-[linear-gradient(135deg,#072c38_0%,#0C3D4C_48%,#0a5268_100%)] text-white">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#00a8e8]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#9de4ef] backdrop-blur-sm">
            <ShieldCheck size={14} />
            Customer Protection
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            Clear information about cancellations, failed transactions, refund eligibility, and
            processing timelines.
          </p>
        </div>
      </div>

      <section className="bg-[#f4fafb] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_10px_28px_rgba(12,61,76,0.06)]">
            <dl className="grid gap-px bg-slate-100 sm:grid-cols-3">
              <div className="bg-white p-5 sm:p-6">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Brand &amp; Operator
                </dt>
                <dd className="mt-2 font-bold text-[#0C3D4C]">
                  finUnique (Finunique Small Pvt. Ltd.)
                </dd>
              </div>
              <div className="bg-white p-5 sm:p-6">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Effective Date
                </dt>
                <dd className="mt-2 font-bold text-[#0C3D4C]">28 September 2025</dd>
              </div>
              <div className="bg-white p-5 sm:p-6">
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Last Updated &amp; Support
                </dt>
                <dd className="mt-2 font-bold text-[#026381]">
                  23 December 2026 · support@finuniques.in
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid gap-8 lg:grid-cols-[290px_1fr]">
            {/* Sticky Sidebar */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-[#d7e9ed] bg-white p-4 shadow-[0_8px_24px_rgba(12,61,76,0.06)]">
                <p className="mb-3 px-2 text-sm font-extrabold text-[#0C3D4C]">Policy sections</p>
                <nav className="max-h-[65vh] space-y-1 overflow-y-auto pr-1">
                  {refundSections.map((section) => {
                    const isActive = activeSection === section.id;
                    return (
                      <button
                        key={section.id}
                        type="button"
                        onClick={() => scrollToSection(section.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition ${
                          isActive
                            ? "bg-[#0C3D4C] text-white shadow-sm"
                            : "text-slate-600 hover:bg-[#eef7f9] hover:text-[#0C3D4C]"
                        }`}
                      >
                        <span className="[&_svg]:h-4 [&_svg]:w-4 shrink-0">{section.icon}</span>
                        <span className="truncate">{section.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <main>
              {refundSections.map((section, index) => (
                <div
                  key={section.id}
                  id={section.id}
                  ref={(el) => (sectionRefs.current[index] = el)}
                  className={`scroll-mt-28 mb-5 rounded-2xl border bg-white p-5 transition-all duration-300 sm:p-7 ${
                    activeSection === section.id
                      ? "border-[#80cbd8] shadow-[0_14px_35px_rgba(2,99,129,0.11)]"
                      : "border-[#e1ecee] shadow-[0_7px_22px_rgba(12,61,76,0.05)] hover:border-[#b9dce3] hover:shadow-[0_12px_30px_rgba(12,61,76,0.09)]"
                  }`}
                >
                  <div className="mb-5 flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e6f5f7] text-[#026381] [&_svg]:h-6 [&_svg]:w-6">
                      <span>{section.icon}</span>
                    </div>
                    <h2 className="text-xl font-extrabold text-[#0C3D4C] sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>
                  <div>{section.content}</div>
                </div>
              ))}
            </main>
          </div>
        </div>
      </section>
    </>
  );
}
