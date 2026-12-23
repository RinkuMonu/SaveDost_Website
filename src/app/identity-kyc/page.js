import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import ServiceBanner from "../../../components/ServiceBanner";
import ContactBanner from "../../../components/ContactBanner";
import FAQ from "../../../components/Bike Insurance/FAQ";
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  FileCheck2,
  LockKeyhole,
  ScanFace,
  ShieldCheck,
} from "lucide-react";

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
  {
    question: "What is Identity & KYC verification?",
    answer:
      "It includes consent-based digital checks to verify individual or business identity details, documents, and bank accounts through supported verification providers.",
  },
  {
    question: "Is user consent required before running a verification?",
    answer:
      "Yes. Consent-based checks should only be performed with explicit user authorisation and in compliance with applicable legal and regulatory requirements.",
  },
  {
    question: "What is the difference between OCR and live verification?",
    answer:
      "OCR extracts text fields from an uploaded ID image or cheque to reduce manual typing, while verification cross-checks submitted details against supported authoritative records.",
  },
  {
    question: "Why is Aadhaar masking important?",
    answer:
      "Masking hides the first 8 digits of an Aadhaar number in stored copies so only the last 4 digits remain visible, helping reduce privacy exposure during document handling.",
  },
  {
    question: "Are all business verification checks available instantly?",
    answer:
      "Turnaround depends on provider availability, consent, documentation, due diligence, and applicable approval criteria. Some checks may return asynchronous results.",
  },
  {
    question: "Can businesses verify vendors and bank accounts in one workflow?",
    answer:
      "Yes—combining entity checks (like GST/CIN/UDYAM) with bank account/VPA verification helps reduce onboarding friction and payout errors before releasing funds.",
  },
  {
    question: "Which common documents are checked during KYC verification?",
    answer:
      "Depending on the service, checks may cover PAN, Aadhaar/OVD address proof, bank account/IFSC, GST registration, or business incorporation documents.",
  },
  {
    question: "Why might an accurate document still fail an automated check?",
    answer:
      "Common reasons include glare/blur on scans, name initials differing from official databases, married-name mismatches, or temporary source-database downtime.",
  },
  {
    question: "How should businesses handle customer KYC documents safely?",
    answer:
      "Collect documents only with informed consent, restrict access to authorised staff, avoid storing raw ID images in public chats, and comply with Indian data-protection rules.",
  },
];

function Page() {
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

          <div className="mt-12 overflow-hidden rounded-2xl border border-[#d7e9ed] bg-white shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
            <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
              <h3 className="text-xl font-extrabold text-[#0C3D4C]">
                Individual KYC vs Business KYB verification
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Understand the documents and checks typically combined for each onboarding type.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#0c3d4c] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Dimension</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Individual KYC</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Business KYB</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3f0f3]">
                  {[
                    ["Primary identifiers", "PAN, masked Aadhaar, DL, Voter ID, Passport", "GSTIN, CIN/MCA, Udyam, FSSAI, TAN"],
                    ["Financial validation", "Bank account & UPI VPA name match", "Entity bank account & authorised signatory checks"],
                    ["Fraud & biometric checks", "Face match, liveness & document OCR", "Director DIN, entity status & bank statement analysis"],
                    ["Typical use cases", "Customer wallets, lending, insurance & agents", "Merchant onboarding, vendors & B2B payouts"],
                  ].map(([dim, kyc, kyb]) => (
                    <tr key={dim} className="hover:bg-[#f7fbfc]">
                      <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">{dim}</th>
                      <td className="px-6 py-4 text-slate-600">{kyc}</td>
                      <td className="px-6 py-4 text-slate-600">{kyb}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 rounded-[26px] bg-[#0C3D4C] p-6 text-white sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              Verification Workflow
            </p>
            <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              How consent-based digital verification works
            </h3>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["STEP 01", "Obtain User Consent", "Explain what is being verified and capture explicit authorisation before querying any record."],
                ["STEP 02", "Capture Minimal Data", "Collect only required ID numbers or document scans via OCR to reduce typing errors."],
                ["STEP 03", "Match & Screen", "Run verification against supported providers for name, status, or face-match signals."],
                ["STEP 04", "Log Audit Outcome", "Retain masked records and reference IDs securely as required by compliance rules."],
              ].map(([step, title, text]) => (
                <article key={title} className="rounded-2xl border border-white/12 bg-white/7 p-5">
                  <span className="text-xs font-black tracking-[0.14em] text-[#91d05a]">{step}</span>
                  <h4 className="mt-2.5 text-base font-extrabold">{title}</h4>
                  <p className="mt-2 text-sm leading-6 text-white/75">{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                Who uses Identity &amp; KYC verification?
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                <li><strong className="text-[#0C3D4C]">Individuals:</strong> Complete consented identity checks smoothly when accessing eligible financial, booking, or onboarding services.</li>
                <li><strong className="text-[#0C3D4C]">Retailers &amp; Agents:</strong> Confirm customer and bank details cleanly before assisting with regulated service applications.</li>
                <li><strong className="text-[#0C3D4C]">Businesses:</strong> Verify vendor PAN, GST, entity status, and bank accounts before onboarding or initiating payouts.</li>
              </ul>
            </article>
            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">
                Privacy, compliance &amp; important limitations
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">
                <li>Verification lookups require explicit user consent and must be used strictly for lawful onboarding or fraud-prevention purposes.</li>
                <li>Always mask Aadhaar digits where required and avoid circulating raw customer ID photos over unsecured chat groups.</li>
                <li>A passing check confirms data alignment with the source—it does not guarantee loan, card, or partner approval.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
      <FAQ faqs={faqs} subheading="Common questions about identity and KYC verification." />
      <ContactBanner />
    </main>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <Page {...props} />
      <MergedServiceAppCTA
        service={"Identity & KYC"}
        buttonText={"Start KYC"}
      />
    </>
  );
}
