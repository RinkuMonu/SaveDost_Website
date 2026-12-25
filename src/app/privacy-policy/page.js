"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Shield,
  Database,
  UserCheck,
  Share2,
  Lock,
  Clock,
  Cookie,
  Baby,
  Phone,
  RefreshCw,
  FileText,
  Fingerprint,
  HelpCircle,
} from "lucide-react";

const InfoIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
    <path d="M12 16V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M12 8H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const collectionRows = [
  {
    category: "Account Details",
    info: "Name, mobile number and email address",
    purpose: "To register your account and communicate with you about our services.",
  },
  {
    category: "Identity and KYC",
    info: "PAN, date of birth, address and identity verification documents",
    purpose: "To complete KYC checks and verify customer details.",
  },
  {
    category: "Payment Details",
    info: "Bank account number, IFSC, UPI ID, transaction records and wallet balance",
    purpose: "To handle payments, refunds, transfers and settlements.",
  },
  {
    category: "Service Details",
    info: "Mobile number, consumer number, FASTag details, vehicle number and traveller information",
    purpose: "To process recharges, bill payments and bookings.",
  },
  {
    category: "Loan, Insurance and Credit Details",
    info: "Income, employment, nominee and policy information, along with credit reports where you have provided consent",
    purpose: "To assist with the loan, insurance or credit services you request.",
  },
  {
    category: "Retailer and Business Details",
    info: "Shop name, company information, GSTIN and settlement account details",
    purpose: "To register retailers and manage business transactions.",
  },
  {
    category: "Device and Usage Details",
    info: "IP address, device information, application version and pages visited",
    purpose: "To understand how our services are being used and identify technical or security issues.",
  },
];

