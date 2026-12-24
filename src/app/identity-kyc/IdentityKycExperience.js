import Image from "next/image";
import ScrollReveal from "../../../components/ScrollReveal";
import {
  BadgeCheck, Building2, ScanFace, ShieldCheck,
  FileCheck2, LockKeyhole, CheckCircle2,
  Clock3, AlertCircle
} from "lucide-react";

const services = [
  {
    icon: BadgeCheck,
    title: "Individual Identity Checks",
    text: "Review identity details and supporting documents submitted during eligible customer onboarding.",
    items: [
      "PAN and supported identity document checks",
      "Aadhaar masking and permitted verification",
      "Driving licence, voter ID and passport checks",
      "Bank account and UPI ID validation"
    ]
  },
  {
    icon: Building2,
    title: "Business Verification",
    text: "Review business registration details and relevant entity information before establishing a commercial relationship.",
    items: [
      "GSTIN, CIN, MCA and DIN checks",
      "Udyam and FSSAI registration details",
      "IEC, LEI and TAN checks",
      "Supported company information lookups"
    ]
  },
  {
    icon: ScanFace,
    title: "Document & Fraud Screening",
    text: "Support document review and identify inconsistencies that may require additional assessment.",
    items: [
      "Document OCR and name comparison",
      "Supported face match and liveness checks",
      "Document detection utilities",
      "Bank statement analysis where permitted"
    ]
  },
  {
    icon: ShieldCheck,
    title: "Additional Verification Utilities",
    text: "Use supplementary checks only for appropriate purposes and through authorized sources.",
    items: [
      "IFSC and PIN code lookups",
      "Supported email and device validation",
      "Restricted credit and public-record checks",
      "Eligible EPFO and tax-related checks"
    ]
  }
];

const profiles = [
  {
    title: "Individual KYC",
    text: "Know Your Customer (KYC) helps establish the identity of an individual before providing services that require customer verification.",
    image: "/identity-kyc/individual-document-review.jpg",
    alt: "Woman reviewing documents while working on a laptop",
    source: "https://www.pexels.com/photo/a-woman-reading-documents-5915207/",
    items: [
      "Keep the requested identity and address documents ready.",
      "Check that your name and date of birth match official records.",
      "Provide financial details only when required for the service."
    ]
  },
  {
    title: "Business KYB",
    text: "Know Your Business (KYB) involves reviewing the legal entity and the people authorized to represent it, where applicable.",
    image: "/identity-kyc/business-verification.jpg",
    alt: "Two business professionals reviewing paperwork together",
    source: "https://www.pexels.com/photo/men-having-a-meeting-8068676/",
    items: [
      "Keep applicable business registration records available.",
      "Confirm the registered name and business address.",
      "Prepare signatory and ownership information when required."
    ]
  }
];

const steps = [
  {
    icon: ShieldCheck,
    title: "Explain & authorize",
    text: "Understand the verification purpose and provide informed consent where required."
  },
  {
    icon: FileCheck2,
    title: "Submit required details",
    text: "Provide only the documents and information necessary for the selected check."
  },
  {
    icon: ScanFace,
    title: "Review & validate",
    text: "Compare the submitted details using the appropriate supported verification method."
  },
  {
    icon: BadgeCheck,
    title: "Review the outcome",
    text: "Assess the result and complete any additional checks required by the provider."
  }
];

const safety = [
  "Use official or authorized document submission channels.",
  "Share only the information required for verification.",
  "Use masked Aadhaar where accepted by the applicable process.",
  "Never disclose banking passwords, UPI PINs or OTPs to another person.",
  "Restrict access to sensitive records and follow applicable retention rules."
];

function Heading({ children }) {
  return (
    <h2 className="text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
      {children}
    </h2>
  );
}

