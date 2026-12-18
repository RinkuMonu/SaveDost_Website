import ServiceBanner from "../../../components/ServiceBanner";
import ContactBanner from "../../../components/ContactBanner";
import FAQ from "../../../components/Bike Insurance/FAQ";
import { ShieldCheck, FileCheck2, ScanFace, Building2, BadgeCheck, LockKeyhole } from "lucide-react";

export const metadata = {
  title: "Identity & KYC Verification | finUnique",
  description: "Explore digital identity and KYC verification services for individuals and businesses with secure, consent-based checks.",
};

const checks = [
  { icon: BadgeCheck, title: "Individual Identity Checks", items: ["PAN verification", "Aadhaar masking/consented verification", "Driving licence, Voter ID, Passport", "Bank account & VPA/UPI verification"] },
  { icon: Building2, title: "Business Verification", items: ["GST, MCA, DIN verification", "Udhyam Aadhaar & FSSAI", "IEC, LEI, TAN checks", "Company/CIN/TAN fetch utilities"] },
  { icon: ScanFace, title: "Fraud & OCR Checks", items: ["Face match & liveness", "Name match & bank statement analyser", "OCR for PAN/Aadhaar/DL/Passport/Cheque", "Document detection utilities"] },
  { icon: ShieldCheck, title: "Records & Utilities", items: ["Credit report & court/crime checks*", "EPFO/ITR/profile checks*", "IFSC, pincode, IMEI, card validator", "Email authentication & geo utilities"] },
];

const faqs = [
  { question: "What is Identity & KYC verification?", answer: "It includes consent-based digital checks to verify individual or business identity details through supported providers." },
  { question: "Is user consent required?", answer: "Yes. Consent-based checks should only be performed with appropriate user authorization and applicable legal requirements." },
  { question: "Are all checks available instantly?", answer: "Availability depends on provider integration, documentation, due diligence, and approval requirements. This page shows frontend sample/service information." },
];

export default function Page() {
  const data = {
    id: 1, subheading: "IDENTITY & KYC", heading: "Digital Identity & KYC Verification",
    description: "Quick, consent-based digital checks for individuals and businesses. Verify identity, documents, and business details through supported verification services.",
    bgImage: "/pan/panbg.png", centerImage: "/image/panimg-23d.png", buttonText: "Explore Verification", buttonHref: "#verification-services",
  };
  return (
    <main>
      <ServiceBanner data={data} />
      <section id="verification-services" className="scroll-mt-24 bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">Verification Services</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">Consent-based checks, built for trust</h2>
            <p className="mt-3 text-base leading-7 text-slate-600">Service availability is subject to consent, provider availability, documentation, due diligence, and approval.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {checks.map(({ icon: Icon, title, items }) => (
              <article key={title} className="rounded-2xl border border-[#d7e9ed] bg-[#f7fbfc] p-6 shadow-sm">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#dff3f7] text-[#027f9f]"><Icon size={23} /></span>
                <h3 className="mt-5 text-xl font-extrabold text-[#0C3D4C]">{title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">{items.map((i) => <li key={i} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0289ad]" />{i}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-[#d7e9ed] bg-[#eff9fb] p-5 text-sm text-slate-600 flex gap-3"><LockKeyhole className="shrink-0 text-[#026381]" size={20} /><p>*Some checks may require explicit consent, legal eligibility, and authorized provider access. Displayed as frontend service capability information.</p></div>
        </div>
      </section>
      <FAQ faqs={faqs} subheading="Common questions about identity and KYC verification." />
      <ContactBanner />
    </main>
  );
}
