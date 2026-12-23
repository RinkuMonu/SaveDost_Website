"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  Briefcase,
  Building2,
  RefreshCcw,
  CheckCircle2,
  CalendarDays,
  FileText,
  ShieldCheck
} from "lucide-react";

const workflows = [
  {
    title: "Salary Payouts",
    icon: Users,
    heading: "Employee Salary and Payroll Disbursement",
    description: "Organise employee salary transfers by preparing verified beneficiary details, approved net salary amounts and the intended payment date. Review payroll records before creating a payout batch and maintain individual transaction references for reconciliation.",
    points: [
      "Prepare an approved monthly payroll list",
      "Verify employee bank account details",
      "Review net salary amounts and payment dates",
      "Track each employee payout separately"
    ]
  },
  {
    title: "Vendor Payments",
    icon: Building2,
    heading: "Vendor and Supplier Settlements",
    description: "Plan business payments against approved supplier invoices. Match each payment with the correct invoice number, beneficiary and due date, and retain the settlement reference alongside your accounts payable records.",
    points: [
      "Match payments against approved invoices",
      "Review supplier bank details",
      "Organise payments by due date",
      "Maintain transaction reference records"
    ]
  },
  {
    title: "Partner Payments",
    icon: Briefcase,
    heading: "Freelancer, Agent and Partner Payments",
    description: "Organise payments for completed assignments, approved commissions, contractor invoices and partner settlements. Maintain the relevant work reference and agreed payment amount so each disbursement can be reviewed independently.",
    points: [
      "Review approved work or commission records",
      "Confirm recipient payment details",
      "Check the approved payout amount",
      "Maintain individual payment records"
    ]
  },
  {
    title: "Customer Refunds",
    icon: RefreshCcw,
    heading: "Customer Refunds and Reimbursements",
    description: "Review the original transaction and applicable refund conditions before initiating a customer reimbursement. Maintain a record connecting the refund request, approved amount and payout reference to avoid duplicate settlements.",
    points: [
      "Verify the original transaction reference",
      "Review refund eligibility",
      "Confirm the approved reimbursement amount",
      "Track the final settlement status"
    ]
  }
];

const articles = [
  {
    icon: Users,
    title: "Salary Payouts for Growing Businesses",
    text: "Managing employee salaries requires accurate records, timely approvals and clear transaction tracking. Businesses can prepare employee payment information in advance, verify beneficiary details and review the approved salary amounts before initiating disbursements. For larger teams, bulk payout workflows can help organise multiple salary payments within a single operational process. Maintain individual employee references and reconcile the results against approved payroll records."
  },
  {
    icon: CalendarDays,
    title: "Monthly and Scheduled Payments",
    text: "Regular business expenses such as salaries, supplier invoices, rent and contractor payments often follow a recurring schedule. Preparing payment requirements before their due dates helps businesses organise available funding and reduce last-minute administrative work. Review the intended schedule, beneficiary information and applicable processing conditions before relying on a scheduled payout."
  },
  {
    icon: Building2,
    title: "Vendor Invoice Management",
    text: "A structured vendor payment process connects each outgoing payment to an approved invoice or purchase reference. Check the supplier name, bank information, invoice amount and applicable adjustments before initiating settlement. Keep transaction references with accounting records to support future reconciliation and make it easier to respond to supplier payment enquiries."
  },
  {
    icon: Briefcase,
    title: "Freelancer and Contractor Disbursements",
    text: "Businesses working with independent professionals may organise payments by completed project, milestone, approved invoice or agreed billing period. Review the work approval and corresponding payment amount before processing each disbursement. Maintaining a clear reference for every contractor payment helps finance teams distinguish completed settlements from outstanding payment obligations."
  },
  {
    icon: FileText,
    title: "Preparing a Bulk Payout Batch",
    text: "Before uploading or submitting a bulk payout batch, review the beneficiary list for duplicate records, missing information and incorrect amounts. Confirm that the file follows the required format and that the total batch value matches the approved payment instruction. Keep an original copy of the authorised batch for internal records and review the outcome of each transaction independently."
  },
  {
    icon: ShieldCheck,
    title: "Business Payout Approval Controls",
    text: "A clear approval process helps businesses maintain accountability for outgoing payments. Verify who requested a payout, who approved the amount and which beneficiary details were used. Review any changes to recipient banking information through an appropriate verification process. Avoid sharing banking credentials, account access details or one-time passwords with unauthorised individuals."
  },
  {
    icon: CheckCircle2,
    title: "Tracking Payment Status and Reconciliation",
    text: "A payout may pass through different processing stages before its final outcome is available. Review the transaction status and available reference information, and compare completed settlements with your approved payment records. Investigate mismatches, pending payments and failed transactions before attempting another transfer. Keep relevant records available when contacting support."
  },
  {
    icon: RefreshCcw,
    title: "Managing Failed or Returned Payouts",
    text: "If a payout fails or is returned, review the recorded status and any available reason before creating a replacement transaction. Confirm whether the original amount has been returned or remains under processing. Where necessary, verify beneficiary details with the recipient and request support using the relevant transaction reference. Avoid duplicate payments while the original outcome remains uncertain."
  }
];

const checklist = [
  "Beneficiary information verified",
  "Payment amount approved",
  "Salary or invoice references recorded",
  "Duplicate entries checked",
  "Available funding reviewed",
  "Final payout details confirmed"
];