export default function IdentityKycExperience() {
  return (
    <section
      id="verification-services"
      className="scroll-mt-24 bg-gradient-to-b from-white via-[#f5fafb] to-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl space-y-12 sm:space-y-16">

        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <Heading>Identity and business verification services</Heading>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Understand the different checks used in customer onboarding,
              business verification and document review. Each check has
              its own purpose, eligibility and information requirements.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-2">
          {services.map(({ icon: Icon, title, text, items }, i) => (
            <ScrollReveal key={title} delay={i * 0.08} className="h-full">
              <article className="group h-full rounded-[25px] border border-[#dcebed] bg-white p-6 shadow-sm motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl sm:p-8">

                <div className="mb-5 inline-flex rounded-2xl bg-[#e3f4f7] p-4 text-[#026381] motion-safe:transition-transform motion-safe:group-hover:scale-110">
                  <Icon size={29} aria-hidden="true" />
                </div>

                <h3 className="text-xl font-bold text-[#0C3D4C]">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>

                <ul className="mt-5 space-y-3">
                  {items.map(item => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                      <CheckCircle2 size={17} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[#d7e9ed] bg-[#eff9fb] p-5">
          <LockKeyhole size={22} className="shrink-0 text-[#026381]" aria-hidden="true" />
          <p className="text-sm leading-7 text-slate-600">
            These are categories of potential verification checks.
            Actual availability depends on provider access, lawful
            purpose, applicable consent, documentation and eligibility.
            Not every check is available to every user.
          </p>
        </div>

        <div>
          <ScrollReveal>
            <div className="mb-7 text-center">
              <Heading>Individual KYC and Business KYB</Heading>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Prepare the appropriate information for your onboarding requirements.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-7 lg:grid-cols-2">
            {profiles.map((profile, i) => (
              <ScrollReveal key={profile.title} delay={i * 0.12} className="h-full">
                <article className="group h-full overflow-hidden rounded-[28px] border border-[#dcebed] bg-white shadow-sm">

                  <figure>
                    <div className="overflow-hidden">
                      <Image
                        src={profile.image}
                        alt={profile.alt}
                        width={1500}
                        height={1000}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="h-[240px] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 sm:h-[330px]"
                      />
                    </div>

                    <figcaption className="px-6 pt-3 text-xs text-slate-500">
                      Illustrative photograph:{" "}
                      <a href={profile.source} target="_blank" rel="noopener noreferrer" className="underline">
                        RDNE Stock project / Pexels
                      </a>
                    </figcaption>
                  </figure>

                  <div className="p-6 sm:p-8">
                    <h3 className="text-2xl font-extrabold text-[#0C3D4C]">{profile.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{profile.text}</p>

                    <h4 className="mt-6 font-bold text-[#0C3D4C]">What to prepare</h4>

                    <ul className="mt-4 space-y-3">
                      {profile.items.map(item => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                          <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <section className="rounded-[30px] bg-[#0C3D4C] p-6 text-white sm:p-10">

          <ScrollReveal>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              How digital verification works
            </h2>
          </ScrollReveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <ScrollReveal key={title} delay={i * 0.1} className="h-full">

                <article className="h-full rounded-2xl border border-white/15 bg-white/10 p-6 motion-safe:transition-transform motion-safe:hover:-translate-y-1">

                  <div className="flex items-center justify-between">
                    <Icon size={29} className="text-[#a6dc79]" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#a6dc79]">Step {i + 1}</span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold">{title}</h3>

                  <p className="mt-3 text-sm leading-7 text-white/80">{text}</p>

                </article>

              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="overflow-hidden rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-9">

          <div className="grid items-start gap-10 lg:grid-cols-2">

            <ScrollReveal direction="left">
              <div className="rounded-3xl bg-[#eef8fa] p-6 sm:p-8">

                <ShieldCheck size={45} className="mb-4 text-[#026381]" aria-hidden="true" />

                <Heading>Protect your personal information</Heading>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Identity documents contain sensitive information.
                  Before sharing any document, understand who is requesting
                  it, why it is needed and how it will be handled.
                </p>

                <div className="mt-6 border-t border-[#cfe4e9] pt-5">
                  <a
                    href="https://www.uidai.gov.in/en/aadhaar-online-services"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#026381] underline underline-offset-4"
                  >
                    Official UIDAI Aadhaar guidance
                  </a>
                </div>

              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <h3 className="text-xl font-bold text-[#0C3D4C]">Safe document handling checklist</h3>

              <ul className="mt-6 space-y-4">
                {safety.map(item => (
                  <li key={item} className="flex items-start gap-3 rounded-xl bg-[#f7fbfc] p-4 text-sm leading-7 text-slate-600">
                    <CheckCircle2 size={20} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

          </div>

        </section>

        <section>

          <ScrollReveal>
            <Heading>Understanding verification results</Heading>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Verification outcomes can vary by source and method.
              A result may require additional review before onboarding can continue.
            </p>
          </ScrollReveal>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: CheckCircle2,
                title: "Details matched",
                text: "The information matched the relevant source or check.",
                color: "border-emerald-200 bg-emerald-50 text-emerald-800"
              },
              {
                icon: Clock3,
                title: "Additional review required",
                text: "Further documents, clarification or manual assessment may be needed.",
                color: "border-amber-200 bg-amber-50 text-amber-800"
              },
              {
                icon: AlertCircle,
                title: "Mismatch or unavailable result",
                text: "Check the submitted information or contact the relevant provider before retrying.",
                color: "border-red-200 bg-red-50 text-red-800"
              }
            ].map(({ icon: Icon, title, text, color }, i) => (
              <ScrollReveal key={title} delay={i * 0.09} className="h-full">
                <article className={`h-full rounded-2xl border p-6 ${color}`}>
                  <Icon size={28} aria-hidden="true" />
                  <h3 className="mt-4 font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-7">{text}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <p className="mt-5 text-xs leading-6 text-slate-500">
            Official reference:{" "}
            <a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13141" target="_blank" rel="noopener noreferrer" className="underline">
              RBI KYC Directions
            </a>
            {" · "}
            <a href="https://tutorial.gst.gov.in/userguide/taxpayersdashboard/Search_Taxpayer_manual.htm" target="_blank" rel="noopener noreferrer" className="underline">
              GST taxpayer verification guidance
            </a>
          </p>

        </section>
      </div>
    </section>
  );
}
