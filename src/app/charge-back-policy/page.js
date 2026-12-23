"use client";

import { useState, useRef, useEffect } from "react";
import {
  ShieldAlert,
  FileText,
  HelpCircle,
  AlertCircle,
  Ban,
  Mail,
  ListChecks,
  FileSearch,
  Lock,
  Timer,
  RefreshCw,
  Copy,
  Store,
  AlertTriangle,
  Clock,
  Phone,
} from "lucide-react";

const chargebackSections = [
  {
    id: "introduction",
    icon: <FileText />,
    title: "Introduction",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Sometimes a payment does not go as expected. You may notice a transaction on your bank
          statement that you do not recognise, find that the same amount has been charged twice or
          discover that a payment was completed without the requested service being delivered.
        </p>
        <p>
          At finUnique, we understand that these situations can be concerning. This Chargeback
          Policy explains how payment disputes are handled, when you can raise a chargeback request
          and what information may be needed to investigate the matter.
        </p>
        <p>
          This policy applies to transactions made through the finUnique website, mobile
          application and related services operated by{" "}
          <strong>Finunique Small Private Limited</strong>, Plot No 97, Dakshinpuri - I, Shrikishan,
          Sanganer, Jagatpura, Jaipur, Rajasthan, India - 302017.
        </p>
      </div>
    ),
  },
  {
    id: "what-is-chargeback",
    icon: <ShieldAlert />,
    title: "1. What Is a Chargeback?",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          A chargeback is a payment dispute raised through a bank or payment provider when a
          customer believes that a transaction was incorrect, unauthorised or not completed as
          expected. For example, you may request a chargeback if:
        </p>
        <ul className="space-y-2">
          {[
            "You notice a payment that you did not authorise.",
            "The same transaction amount has been deducted more than once.",
            "Your account has been charged, but the service was not provided.",
            "A payment was processed for an incorrect amount.",
            "You believe a transaction has been processed incorrectly.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          Chargebacks are generally handled by the bank, card network or payment provider involved in
          the transaction. finUnique may be asked to provide transaction records and other relevant
          information during the investigation.
        </p>
      </div>
    ),
  },
  {
    id: "when-to-raise-chargeback",
    icon: <AlertCircle />,
    title: "2. When Can You Raise a Chargeback?",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          If you notice a problem with a transaction made through finUnique, you should first check
          its status in your account and contact our support team. A payment dispute may be
          considered in situations such as:
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              title: "Unauthorised Transactions",
              desc: "Report any transaction you did not make or approve to your bank immediately and inform finUnique.",
            },
            {
              title: "Duplicate Payments",
              desc: "If the same payment appears more than once for a single service request, raise a complaint.",
            },
            {
              title: "Service Not Received",
              desc: "If payment was successful but the requested recharge, bill payment or service was not completed.",
            },
            {
              title: "Incorrect Transaction Amount",
              desc: "If the amount charged does not match the amount displayed or confirmed during the transaction.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-[#d9edf2] bg-[#f7fbfc] p-4">
              <p className="font-bold text-[#0C3D4C]">{item.title}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "non-qualifying-transactions",
    icon: <Ban />,
    title: "3. Transactions That May Not Qualify for a Chargeback",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          A chargeback is not an automatic refund facility. A request may be declined if the payment
          was correctly authorised and the requested service was successfully delivered, including:
        </p>
        <ul className="space-y-2">
          {[
            "A mobile recharge successfully credited to the correct number.",
            "A bill payment accepted and processed by the concerned biller.",
            "A completed money transfer authorised by the account holder.",
            "A transaction made using valid payment credentials with the customer's approval.",
            "A successful transaction disputed only because the customer changed their mind.",
            "A transaction where incorrect details were entered by the customer and the service was delivered to those details.",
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
    id: "how-to-report-dispute",
    icon: <Mail />,
    title: "4. How to Report a Disputed Transaction",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          Please report any incorrect transaction as soon as possible to{" "}
          <strong>support@finuniques.in</strong> with the following details:
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            "Your registered name and mobile number",
            "Transaction ID or payment reference number",
            "Date of the transaction & amount involved",
            "Payment method used (UPI, card, bank transfer)",
            "Name of the service & reason for dispute",
            "Supporting documents or screenshots (if available)",
          ].map((item) => (
            <li key={item} className="flex gap-2.5">
              <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
          Never include your OTP, UPI PIN, ATM PIN, password or CVV in a complaint email.
        </p>
      </div>
    ),
  },
  {
    id: "dispute-workflow",
    icon: <ListChecks />,
    title: "5. What Happens After You Raise a Dispute?",
    content: (
      <div className="space-y-3">
        {[
          ["1. Complaint Review", "We check the transaction reference, payment status and details provided by you."],
          ["2. Transaction Verification", "The payment may be checked with the relevant bank, payment gateway, biller or service provider."],
          ["3. Supporting Information", "We may contact you if additional documents or clarification are needed."],
          ["4. Dispute Coordination", "Where a formal chargeback is involved, the relevant payment partner or bank may request transaction evidence from finUnique."],
          ["5. Final Update", "We share the available outcome or status once the concerned parties provide their response."],
        ].map(([step, desc]) => (
          <div key={step} className="rounded-xl border border-[#d9edf2] bg-[#f7fbfc] p-4">
            <p className="font-bold text-[#0C3D4C]">{step}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{desc}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "investigation-documents",
    icon: <FileSearch />,
    title: "6. Chargeback Investigation and Supporting Documents",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          During a chargeback investigation, the concerned bank or payment provider may ask for
          records such as payment confirmation/receipt, transaction ID, recharge or bill payment
          status, relevant account activity, and communication related to the disputed service.
        </p>
        <p>
          We may share relevant transaction information with the concerned bank, payment gateway or
          authorised payment partner for investigating the dispute, in accordance with applicable laws
          and our Privacy Policy.
        </p>
      </div>
    ),
  },
  {
    id: "unauthorised-transactions-security",
    icon: <Lock />,
    title: "7. Unauthorised Transactions and Account Security",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          If you notice a payment that you did not make, contact your bank or payment provider
          immediately and report it through its official fraud or dispute channel. You should also
          inform finUnique so we can check whether the activity is connected to your account.
        </p>
        <p>
          Keep your login details, OTP, UPI PIN and other payment credentials private. Unauthorised
          electronic transactions may also be subject to specific reporting deadlines and liability
          rules issued by the Reserve Bank of India (RBI).
        </p>
      </div>
    ),
  },
  {
    id: "chargeback-timelines",
    icon: <Timer />,
    title: "8. Chargeback Timelines",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        The time required to resolve a chargeback depends on the payment method and the rules
        followed by the concerned bank, card network or payment provider. There is no single
        resolution period applicable to every type of chargeback. If your dispute is still under
        review, contact our support team with your original transaction reference number for an
        update.
      </p>
    ),
  },
  {
    id: "refunds-and-outcomes",
    icon: <RefreshCw />,
    title: "9. Refunds and Chargeback Outcomes",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        A refund is generally initiated through the merchant or service provider, whereas a
        chargeback is a formal payment dispute handled through the bank or payment network. If a
        chargeback is accepted, the disputed amount will be handled according to the bank or
        network&apos;s rules; if the transaction is found to be valid, the chargeback may be
        declined.
      </p>
    ),
  },
  {
    id: "duplicate-refunds",
    icon: <Copy />,
    title: "10. Duplicate Refunds and Disputed Amounts",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        Please inform us if you receive a refund for a transaction that is also being investigated
        through a chargeback, as the same transaction should not result in two separate credits.
      </p>
    ),
  },
  {
    id: "retailer-chargeback-responsibilities",
    icon: <Store />,
    title: "11. Retailer and Merchant Chargeback Responsibilities",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        Retailers and merchants using finUnique services must maintain accurate transaction records,
        follow applicable payment procedures, and never process transactions without proper customer
        authorisation. Any settlement adjustment or debit arising from a confirmed dispute will be
        handled according to the applicable retailer agreement and payment partner rules.
      </p>
    ),
  },
  {
    id: "misuse-of-chargeback",
    icon: <AlertTriangle />,
    title: "12. Misuse of the Chargeback Process",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        The chargeback facility should be used only when there is a genuine issue with a
        transaction. Submitting knowingly false information or attempting to obtain both a refund and
        a chargeback for the same payment may be treated as misuse and could lead to account
        restriction or reporting to relevant authorities.
      </p>
    ),
  },
  {
    id: "changes-to-policy",
    icon: <Clock />,
    title: "13. Changes to This Policy",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        We may revise this Chargeback Policy when our payment services, dispute-handling procedures
        or applicable regulatory requirements change. Any revised version will be published on this
        page with an updated date.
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
    id: "chargeback-faqs",
    icon: <HelpCircle />,
    title: "Chargeback Policy FAQs",
    content: (
      <div className="space-y-3">
        {[
          {
            q: "What should I do if I see an unknown transaction in my account?",
            a: "Contact your bank or payment provider immediately and report the transaction. You should also email finUnique at support@finuniques.in so that we can review the related account and transaction details.",
          },
          {
            q: "Is a chargeback the same as a refund?",
            a: "No. A refund is generally initiated by the merchant or service provider, while a chargeback is a formal dispute raised through a bank or payment network.",
          },
          {
            q: "Can I raise a chargeback if my recharge was unsuccessful?",
            a: "Yes, if the payment was deducted but the recharge was not completed, you can report the issue. Our team will check the transaction status and guide you through the applicable refund or dispute process.",
          },
          {
            q: "How long does a chargeback take?",
            a: "There is no fixed timeline for every dispute. It depends on the payment method, bank, payment network and any additional verification required.",
          },
          {
            q: "Can a successful transaction be disputed?",
            a: "You can raise a genuine dispute if you believe something was incorrect or unauthorised. However, a successfully completed and correctly authorised transaction may not qualify for a chargeback.",
          },
          {
            q: "Whom should I contact for chargeback assistance?",
            a: "You can email support@finuniques.in or call 0141-4511098. For unauthorised bank or card transactions, you should also contact your issuing bank immediately.",
          },
          {
            q: "What happens if my chargeback request is rejected?",
            a: "If the concerned bank or payment network does not accept the dispute, the chargeback may be declined. You can ask the concerned bank for the reason and explore any further complaint or appeal process available under applicable rules and law.",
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

export default function ChargebackPolicy() {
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
            <ShieldAlert size={14} />
            Transaction Disputes
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Chargeback Policy
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            The process users should follow when disputing an unauthorised, duplicate, failed, or
            undelivered transaction.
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
                  {chargebackSections.map((section) => {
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
              {chargebackSections.map((section, index) => (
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
