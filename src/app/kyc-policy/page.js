"use client";

import { useState, useRef, useEffect } from "react";
import {
  ShieldCheck,
  FileText,
  HelpCircle,
  UserCheck,
  Database,
  ListChecks,
  Fingerprint,
  CreditCard,
  Store,
  FileSearch,
  AlertCircle,
  RefreshCw,
  Share2,
  Lock,
  Ban,
  CheckCircle2,
  Clock,
  Phone,
} from "lucide-react";

const documentRows = [
  {
    category: "Personal Details",
    examples: "Full name, date of birth and mobile number",
    purpose: "To establish basic customer information.",
  },
  {
    category: "PAN Details",
    examples: "PAN number or permitted PAN verification records",
    purpose: "To verify tax and identity details where required.",
  },
  {
    category: "Aadhaar Details",
    examples: "Aadhaar-based verification or other permitted Aadhaar-related details",
    purpose: "To complete identity verification through authorised methods.",
  },
  {
    category: "Address Information",
    examples: "Residential address and address proof, where required",
    purpose: "To confirm the customer's address.",
  },
  {
    category: "Photograph",
    examples: "Recent photograph or selfie, where applicable",
    purpose: "To support identity verification.",
  },
  {
    category: "Bank Details",
    examples: "Account holder name, account number and IFSC",
    purpose: "To verify banking information for applicable services.",
  },
  {
    category: "Business Documents",
    examples: "Shop details, business registration documents and GSTIN, where applicable",
    purpose: "To verify retailers and business partners.",
  },
  {
    category: "Authorised Representative Details",
    examples: "Name, identity documents and authorisation records",
    purpose: "To confirm who is permitted to operate a business account.",
  },
];

