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

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <ScrollReveal>
            <article className="h-full rounded-[28px] border border-[#dcebed] bg-[#eff9fb] p-6 sm:p-9">
              <Heading>Introduction to identity verification and KYC</Heading>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Know Your Customer, or KYC, is the process of identifying
                and confirming the person or entity that wants to use a
                financial or regulated digital service. Identity
                verification checks details such as name, date of birth,
                address or identity number against an appropriate document
                or authorised source. KYC also helps the service provider
                understand the purpose of the relationship and apply
                required customer due diligence.
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                In digital payments, KYC supports secure onboarding and
                helps a provider distinguish a genuine customer from an
                impersonated, altered or inadequately documented applicant.
                A completed identity check is not a guarantee of account
                approval; the provider may apply additional eligibility,
                risk, transaction or regulatory checks.
              </p>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <article className="h-full rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-9">
              <ShieldCheck size={34} className="text-[#026381]" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold text-[#0C3D4C]">
                Why KYC matters in digital payments
              </h3>
              <ul className="mt-5 space-y-4">
                {[
                  "Reduces account misuse by confirming who is opening or operating an account.",
                  "Creates a traceable customer record for authorised compliance and support review.",
                  "Supports transaction monitoring and helps identify suspicious or inconsistent activity.",
                  "Improves confidence in beneficiary, merchant and business onboarding.",
                  "Provides a consistent basis for account limits, service eligibility and further verification."
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-7 text-slate-600">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </ScrollReveal>
        </section>

        <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-9">
          <ScrollReveal>
            <Heading>Common identity verification methods in India</Heading>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">
              The appropriate method depends on the service, risk level,
              provider permissions and available source. These methods
              can be used separately or as supporting checks.
            </p>
          </ScrollReveal>

          <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Aadhaar verification",
                text: "Aadhaar details may be checked through an authorised process where the customer gives informed consent. Masked Aadhaar can be used where the applicable process accepts it, but masked details do not replace every type of verification."
              },
              {
                title: "PAN verification",
                text: "PAN details can be matched with available authorised records to confirm identity or tax-related information. A PAN check may also help detect a mismatch, duplicate or incorrect record before onboarding continues."
              },
              {
                title: "Video KYC",
                text: "Video KYC may combine a live video interaction, document capture, face comparison and liveness or location checks. The process must follow the provider's approved procedure and applicable regulatory requirements."
              },
              {
                title: "Document-based verification",
                text: "Accepted documents are reviewed for clarity, tampering, name or address consistency and validity. Examples can include a passport, driving licence, voter ID or official address evidence, subject to provider rules."
              }
            ].map(({ title, text }, i) => (
              <ScrollReveal key={title} delay={i * 0.08} className="h-full">
                <article className="h-full rounded-2xl bg-[#f7fbfc] p-6">
                  <h3 className="font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <ScrollReveal>
            <article className="h-full rounded-[28px] border border-[#dcebed] bg-[#f7fbfc] p-6 sm:p-9">
              <Heading>Documents commonly required</Heading>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Exact requirements differ by service and customer profile.
                Submit a document only through the official channel and
                use a valid, readable copy.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  ["Individual identity", "PAN card, Aadhaar, passport, voter ID or driving licence, subject to acceptance."],
                  ["Address evidence", "Aadhaar, passport, voter ID, recent utility bill or another approved address record."],
                  ["Photo and liveness", "A clear live photograph or video, depending on the selected verification method."],
                  ["Additional checks", "Bank details, a cancelled cheque or account proof may be requested for the applicable service."]
                ].map(([title, text]) => (
                  <div key={title} className="rounded-2xl border border-[#dcebed] bg-white p-5">
                    <h3 className="font-bold text-[#0C3D4C]">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <article className="h-full rounded-[28px] border border-[#dcebed] bg-[#eff9fb] p-6 sm:p-9">
              <Heading>Customer and business verification</Heading>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Individual KYC confirms the customer identity and, where
                required, address and contact information. Business
                verification, often called KYB, additionally reviews the
                legal entity and the people authorised to operate or
                represent it.
              </p>
              <div className="mt-5 space-y-4">
                {[
                  ["For individuals", "Match the applicant's name, date of birth and address with valid documents and complete any required live or biometric check."],
                  ["For businesses", "Review registration records such as GSTIN, CIN or Udyam details, registered address, authorised signatories and ownership information where applicable."],
                  ["For both", "Use a clear purpose, obtain required consent and keep the approved verification record separate from unnecessary personal data."]
                ].map(([title, text]) => (
                  <div key={title} className="rounded-2xl bg-white p-5">
                    <h3 className="font-bold text-[#0C3D4C]">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
            </article>
          </ScrollReveal>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <ScrollReveal>
            <article className="h-full rounded-[28px] bg-[#0C3D4C] p-6 text-white sm:p-9">
              <Heading>
                <span className="text-white">Benefits of digital KYC</span>
              </Heading>
              <ul className="mt-6 space-y-4">
                {[
                  "Faster onboarding using electronic document capture and authorised data checks.",
                  "Clearer records with a request reference, outcome and supporting review trail.",
                  "Reduced dependence on repeated physical document submission.",
                  "Consistent document and data checks across eligible customer profiles.",
                  "Earlier detection of mismatched names, invalid documents or inconsistent details."
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-7 text-white/85">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#a6dc79]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <article className="h-full rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-9">
              <LockKeyhole size={34} className="text-[#026381]" aria-hidden="true" />
              <Heading>
                <span className="mt-4 block">Data privacy and document security</span>
              </Heading>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Identity documents are sensitive records. A responsible
                verification process limits collection to what is necessary,
                clearly explains the purpose, obtains applicable consent
                and restricts access to authorised personnel.
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "Upload only through an official, encrypted submission channel.",
                  "Do not send Aadhaar numbers, OTPs or passwords through informal chat or email.",
                  "Use masked Aadhaar where accepted and retain full details only when legally required.",
                  "Keep consent, access and retention records in accordance with applicable requirements.",
                  "Delete or return unused copies according to the provider's approved retention process."
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-7 text-slate-600">
                    <CheckCircle2 size={18} className="mt-1 shrink-0 text-emerald-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </ScrollReveal>
        </section>

        <section className="rounded-[28px] border border-[#dcebed] bg-[#eff9fb] p-6 sm:p-9">
          <Heading>Common KYC failures and practical solutions</Heading>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">
            A failed check usually indicates a data, document or source
            issue. Review the recorded reason before making another
            submission to avoid repeated mismatches.
          </p>
          <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[
              ["Name or date mismatch", "Compare spelling, initials and date format with the official document. Ask the provider which legal name variation is accepted."],
              ["Blurry or cropped document", "Capture all four corners, avoid glare and ensure the document number and relevant details are readable."],
              ["Aadhaar or PAN details not found", "Confirm the entered number and source availability. Check whether the identity record needs correction before retrying."],
              ["Address evidence rejected", "Use a valid accepted document with the full address and review the provider's age and format requirements."],
              ["Video or face check failed", "Use sufficient lighting, remove obstructions and complete the liveness steps exactly as instructed."],
              ["Verification status pending", "Keep the request reference and allow the provider's review window. Contact support if the stated time has passed."]
            ].map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-[#dcebed] bg-white p-5">
                <h3 className="font-bold text-[#0C3D4C]">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[28px] border border-[#dcebed] bg-white p-6 sm:p-9">
          <Heading>KYC status, approval and re-verification</Heading>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600">
            KYC status describes where the verification request stands.
            Pending means review is still in progress, approved means the
            required checks are acceptable for the service, and rejected
            or on-hold means the provider needs correction or more
            evidence. Re-verification may be requested when documents
            expire, customer details change, source records differ or
            periodic review is due.
          </p>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {[
              ["Submitted or pending", "The provider has received the request but has not completed the required review. Retain the reference and wait for the stated outcome."],
              ["Approved", "The applicable checks met the provider's requirements. Account or transaction limits may still depend on separate eligibility decisions."],
              ["Rejected, on hold or re-verification", "Review the reason and submit corrected or additional documents only through the approved process. Do not make unrelated changes to the existing record."]
            ].map(([title, text], i) => (
              <ScrollReveal key={title} delay={i * 0.08} className="h-full">
                <article className="h-full rounded-2xl bg-[#f7fbfc] p-6">
                  <h3 className="font-extrabold text-[#0C3D4C]">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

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