const privacySections = [
  {
    id: "introduction",
    icon: <FileText />,
    title: "Introduction",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          At finUnique, we handle different kinds of transactions every day, from mobile recharges
          and bill payments to money transfers and other financial services. During these
          activities, we receive certain information from our customers. We understand that this
          information is personal, and it should be handled responsibly.
        </p>
        <p>
          This Privacy Policy explains what information we collect when you use our services, why we
          need it and how it is handled. It also covers the choices available to you if you want to
          access, correct or delete your information.
        </p>
        <p>
          The policy applies to our website, <strong>finuniques.in</strong>, the finUnique mobile
          application and related services operated by <strong>Finunique Small Private Limited</strong>.
          Our registered business address is Plot No 97, Dakshinpuri - I, Shrikishan, Sanganer,
          Jagatpura, Jaipur, Rajasthan, India - 302017. In this document, the terms &quot;finUnique&quot;,
          &quot;we&quot;, &quot;our&quot; and &quot;us&quot; refer to the company.
        </p>
      </div>
    ),
  },
  {
    id: "information-we-collect",
    icon: <Database />,
    title: "Information We Collect",
    content: (
      <div className="space-y-5 text-[15px] leading-7 text-slate-600">
        <p>
          The details we ask for depend on the service you choose. A customer making a mobile
          recharge does not need to provide the same information as someone applying for a financial
          product or completing KYC verification.
        </p>
        <div className="overflow-x-auto rounded-xl border border-[#d7e9ed]">
          <table className="w-full min-w-[600px] text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
            <thead className="bg-[#0C3D4C] text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Information We May Collect</th>
                <th className="px-4 py-3 font-semibold">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3f0f3] bg-white">
              {collectionRows.map((row) => (
                <tr key={row.category} className="hover:bg-[#f7fbfc]">
                  <td className="px-4 py-3.5 font-bold text-[#0C3D4C]">{row.category}</td>
                  <td className="px-4 py-3.5 text-slate-600">{row.info}</td>
                  <td className="px-4 py-3.5 text-slate-600">{row.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-xl border border-[#d7e9ed] bg-[#f4fafb] p-4 text-sm text-slate-600">
          We may also request permission to use certain features on your device. For example,
          location access may be needed for a location-based service, while camera access may be
          required when uploading documents. Contact access will only be requested if a particular
          feature requires it. These permissions are requested when needed, and you can decide
          whether to allow them through your device settings.
        </div>
      </div>
    ),
  },
  {
    id: "aadhaar-and-biometric-data",
    icon: <Fingerprint />,
    title: "Aadhaar and Biometric Data",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Some of our services, particularly AePS transactions, require Aadhaar-based identity
          verification.
        </p>
        <p>
          For this purpose, an authorised service partner may verify your identity using your
          fingerprint or another permitted biometric method. The verification is carried out as part
          of the transaction and is not intended for any unrelated activity.
        </p>
        <p className="rounded-xl border border-[#cde4ea] bg-[#eef7f9] px-4 py-3 font-semibold text-[#0C3D4C]">
          finUnique does not store your fingerprint or biometric information.
        </p>
      </div>
    ),
  },
  {
    id: "how-we-use-your-information",
    icon: <RefreshCw />,
    title: "How We Use Your Information",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          The information collected through our website, application and services is used to carry
          out the activities you request and to manage your account. For example, we use it when
          processing a recharge, confirming a payment, completing a KYC check or responding to a
          customer complaint.
        </p>
        <ul className="space-y-2.5">
          {[
            "To create your account and maintain your customer details.",
            "To process transactions and provide payment confirmations, receipts and updates.",
            "To check customer identity and prevent fraudulent or unauthorised activities.",
            "To investigate failed transactions and resolve service-related complaints.",
            "To maintain records needed for taxation, audits and regulatory requirements.",
            "To identify technical problems and make improvements to our website and application.",
            "To send information about new services, offers and promotions where you have agreed to receive such communication.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          We do not use personal information without a valid reason. Depending on the activity, its
          use will be based on your consent, your request for a service or another lawful basis
          available under applicable Indian law.
        </p>
      </div>
    ),
  },
  {
    id: "who-we-share-data-with",
    icon: <Share2 />,
    title: "Who We Share Data With",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          Some finUnique services involve other organisations. A payment, for instance, may require
          coordination with a bank or payment network, while a bill payment needs information to be
          passed to the relevant biller. For this reason, certain customer details may be shared
          with the organisations involved in delivering the requested service:
        </p>
        <ul className="space-y-2.5">
          {[
            "Banks and payment service providers: For processing payments, money transfers, refunds and settlements.",
            "Telecom operators and billers: For completing mobile recharges and utility payments.",
            "Travel and booking companies: Where customer information is needed to complete a booking.",
            "Lenders and insurance companies: When you choose to use loan, insurance or credit-related services.",
            "Technology and verification providers: For KYC checks, identity verification, cloud services, customer communication and analytics.",
            "Government and regulatory authorities: When information is required under applicable laws, legal notices or official orders.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          We do not sell customer information to third parties. When sharing is necessary, we limit
          it to the details required for the relevant activity. Our payment-related activities,
          including Bharat Bill Payment System (BBPS) transactions, are also subject to applicable
          requirements issued by the Reserve Bank of India (RBI), National Payments Corporation of
          India (NPCI) and Unique Identification Authority of India (UIDAI).
        </p>
        <p>
          In the event of a merger, acquisition or transfer of business, relevant customer
          information may be transferred to the succeeding organisation, subject to applicable legal
          requirements and privacy safeguards. Please remember that third-party websites and payment
          gateways linked through our platform operate independently.
        </p>
      </div>
    ),
  },
  {
    id: "cookies-and-analytics",
    icon: <Cookie />,
    title: "Cookies and Analytics",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          When you visit finuniques.in, certain information about your browsing activity may be
          collected through cookies and similar technologies. These help the website remember basic
          preferences, maintain login sessions and understand which sections visitors use. We may
          also use analytics services to see how people interact with our website and identify areas
          that need improvement.
        </p>
        <p>
          You can clear or block cookies through your browser settings. Keep in mind that disabling
          them may affect certain website features, particularly those that rely on saved
          preferences or login sessions.
        </p>
      </div>
    ),
  },
  {
    id: "data-security",
    icon: <Lock />,
    title: "Data Security",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          We take steps to protect the information customers share with us. This includes using
          security measures such as encryption during data transmission, restricted access to
          information and internal procedures for handling customer records. Access to personal
          information is limited to authorised personnel and service providers who need it for
          their work.
        </p>
        <p>
          Despite these precautions, storing or sending information electronically always carries
          some risk. No website, application or online transaction can be considered completely
          secure.
        </p>
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
          Customers should also take care of their account credentials. Never disclose your OTP,
          UPI PIN, password or CVV to anyone, including when someone claims to be calling on behalf
          of finUnique.
        </p>
      </div>
    ),
  },
  {
    id: "data-retention",
    icon: <Clock />,
    title: "How Long We Keep Your Information",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          We do not keep customer information indefinitely. The period depends on why the
          information was collected and whether there is a legal or regulatory requirement to retain
          it. For example, transaction records and KYC-related documents may need to be maintained
          for a prescribed period, even if a customer has stopped using the application or
          requested account closure.
        </p>
        <p>
          Once the information is no longer required, we take steps to delete it or remove details
          that identify the individual, wherever legally permitted. Closing your finUnique account
          therefore does not necessarily mean that every associated record will be deleted
          immediately.
        </p>
      </div>
    ),
  },
  {
    id: "your-rights-and-choices",
    icon: <UserCheck />,
    title: "Your Rights and Choices",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          You can contact us if you want to know what personal information we hold about you or if
          something in your details needs to be changed. Subject to applicable laws, you may
          request:
        </p>
        <ul className="space-y-2.5">
          {[
            "A summary of the personal information we have collected and how it is being used.",
            "Correction or updating of information that is incorrect or incomplete.",
            "Deletion of personal information that we are no longer required to retain.",
            "Withdrawal of consent for activities that depend on your consent.",
            "Nomination of another individual to exercise your rights in the event of your death or incapacity, as permitted by law.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          To submit a request, write to <strong>support@finuniques.in</strong> from your registered
          email address. You may also mention your registered mobile number to help us identify your
          account. Before making changes or sharing account information, we may ask for additional
          details to confirm your identity. Please note that withdrawing consent may affect your
          ability to continue using certain services.
        </p>
      </div>
    ),
  },
  {
    id: "childrens-privacy",
    icon: <Baby />,
    title: "Children's Privacy",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Our financial services are intended for adults aged 18 years and above. We do not knowingly
          collect personal information from children without the verifiable consent of a parent or
          lawful guardian where required under applicable law.
        </p>
        <p>
          If we become aware that information has been collected without the required consent, we
          will take appropriate steps in accordance with applicable legal requirements.
        </p>
      </div>
    ),
  },
  {
    id: "grievance-officer",
    icon: <Phone />,
    title: "Grievance Officer and Contact",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          If you have a concern about your personal information, believe that something has been
          handled incorrectly or simply need clarification about this policy, you can contact our
          Grievance Officer:
        </p>
        <div className="grid gap-3 rounded-xl border border-[#d7e9ed] bg-[#f4fafb] p-5 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Contact</p>
            <p className="mt-1 font-bold text-[#0C3D4C]">
              Grievance Officer, Finunique Small Private Limited
            </p>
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
        <p>
          Once we receive your complaint, our team will review the matter and respond within the
          timeframe required by applicable law. If the issue remains unresolved, you may exercise
          the remedies available to you under Indian law, including approaching the Data Protection
          Board of India when the relevant provisions become applicable.
        </p>
      </div>
    ),
  },
  {
    id: "changes-to-this-policy",
    icon: <Shield />,
    title: "Changes to This Policy",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          This Privacy Policy may need to be revised when we introduce new services, change how
          certain features work or when applicable laws and regulations are updated. Whenever a
          revision is made, we will publish the latest version on this page and update the date
          mentioned at the beginning of the document.
        </p>
        <p>
          If a change has a significant effect on the way customer information is handled, we will
          take appropriate steps to communicate it. Customers can revisit this page whenever they
          want to check the latest version of our privacy practices.
        </p>
      </div>
    ),
  },
  {
    id: "privacy-policy-faqs",
    icon: <HelpCircle />,
    title: "Privacy Policy FAQs",
    content: (
      <div className="space-y-3">
        {[
          {
            q: "Does finUnique sell my personal data?",
            a: "No. We do not sell customer information. Certain details may be shared with banks, payment partners, service providers and other organisations when needed to complete a transaction or provide a service.",
          },
          {
            q: "Can I delete my finUnique account?",
            a: "Yes. If you no longer wish to use finUnique, you can send an account closure request to support@finuniques.in. Please note that some financial, transaction and KYC records may have to be retained even after account closure.",
          },
          {
            q: "Does finUnique store my fingerprint?",
            a: "No. For AePS and other applicable identity checks, your fingerprint is used for verification through authorised partners. finUnique does not store your fingerprint or biometric information.",
          },
          {
            q: "How can I ask about the personal information linked to my account?",
            a: "Contact support@finuniques.in from your registered details and describe your request. The team may need to verify your identity before responding.",
          },
          {
            q: "How is information shared to complete a transaction?",
            a: "Information needed to process a request may be shared with the relevant bank, payment partner, service provider, or authorised verification partner.",
          },
          {
            q: "How can I contact finUnique about privacy?",
            a: "Email support@finuniques.in with your privacy question. Do not include passwords, OTPs, UPI PINs, or other authentication credentials.",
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

export default function Privacy() {
  const [activeSection, setActiveSection] = useState("introduction");
  const sectionRefs = useRef([]);
  const faqSection = privacySections.find(
    (section) => section.id === "privacy-policy-faqs"
  );
  const faqSectionIndex = privacySections.indexOf(faqSection);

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
            <Shield size={14} />
            Trust &amp; Transparency
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            Learn how finUnique collects, protects, and responsibly uses your information.
          </p>
        </div>
      </div>

      <section className="bg-[#f4fafb] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-5xl">
          {/* Main Content */}
          <main>
              <div className="mb-6 overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_10px_28px_rgba(12,61,76,0.06)]">
                <div className="border-b border-[#e3f0f3] bg-[#f7fbfc] p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0C3D4C] text-white">
                      <FileText size={22} />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
                        Official Document
                      </p>
                      <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">
                        finUnique Privacy Policy
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">
                        Please review the details below to understand your choices and our
                        responsibilities.
                      </p>
                    </div>
                  </div>
                </div>
                <dl className="grid gap-px bg-slate-100 sm:grid-cols-3">
                  <div className="bg-white p-5 sm:p-6">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Effective Date
                    </dt>
                    <dd className="mt-2 font-bold text-[#0C3D4C]">28 September 2025</dd>
                  </div>
                  <div className="bg-white p-5 sm:p-6">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Last Updated
                    </dt>
                    <dd className="mt-2 font-bold text-[#0C3D4C]">23 December 2026</dd>
                  </div>
                  <div className="bg-white p-5 sm:p-6">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Brand &amp; Operator
                    </dt>
                    <dd className="mt-2 font-bold text-[#0C3D4C]">
                      finUnique (Finunique Small Pvt. Ltd.)
                    </dd>
                  </div>
                </dl>
              </div>

              {privacySections
                .filter((section) => section.id !== "privacy-policy-faqs")
                .map((section, index) => (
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

          {/* Additional Info Card */}
          <div className="relative mt-10 grid w-full overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#0C3D4C_0%,#07566b_100%)] text-white shadow-[0_20px_50px_rgba(12,61,76,0.22)] md:grid-cols-[1.35fr_0.65fr]">
            <div
              className="absolute -left-16 -top-20 h-56 w-56 rounded-full border-[35px] border-white/[0.035]"
              aria-hidden="true"
            />
            <div className="relative flex gap-5 p-7 sm:p-9 lg:p-10">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-inner backdrop-blur-sm">
                <InfoIcon className="h-6 w-6 text-[#8ee3ee]" />
              </div>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8ee3ee]">
                  Privacy support
                </p>
                <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Need More Information?
                </h3>
                <p className="mt-3 max-w-2xl leading-7 text-slate-200">
                  If you have any questions about our privacy practices or how we handle your data,
                  please do not hesitate to contact our privacy team.
                </p>
              </div>
            </div>
            <div className="relative flex items-center border-t border-white/10 bg-black/10 p-7 sm:p-9 md:border-l md:border-t-0 lg:p-10">
              <div className="w-full">
                <p className="mb-4 text-sm leading-6 text-slate-300">
                  Our team is ready to help with privacy-related questions.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-white px-6 py-3.5 font-bold text-[#0C3D4C] shadow-[0_10px_25px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e9f7f9] hover:shadow-[0_14px_30px_rgba(0,0,0,0.22)]"
                >
                  Contact Privacy Team
                </Link>
              </div>
            </div>
            {faqSection && (
              <div
                id={faqSection.id}
                ref={(el) => (sectionRefs.current[faqSectionIndex] = el)}
                className={`scroll-mt-28 mb-5 rounded-2xl border bg-white p-5 transition-all duration-300 sm:p-7 ${
                  activeSection === faqSection.id
                    ? "border-[#80cbd8] shadow-[0_14px_35px_rgba(2,99,129,0.11)]"
                    : "border-[#e1ecee] shadow-[0_7px_22px_rgba(12,61,76,0.05)] hover:border-[#b9dce3] hover:shadow-[0_12px_30px_rgba(12,61,76,0.09)]"
                }`}
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e6f5f7] text-[#026381] [&_svg]:h-6 [&_svg]:w-6">
                    <span>{faqSection.icon}</span>
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0C3D4C] sm:text-2xl">
                    {faqSection.title}
                  </h2>
                </div>
                <div>{faqSection.content}</div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