const faqs = [
  [
    "Can businesses organise employee salary payouts?",
    "Salary disbursement can be organised using approved employee payment records and available single, bulk or scheduled payout options. Actual access and processing conditions depend on the applicable account and service configuration."
  ],
  [
    "What information should I prepare for bulk payouts?",
    "Prepare verified beneficiary details, approved payment amounts, payment references and the required batch format. Review the total value and duplicate records before submitting."
  ],
  [
    "Can different employees receive different payout amounts?",
    "A bulk payment workflow can contain separate approved amounts for individual recipients where the selected payout service supports that configuration."
  ],
  [
    "How can I reconcile vendor or salary payments?",
    "Compare individual transaction references and final statuses with approved invoices or payroll records. Investigate pending, failed or unmatched payments before closing the reconciliation."
  ],
  [
    "What should I do if a salary payout fails?",
    "Check the recorded transaction status, beneficiary information and available failure details. Confirm the outcome of the original transaction before initiating another payout."
  ],
  [
    "Can I schedule payments for a future date?",
    "Scheduled payment availability depends on the applicable payout service and account settings. Review the available options, processing conditions and intended payment date before confirmation."
  ]
];

export default function PayoutsBusinessGuide() {
  const pathname = usePathname();
  const [active, setActive] = useState(0);
  const [checked, setChecked] = useState([]);

  if (pathname !== "/payouts" && pathname !== "/payouts/") {
    return null;
  }

  const current = workflows[active];

  function toggleItem(index) {
    setChecked(previous =>
      previous.includes(index)
        ? previous.filter(item => item !== index)
        : [...previous, index]
    );
  }

  return (
    <div className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[26px] border border-[#d7e9ed] bg-white shadow-sm">

        <section className="bg-[#f3f9fb] px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Business Payout Solutions for Every Payment Need
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            Select a payment use case to explore practical payout workflow guidance for your business.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {workflows.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  type="button"
                  key={item.title}
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  className={
                    "flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-bold transition " +
                    (active === index
                      ? "border-[#026381] bg-[#026381] text-white"
                      : "border-[#d7e9ed] bg-white text-[#0C3D4C] hover:border-[#0289ad]")
                  }
                >
                  <Icon size={22} />
                  {item.title}
                </button>
              );
            })}
          </div>

          <div aria-live="polite" className="mt-5 rounded-2xl border border-[#d7e9ed] bg-white p-6">
            <h3 className="text-xl font-extrabold text-[#0C3D4C]">
              {current.heading}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {current.description}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {current.points.map(point => (
                <div
                  key={point}
                  className="flex items-start gap-2 rounded-xl bg-[#f3f9fb] p-3 text-sm text-slate-600"
                >
                  <CheckCircle2 size={18} className="shrink-0 text-[#65ae31]" />
                  {point}
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-5 inline-flex rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
            >
              Contact Payout Support
            </Link>
          </div>
        </section>

        <section className="px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
            Complete Guide to Business Payout Management
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {articles.map(item => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 transition hover:border-[#8bcbd6]"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff3f7] text-[#026381]">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-[#0C3D4C]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bg-[#0C3D4C] px-6 py-10 text-white sm:px-10">
          <h2 className="text-2xl font-extrabold">
            Your Business Payout Readiness Checklist
          </h2>

          <p className="mt-2 text-sm text-white/80">
            Review these items before preparing your next business payment.
          </p>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full bg-[#91d05a] transition-all"
              style={{
                width: (checked.length / checklist.length * 100) + "%"
              }}
            />
          </div>

          <p aria-live="polite" className="mt-3 text-sm font-bold text-[#9de4ef]">
            {checked.length} of {checklist.length} items completed
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {checklist.map((item, index) => (
              <label
                key={item}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-4 text-sm"
              >
                <input
                  type="checkbox"
                  checked={checked.includes(index)}
                  onChange={() => toggleItem(index)}
                  className="h-5 w-5 accent-[#91d05a]"
                />
                <span>{item}</span>
              </label>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setChecked([])}
            className="mt-5 rounded-xl border border-white/40 px-5 py-3 text-sm font-bold hover:bg-white/10"
          >
            Reset Checklist
          </button>
        </section>

        <section className="bg-[#f3f9fb] px-6 py-10 sm:px-10">
          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            Salary and Business Payout FAQs
          </h2>

          <div className="mt-5 space-y-3">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="rounded-xl border border-[#d7e9ed] bg-white p-4"
              >
                <summary className="cursor-pointer text-sm font-bold text-[#0C3D4C]">
                  {question}
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-[#d7e9ed] bg-white p-6">
            <h3 className="text-xl font-extrabold text-[#0C3D4C]">
              Need Help Planning Your Business Payouts?
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Contact support for guidance on available payout services, account requirements and transaction-related queries.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-xl bg-[#026381] px-5 py-3 text-sm font-bold text-white hover:bg-[#0C3D4C]"
              >
                Contact Support
              </Link>

              <Link
                href="/refund-policy"
                className="rounded-xl border border-[#d7e9ed] px-5 py-3 text-sm font-bold text-[#0C3D4C]"
              >
                Refund Policy
              </Link>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="rounded-xl border border-[#026381] px-5 py-3 text-sm font-bold text-[#026381]"
              >
                Back to Overview
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