const kycSections = [
  {
    id: "introduction",
    icon: <FileText />,
    title: "Introduction",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          At finUnique, verifying customer identity is an important part of providing secure
          financial and payment services. Before certain services can be activated, we may need to
          collect and verify details such as your name, address, PAN or other identity documents.
        </p>
        <p>
          These checks help us confirm that an account belongs to the person registering it, reduce
          the risk of fraudulent activities and meet the requirements that apply to our services.
        </p>
        <p>
          This KYC Policy applies to customers, retailers and business partners using the website,
          mobile application and services operated by{" "}
          <strong>Finunique Small Private Limited</strong>, Plot No 97, Dakshinpuri - I, Shrikishan,
          Sanganer, Jagatpura, Jaipur, Rajasthan, India - 302017.
        </p>
      </div>
    ),
  },
  {
    id: "what-is-kyc",
    icon: <UserCheck />,
    title: "1. What Is KYC?",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          KYC stands for <strong>Know Your Customer</strong>. It is a process used to establish the
          identity of individuals and businesses before providing certain financial or
          payment-related services.
        </p>
        <p>
          At finUnique, KYC requirements may vary depending on the service being requested. Where
          verification is required, customers must provide the requested information and complete the
          applicable checks before using the relevant service.
        </p>
      </div>
    ),
  },
  {
    id: "why-require-kyc",
    icon: <ShieldCheck />,
    title: "2. Why Do We Require KYC?",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>KYC information may be used to:</p>
        <ul className="space-y-2">
          {[
            "Confirm the identity of customers and registered retailers.",
            "Prevent identity theft, impersonation and fraudulent account registrations.",
            "Reduce the risk of suspicious transactions and misuse of payment facilities.",
            "Meet applicable RBI, NPCI, UIDAI and other regulatory requirements.",
            "Verify business ownership and authorised representatives.",
            "Maintain records required for audits and regulatory reporting.",
            "Protect customers and service partners from unauthorised activities.",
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
    id: "information-and-documents",
    icon: <Database />,
    title: "3. Information and Documents We May Request",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          The documents required will depend on your account type and the service you want to use.
          We request only the information relevant to the verification being carried out:
        </p>
        <div className="overflow-x-auto rounded-xl border border-[#d7e9ed]">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-[#0C3D4C] text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Information Category</th>
                <th className="px-4 py-3 font-semibold">Examples of Information or Documents</th>
                <th className="px-4 py-3 font-semibold">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3f0f3] bg-white">
              {documentRows.map((row) => (
                <tr key={row.category} className="hover:bg-[#f7fbfc]">
                  <td className="px-4 py-3.5 font-bold text-[#0C3D4C]">{row.category}</td>
                  <td className="px-4 py-3.5 text-slate-600">{row.examples}</td>
                  <td className="px-4 py-3.5 text-slate-600">{row.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
  {
    id: "customer-kyc-process",
    icon: <ListChecks />,
    title: "4. Customer KYC Process",
    content: (
      <div className="space-y-3">
        {[
          ["Step 1: Registration", "You begin by creating an account and entering the basic details requested on the finUnique platform."],
          ["Step 2: Document Submission", "Depending on the service, you may need to provide PAN, address details, identity documents or other supporting information."],
          ["Step 3: Identity Verification", "The submitted information may be checked through authorised verification systems or service partners."],
          ["Step 4: Review", "The information is reviewed to identify missing details, mismatches or documents that need further clarification."],
          ["Step 5: Verification Status", "Once the required checks are completed, your verification status may be updated."],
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
    id: "aadhaar-biometric",
    icon: <Fingerprint />,
    title: "5. Aadhaar Verification and Biometric Checks",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Some services, including Aadhaar Enabled Payment System (AePS), require Aadhaar-based
          authentication through an authorised partner using fingerprint or another approved
          biometric method, in accordance with UIDAI requirements.
        </p>
        <p className="rounded-xl border border-[#cde4ea] bg-[#eef7f9] px-4 py-3 font-semibold text-[#0C3D4C]">
          finUnique does not store your fingerprint or biometric information. Never share your
          Aadhaar OTP or other authentication credentials with anyone.
        </p>
      </div>
    ),
  },
  {
    id: "pan-verification",
    icon: <CreditCard />,
    title: "6. PAN Verification",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        PAN details may be requested when a particular financial service, transaction or regulatory
        requirement makes them necessary. If the PAN information is incorrect, incomplete or cannot
        be verified, we may ask you to submit the correct details. Providing someone else&apos;s
        PAN details without proper authorisation is not permitted.
      </p>
    ),
  },
  {
    id: "retailer-kyc",
    icon: <Store />,
    title: "7. KYC for Retailers and Business Partners",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          Retailers and merchants registering with finUnique may need to complete additional
          verification before receiving access to business-related facilities, including:
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            "Owner or proprietor details",
            "PAN & identity info of proprietor/representative",
            "Shop or business address",
            "GSTIN & business registration documents",
            "Bank account details for eligible settlements",
            "Authorisation documents to operate the business",
          ].map((item) => (
            <li key={item} className="flex gap-2.5">
              <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "document-review-status",
    icon: <FileSearch />,
    title: "8. Document Review and Verification Status",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          Submitted documents may be marked as pending, under review, approved or rejected. A
          verification request may remain pending if required documents are missing, images are
          unclear, details do not match, or additional partner checks are required.
        </p>
      </div>
    ),
  },
  {
    id: "incorrect-kyc-info",
    icon: <AlertCircle />,
    title: "9. Incorrect or Incomplete KYC Information",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        Please make sure that all details and documents submitted during verification belong to you
        or the business you are authorised to represent. Incorrect information can delay the
        process and may prevent access to certain services.
      </p>
    ),
  },
  {
    id: "kyc-updates-reverification",
    icon: <RefreshCw />,
    title: "10. KYC Updates and Reverification",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        KYC information may need to be updated when customer details change, earlier documents are
        no longer valid, a verification partner requests additional information, or regulatory
        requirements require a fresh check.
      </p>
    ),
  },
  {
    id: "use-sharing-kyc",
    icon: <Share2 />,
    title: "11. Use and Sharing of KYC Information",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        The KYC information you submit is used for identity verification, account management, and
        regulatory compliance. Where necessary, we may share relevant information with authorised
        banks, approved KYC partners, regulatory authorities, UIDAI-authorised authentication
        providers, and auditors. We do not sell your KYC documents or personal information.
      </p>
    ),
  },
  {
    id: "storage-protection",
    icon: <Lock />,
    title: "12. Storage and Protection of KYC Documents",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        Access to KYC records is restricted to authorised personnel and service providers who need
        the information for verification. KYC records may be retained for the period required by
        applicable laws and regulatory requirements, even after account closure.
      </p>
    ),
  },
  {
    id: "rejection-suspension",
    icon: <Ban />,
    title: "13. Rejection, Restriction or Suspension of Accounts",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        An account or service may be restricted if required KYC documents have not been provided,
        submitted information cannot be verified, documents appear altered or misleading, there is an
        identity mismatch, or a restriction is required by a bank, payment partner or competent
        authority.
      </p>
    ),
  },
  {
    id: "customer-responsibilities",
    icon: <CheckCircle2 />,
    title: "14. Customer Responsibilities",
    content: (
      <ul className="space-y-2 text-[15px] leading-7 text-slate-600">
        {[
          "Submit genuine and valid documents matching official records.",
          "Use your own identity details or documents you are legally authorised to submit.",
          "Keep your registered mobile number and contact details updated.",
          "Keep OTPs, passwords and authentication details confidential.",
        ].map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "changes-to-kyc-policy",
    icon: <Clock />,
    title: "15. Changes to This KYC Policy",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        Our verification processes may change as we introduce services or respond to updated legal
        and regulatory requirements. The latest version will be published on this page with the
        updated date.
      </p>
    ),
  },
  {
    id: "contact-kyc-assistance",
    icon: <Phone />,
    title: "16. Contact and KYC Assistance",
    content: (
      <div className="space-y-4">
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
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
          For your security, do not send OTPs, UPI PINs, passwords or other confidential
          authentication credentials through email or customer support messages.
        </p>
      </div>
    ),
  },
  {
    id: "kyc-faqs",
    icon: <HelpCircle />,
    title: "KYC Policy FAQs",
    content: (
      <div className="space-y-3">
        {[
          {
            q: "Why does finUnique ask for KYC documents?",
            a: "KYC helps us verify customer and retailer identities, prevent misuse of financial services and meet the requirements applicable to our payment and financial activities.",
          },
          {
            q: "Is KYC required for every finUnique service?",
            a: "Not necessarily. The requirements depend on the service you want to use. Some facilities may require only basic registration, while financial and payment-related services may require additional verification.",
          },
          {
            q: "Which documents can I use for KYC?",
            a: "Depending on the service, you may be asked for PAN, permitted Aadhaar-based verification, address information, bank details or business documents.",
          },
          {
            q: "Why was my KYC application rejected?",
            a: "A request may be rejected if documents are unclear, details do not match or the submitted information cannot be verified. You can contact our support team to understand what needs to be corrected.",
          },
          {
            q: "Does finUnique store my fingerprint?",
            a: "No. For applicable Aadhaar-based services, biometric information is used through authorised verification partners. finUnique does not store your fingerprint or biometric information.",
          },
          {
            q: "Can I update my KYC details after registration?",
            a: "Yes. If your personal, address or business information changes, contact our support team or use the available account update facility.",
          },
          {
            q: "How long does KYC verification take?",
            a: "The time varies depending on the documents submitted, the type of verification and the response from the authorised verification partner.",
          },
          {
            q: "What happens if I do not complete KYC?",
            a: "You may not be able to access services that require identity verification, and certain account features may remain restricted until verification is completed.",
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

export default function KYCPolicy() {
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
            Identity &amp; Security
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">KYC Policy</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            How identity verification works for customers, retailers, and business partners
            accessing eligible finUnique services.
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
                  {kycSections.map((section) => {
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
              {kycSections.map((section, index) => (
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
