"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  FileText,
  UserCheck,
  Lock,
  CreditCard,
  Store,
  BadgeCheck,
  Share2,
  Ban,
  Receipt,
  RefreshCw,
  Copyright,
  Globe,
  Scale,
  UserX,
  AlertTriangle,
  Eye,
  Clock,
  Gavel,
  Phone,
  HelpCircle,
} from "lucide-react";

const termsSections = [
  {
    id: "introduction",
    icon: <FileText />,
    title: "Introduction",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Welcome to finUnique. These Terms of Use explain the conditions that apply when you visit
          our website, use our mobile application or access any of the services we provide.
        </p>
        <p>
          finUnique is operated by <strong>Finunique Small Private Limited</strong>, Plot No 97,
          Dakshinpuri - I, Shrikishan, Sanganer, Jagatpura, Jaipur, Rajasthan, India - 302017.
          Throughout these terms, &quot;finUnique&quot;, &quot;we&quot;, &quot;our&quot; and
          &quot;us&quot; refer to the company.
        </p>
        <p>
          By registering an account, accessing our platform or using any of our services, you agree
          to follow these terms. If you do not agree with any part of them, please discontinue using
          the platform. We recommend reading these terms before making a transaction or using any
          financial service through finUnique.
        </p>
      </div>
    ),
  },
  {
    id: "about-our-services",
    icon: <RefreshCw />,
    title: "1. About Our Services",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          finUnique provides a digital platform through which customers and registered retailers can
          access various payment and financial services. Depending on availability and eligibility,
          our services may include:
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            "Mobile and DTH recharges",
            "Electricity, water, gas and other utility bill payments",
            "FASTag recharge and related services",
            "Money transfers and payment facilities",
            "Aadhaar Enabled Payment System (AePS)",
            "Bharat Bill Payment System (BBPS) services",
            "Travel bookings and related facilities",
            "Loan, insurance and other financial product enquiries",
            "Retailer and merchant services",
          ].map((item) => (
            <li key={item} className="flex gap-2.5">
              <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          The services available to you may depend on your location, account type, verification
          status and the availability of our service partners. Some facilities are provided with the
          help of banks, payment networks, billers and other authorised service providers. Their
          applicable terms and requirements may also apply when you use those services.
        </p>
      </div>
    ),
  },
  {
    id: "who-can-use",
    icon: <UserCheck />,
    title: "2. Who Can Use finUnique?",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          Our platform is intended for individuals who are legally capable of entering into a
          binding agreement under Indian law. To create an account and use our services, you must:
        </p>
        <ul className="space-y-2">
          {[
            "Be at least 18 years old.",
            "Provide correct and complete information during registration.",
            "Have the legal authority to use the payment method or account details you provide.",
            "Complete identity verification wherever it is required.",
            "Follow applicable Indian laws and the instructions provided on our platform.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          If you register on behalf of a business, shop or organisation, you confirm that you have
          permission to act on its behalf. We may ask for additional documents or information if a
          particular service requires further verification.
        </p>
      </div>
    ),
  },
  {
    id: "account-registration",
    icon: <FileText />,
    title: "3. Account Registration and Information",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Certain finUnique services require you to create an account before they can be used. During
          registration, we may ask for details such as your name, mobile number, email address and
          other information needed to set up your account.
        </p>
        <p>
          Please make sure that the information you provide is accurate and up to date. If your
          mobile number, email address or other account details change, you should update them
          through the available account settings or contact our support team.
        </p>
        <p>
          We may restrict access to certain services if the information provided is incomplete,
          incorrect or cannot be verified. You should not create accounts using someone else&apos;s
          identity or allow another person to use your account without proper authorisation.
        </p>
      </div>
    ),
  },
  {
    id: "account-security",
    icon: <Lock />,
    title: "4. Account Security",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          Your login credentials and verification details are your responsibility. Please take
          reasonable precautions to keep your account safe:
        </p>
        <ul className="space-y-2">
          {[
            "Do not share your password, OTP or other login credentials.",
            "Never disclose your UPI PIN, ATM PIN or CVV to anyone.",
            "Use a secure device when accessing your account.",
            "Inform us if you notice a transaction or account activity that you did not authorise.",
            "Log out when using finUnique on a shared device.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          If you believe someone has accessed your account without permission, contact us as soon as
          possible. We may temporarily restrict account access if we notice unusual activity or have
          reason to believe that an account has been compromised.
        </p>
      </div>
    ),
  },
  {
    id: "payment-and-recharge-services",
    icon: <CreditCard />,
    title: "5. Using Our Payment and Recharge Services",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          When you make a recharge, pay a bill or initiate another transaction through finUnique, you
          are responsible for checking the details before confirming the request. This includes
          verifying the mobile number, consumer number, account details, amount and other
          information relevant to the transaction.
        </p>
        <p>
          Once a transaction has been submitted to the concerned service provider, it may not be
          possible to cancel or reverse it. We process requests through our payment partners, banks,
          billers and other service providers, and completion time depends on their systems.
        </p>
        <p>
          A transaction may sometimes remain pending even after the payment amount has been
          deducted. Please contact our support team if a payment is deducted but the requested
          service is not received.
        </p>
      </div>
    ),
  },
  {
    id: "payments-wallet-transactions",
    icon: <ShieldCheck />,
    title: "6. Payments, Wallet and Transactions",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          All payments made through finUnique must be completed using supported payment methods
          (such as UPI, bank transfers, cards, or other supported options) and in accordance with the
          instructions displayed on the platform. When using payment or wallet-related facilities,
          you agree that:
        </p>
        <ul className="space-y-2">
          {[
            "You will use a valid payment method that you are authorised to operate.",
            "You will provide the correct details required to complete the transaction.",
            "You will not use the platform for fraudulent payments or unauthorised transfers.",
            "You will check the transaction amount before confirming payment.",
            "You will cooperate with any verification required for a payment or settlement.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          Applicable service charges, transaction fees or other costs will be displayed where
          relevant before you complete the transaction. Wallet balances, where offered, are subject
          to the specific terms of the relevant wallet facility and should not be treated as a bank
          deposit unless expressly provided otherwise.
        </p>
      </div>
    ),
  },
  {
    id: "retailer-responsibilities",
    icon: <Store />,
    title: "7. Retailer and Merchant Responsibilities",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>
          finUnique may offer separate facilities for retailers, merchants and business partners. If
          you register as a retailer or merchant, you are responsible for the information and
          documents submitted during onboarding. You must also:
        </p>
        <ul className="space-y-2">
          {[
            "Provide genuine business and KYC details.",
            "Use the retailer account only for authorised business activities.",
            "Follow the transaction procedures provided by finUnique.",
            "Keep customer information confidential.",
            "Avoid processing transactions that are suspicious, fraudulent or prohibited by law.",
            "Maintain any records required for your business activities.",
            "Follow the applicable settlement and payment instructions.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          Retailers must not collect customer information for purposes unrelated to the service being
          provided. Accounts may be restricted or suspended if we identify suspicious transactions,
          misuse or violations of these terms.
        </p>
      </div>
    ),
  },
  {
    id: "kyc-verification",
    icon: <BadgeCheck />,
    title: "8. KYC and Identity Verification",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Certain services require identity verification before they can be activated or used.
          Depending on the service, we may request PAN details, Aadhaar-based verification, address
          information, business documents or other permitted KYC records.
        </p>
        <p>
          You agree to provide genuine and valid information during this process. If the submitted
          information cannot be verified, we may be unable to provide the requested service and may
          restrict access until the verification issue is resolved.
        </p>
      </div>
    ),
  },
  {
    id: "third-party-services",
    icon: <Share2 />,
    title: "9. Third-Party Services",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Some features available on finUnique are supported by external service providers,
          including banks, telecom operators, billers, payment gateways, insurance companies,
          lenders, travel providers and verification agencies.
        </p>
        <p>
          These organisations operate their own systems and may have separate terms, conditions and
          privacy policies. finUnique is not responsible for independent changes made to third-party
          services, their availability or their separate terms, though we will assist with queries
          relating to transactions initiated through our platform within the scope of our role.
        </p>
      </div>
    ),
  },
  {
    id: "prohibited-activities",
    icon: <Ban />,
    title: "10. Services We Do Not Allow",
    content: (
      <div className="space-y-4 text-[15px] leading-7 text-slate-600">
        <p>Our platform must only be used for lawful and authorised activities. You must not:</p>
        <ul className="space-y-2">
          {[
            "Carry out fraudulent transactions or attempt to cheat another person.",
            "Use stolen cards, bank accounts or payment credentials.",
            "Provide false identity or KYC information.",
            "Access another person's account without permission.",
            "Misuse retailer or merchant facilities.",
            "Interfere with the website, application or connected systems.",
            "Upload harmful files or attempt to introduce malicious software.",
            "Copy, modify or misuse our platform without permission.",
            "Conduct activities that violate applicable laws or regulatory requirements.",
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
    id: "fees-charges-taxes",
    icon: <Receipt />,
    title: "11. Fees, Charges and Taxes",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Some finUnique services may involve transaction charges, convenience fees, commissions or
          other applicable costs. Where a fee applies, the relevant amount or charge information will
          be communicated through the platform or applicable service terms.
        </p>
        <p>
          Customers and retailers are responsible for any taxes or statutory charges applicable to
          their transactions, as required by law. We may revise our service charges when necessary
          and communicate applicable changes through the platform.
        </p>
      </div>
    ),
  },
  {
    id: "refunds-cancellations",
    icon: <RefreshCw />,
    title: "12. Refunds, Cancellations and Failed Transactions",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          Refunds and cancellations are handled according to the nature of the transaction and the
          rules of the concerned payment partner, bank, biller or service provider. Please keep your
          transaction ID or payment reference number when reporting an issue.
        </p>
        <p>
          A refund may not be available in every situation—for example, a successfully completed
          mobile recharge or bill payment may not be reversible once processed. Where a transaction
          has failed or the service has not been delivered, we will assist and coordinate with the
          relevant service provider.
        </p>
      </div>
    ),
  },
  {
    id: "intellectual-property",
    icon: <Copyright />,
    title: "13. Intellectual Property Rights",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          The finUnique website and application contain content and materials that belong to us or
          are used with permission, including our brand name, logo, website design, application
          interface, text, graphics, images and software.
        </p>
        <p>
          You must not reproduce, distribute, modify, publish or commercially use our content or
          software without prior written permission from the respective rights holder.
        </p>
      </div>
    ),
  },
  {
    id: "platform-availability",
    icon: <Globe />,
    title: "14. Website and Application Availability",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          We work to keep finUnique accessible, but uninterrupted availability cannot always be
          guaranteed due to scheduled maintenance, network issues, banking/payment partner system
          issues, technical failures, security restrictions, or events beyond our reasonable control.
        </p>
        <p>
          We may also update, modify or discontinue certain features when required for operational,
          technical or regulatory reasons.
        </p>
      </div>
    ),
  },
  {
    id: "limitation-of-liability",
    icon: <Scale />,
    title: "15. Limitation of Liability",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          To the extent permitted by applicable law, finUnique will not be responsible for losses
          arising from incorrect information entered by a customer, unauthorised account access
          caused by sharing credentials, delays or failures in third-party banking/payment systems,
          network interruptions, or misuse of the platform.
        </p>
        <p>
          Nothing in these terms excludes liability where such exclusion is not permitted under
          applicable Indian law, nor do these provisions affect statutory consumer rights.
        </p>
      </div>
    ),
  },
  {
    id: "suspension-closure",
    icon: <UserX />,
    title: "16. Suspension or Closure of Accounts",
    content: (
      <div className="space-y-3 text-[15px] leading-7 text-slate-600">
        <p>
          We reserve the right to restrict, suspend or close an account if incorrect or misleading
          information has been provided, an account is involved in suspicious or fraudulent
          transactions, KYC requirements are incomplete, these terms are violated, or we receive a
          valid legal or regulatory instruction.
        </p>
        <p>
          You can also request account closure by contacting our support team. Any pending
          transactions, outstanding obligations or records that must be retained by law will be
          handled according to applicable requirements.
        </p>
      </div>
    ),
  },
  {
    id: "indemnification",
    icon: <AlertTriangle />,
    title: "17. Indemnification",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        You agree to use finUnique responsibly and follow the conditions explained in these terms.
        To the extent permitted by law, you may be held responsible for losses, claims or expenses
        arising from your unlawful activities, misuse of the platform, violation of these terms or
        infringement of another person&apos;s rights.
      </p>
    ),
  },
  {
    id: "privacy-personal-info",
    icon: <Eye />,
    title: "18. Privacy and Personal Information",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        Your use of finUnique also involves the collection and handling of personal information. By
        using our services, you acknowledge that your personal information will be handled in
        accordance with our{" "}
        <Link href="/privacy-policy" className="font-bold text-[#026381] underline">
          Privacy Policy
        </Link>{" "}
        and applicable data protection laws.
      </p>
    ),
  },
  {
    id: "changes-to-terms",
    icon: <Clock />,
    title: "19. Changes to These Terms",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        We may update these Terms of Use to reflect new features, operational requirements or
        changes in applicable laws. Whenever a revision is made, the updated version will be
        published on this page with a revised date. Your continued use of finUnique after revised
        terms become effective will be subject to the updated terms.
      </p>
    ),
  },
  {
    id: "governing-law",
    icon: <Gavel />,
    title: "20. Governing Law and Jurisdiction",
    content: (
      <p className="text-[15px] leading-7 text-slate-600">
        These Terms of Use are governed by the laws of India. Subject to applicable legal
        requirements and the jurisdiction of competent consumer and regulatory authorities, courts
        in Jaipur, Rajasthan, shall have jurisdiction over disputes arising from these terms.
      </p>
    ),
  },
  {
    id: "contact-us",
    icon: <Phone />,
    title: "21. Contact Us",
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
    id: "terms-faqs",
    icon: <HelpCircle />,
    title: "Terms of Use FAQs",
    content: (
      <div className="space-y-3">
        {[
          {
            q: "Do I need an account to use finUnique?",
            a: "Some services may be available without registration, while others require you to create an account and complete verification. The requirements depend on the service you want to use.",
          },
          {
            q: "Can I cancel a transaction after making a payment?",
            a: "It depends on the transaction status and the service provider's rules. Once a recharge or bill payment has been successfully processed, cancellation may not be possible.",
          },
          {
            q: "What should I do if money is deducted but the transaction is pending?",
            a: "Keep your transaction reference number and contact our support team. We can help check the status with the concerned payment partner or service provider.",
          },
          {
            q: "Can I use my finUnique account for someone else's transactions?",
            a: "You should only initiate transactions that you are authorised to make, using valid payment methods and information provided with the necessary permission.",
          },
          {
            q: "What happens if I violate the Terms of Use?",
            a: "Depending on the nature of the violation, we may restrict certain features, suspend your account or close it. Serious cases may also be reported to the appropriate authorities.",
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

export default function TermsOfUse() {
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
            User Agreement
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            The terms and conditions that apply when you access finUnique and use its supported
            services.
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
                  {termsSections.map((section) => {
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
              {termsSections.map((section, index) => (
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
