import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import React from "react";
import ServiceBanner from "../../../components/ServiceBanner";
import Image from "next/image";
import OnboardingProcess from "../../../components/OnboardingProcess";
import BenefitsSection2 from "../../../components/BenefitsSection2";
import PartnersSection from "../../../components/PartnersSection";
import TestimonialSlider from "../../../components/TestimonialSlider";
import ContactBanner from "../../../components/ContactBanner";
import PancardApplyOnline from "../../../components/PancardApplyOnline";
import PancardAllotment from "../../../components/PancardAllotment";
import PancardAllotment2 from "../../../components/PancardAllotment2";
import PanMoreinfo from "../../../components/PanMoreinfo";
import ReprintOfPANCard from "../../../components/ReprintOfPANCard";
import PanCorrectionCard from "../../../components/PanCorrectionCard";
import FAQ from "../../../components/Bike Insurance/FAQ";

const panFaqs = [
  {
    question: "Which PAN form should I use: Form 49A, 49AA, or Correction?",
    answer:
      "Indian citizens apply using Form 49A, foreign citizens/entities use Form 49AA, and existing PAN holders updating name, DOB, photo, or address use the Change/Correction/Reprint form.",
  },
  {
    question: "What is the difference between e-PAN and a physical PAN card?",
    answer:
      "An e-PAN is a digitally signed PDF carrying the exact same legal validity as a physical card; you can choose e-PAN only for faster digital access or opt for both e-PAN and physical delivery to your address.",
  },
  {
    question: "Can one individual legally hold two PAN cards?",
    answer:
      "No. Under Indian tax law, holding more than one active PAN is prohibited and may attract penalties—surrender any duplicate PAN immediately.",
  },
  {
    question: "How long does PAN card allotment or correction take?",
    answer:
      "Timelines depend on NSDL/Protean or UTIITSL verification and document accuracy; e-PAN is typically issued faster than physical cards dispatched by post.",
  },
  {
    question: "Why should my PAN match my Aadhaar details?",
    answer:
      "Matching name, date of birth, and gender between PAN and Aadhaar enables smoother PAN-Aadhaar linking, ITR e-filing, KYC onboarding, and banking services.",
  },
  {
    question: "Which documents are commonly needed for a new Indian PAN application?",
    answer:
      "Applicants typically submit Proof of Identity (POI), Proof of Address (POA), and Proof of Date of Birth (PODB)—such as Aadhaar, Passport, or Voter ID—per official guidelines.",
  },
  {
    question: "What is the difference between PAN correction and PAN reprint?",
    answer:
      "PAN correction updates inaccurate details (such as name, DOB, or father's name), while PAN reprint orders a replacement physical card when your existing PAN data needs no changes.",
  },
  {
    question: "How can I track my PAN application status?",
    answer:
      "Use the acknowledgement number issued upon submission on the official Protean (NSDL) or UTIITSL tracking portal to follow verification and dispatch updates.",
  },
  {
    question: "What should I do if my physical PAN card is lost or damaged?",
    answer:
      "Request a PAN reprint/replacement using your existing PAN number—do not apply for a brand-new PAN card, as holding two active PANs is prohibited.",
  },
];

function page() {
  const data = {
    id: 1,
    subheading: "PAN Card Services",
    heading: "Apply, Update, or Reprint Your PAN Card",
    description:
      "Access convenient PAN services for new applications, corrections, and reprints with clear guidance throughout the process.",
    bgImage: "/pan/panbg.png",
    centerImage: "/pan/pan1.png",
    buttonText: "Explore PAN Services",
    buttonHref: "#pan-apply",
  };
  const LetterCircle = ({ letter, index }) => (
    <div
      className="flex  items-center justify-center rounded-full  lg:p-1 lg:h-12 lg:w-12"
      key={index}
    >
      <div className="flex h-full w-full items-center justify-center">
        <span className="font-aboreto  md:text-4xl font-medium lg:text-6xl">{letter}</span>
      </div>
    </div>
  );
  const info = [
    {
      title: "Apply now and get your PAN instantly",
      description:
        "Apply online with finUnique, submit your details and documents quickly, and receive your acknowledgment in seconds. Our streamlined process makes it easy to complete your application, upload identity and address proofs, and track your PAN status in real time. Get your PAN delivered conveniently to your registered address.",
      image: "/image/pan-sideimg13d.png",
    },
    {
      title: "Your Identity, Your Power",
      description:
        "Applying for your PAN Card with finUnique is simple, secure, and fully online. Submit your details, upload the required documents, and receive instant acknowledgment. Our reliable verification process ensures accuracy while real-time tracking keeps you informed at every step. Get your PAN delivered quickly to your registered address and manage your financial and tax activities with confidence.",
      image: "/image/panimg-23d.png",
    },
  ];
  const text = "PAN Card";
  return (
    <>
      <ServiceBanner data={data} />
      <section>
        <div
          className={`relative py-5 lg:pb-0 lg:pt-20 overflow-y-visible`}
          style={{ backgroundColor: "#F9EBDF" }}
        >
          <div className="max-w-7xl mx-auto px-4 lg:px-0 relative">
            <div className="grid grid-cols-1 md:grid-cols-2 ">
              <div className="relative ">
                <div className="flex flex-wrap gap-6">
                  {text.split(" ").map((word, wordIndex) => (
                    <div key={wordIndex} className="flex space-x-1 amiri-quran-regular">
                      {word.split("").map((char, index) => (
                        <LetterCircle key={index} letter={char} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="hidden md:block relative h-[200px] mt-10 md:mt-0 ">
                <div
                  className=" lg:absolute bottom-0 right-0 lg:w-[700px] lg:h-[400px] z-20  "
                  style={{ overflow: "hidden" }}
                >
                  <Image
                    src={"/pan/pan2.png"}
                    alt="loan-section"
                    fill
                    className=" lg:right-0"
                    style={{ objectPosition: "right" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-white px-4 sm:px-6 lg:px-8">
        <OnboardingProcess />
      </div>
      <BenefitsSection2 compact />
      <section className="strippps bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0289ad]">
            PAN Services
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-4xl">
            Simple, secure, and convenient PAN support
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Understand the application process and the importance of PAN for identity and financial
            transactions.
          </p>
        </div>
        <div className="mx-auto max-w-7xl space-y-7">
          {info.map((item, index) => (
            <div
              key={index}
              className={`grid items-center gap-7 overflow-hidden rounded-[26px] border border-[#d7e9ed] bg-white p-6 shadow-[0_12px_30px_rgba(12,61,76,0.07)] sm:p-8 lg:grid-cols-[1fr_.42fr] ${
                index % 2 === 0 ? "" : "lg:[&>*:first-child]:order-2"
              }`}
            >
              <div>
                <h3 className="text-2xl font-extrabold text-[#0C3D4C] mb-4">{item.title}</h3>
                <p className="text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
              <div className="flex min-h-[230px] items-center justify-center rounded-2xl bg-[#eaf6f9] p-4">
                <Image
                  width={200}
                  height={200}
                  src={item.image}
                  alt={item.title}
                  className="h-[210px] w-auto max-w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
      <PancardApplyOnline />
      <section className="bg-[#f3f9fb] px-4 py-8 sm:px-6 lg:px-8">
        <PancardAllotment />
      </section>
      <section className="bg-[#f3f9fb] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <PancardAllotment2 />
      </section>
      <ReprintOfPANCard />
      <section className="py-16">
        <PanCorrectionCard />
      </section>
      <PanMoreinfo />

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#d7e9ed] shadow-[0_8px_22px_rgba(12,61,76,0.05)]">
          <div className="border-b border-[#d7e9ed] bg-[#f3f9fb] px-6 py-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0289ad]">
              Quick Reference
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#0C3D4C]">
              Compare PAN application &amp; update options
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#0c3d4c] text-white">
                <tr>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Service</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">Form Used</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">When to Choose</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold">PAN Number Changes?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3f0f3]">
                {[
                  ["New PAN (Indian Citizen)", "Form 49A", "First-time applicant (individual/company)", "New 10-char PAN allotted"],
                  ["New PAN (Foreign Citizen)", "Form 49AA", "NRI/foreign citizen or foreign entity", "New 10-char PAN allotted"],
                  ["PAN Correction / Update", "CSF Form", "Update name, DOB, father's name, photo, or sign", "No — same PAN retained"],
                  ["Reprint of PAN Card", "Reprint Request", "Lost, damaged, or faded card with no data change", "No — same PAN retained"],
                ].map(([svc, form, when, chg]) => (
                  <tr key={svc} className="hover:bg-[#f7fbfc]">
                    <th scope="row" className="px-6 py-4 font-bold text-[#0C3D4C]">{svc}</th>
                    <td className="px-6 py-4 font-semibold text-[#026381]">{form}</td>
                    <td className="px-6 py-4 text-slate-600">{when}</td>
                    <td className="px-6 py-4 text-slate-600">{chg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="rounded-[24px] border border-[#d7e9ed] bg-[#0C3D4C] p-6 text-white sm:p-9">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9de4ef]">
              Simple Process
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              How PAN application, correction &amp; reprint works
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["STEP 01", "Select Service Type", "Pick New PAN (49A/49AA), Correction (CSF), or Reprint based on your actual need."],
                ["STEP 02", "Prepare Proofs", "Keep matching POI, POA, and PODB documents (such as Aadhaar/Passport) clear and legible."],
                ["STEP 03", "Submit & Verify Details", "Confirm spelling, DOB, and address carefully so details match Aadhaar and tax records."],
                ["STEP 04", "Track Acknowledgement", "Save your acknowledgement number to monitor verification and e-PAN/card dispatch."],
              ].map(([step, title, text]) => (
                <article key={title} className="rounded-2xl border border-white/12 bg-white/7 p-5">
                  <span className="text-xs font-black tracking-[0.14em] text-[#91d05a]">{step}</span>
                  <h3 className="mt-2 text-base font-extrabold">{title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-white/75">{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">Who uses PAN services?</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                <li><strong className="text-[#0C3D4C]">Individuals:</strong> First-time earners, students, and taxpayers opening bank or Demat accounts and filing ITRs.</li>
                <li><strong className="text-[#0C3D4C]">Businesses &amp; Entities:</strong> Firms, companies, and trusts needing dedicated entity PANs for GST and financial compliance.</li>
                <li><strong className="text-[#0C3D4C]">Existing Cardholders:</strong> Updating outdated names, DOBs, photos, or replacing lost/damaged physical cards.</li>
              </ul>
            </article>
            <article className="rounded-2xl border border-[#d7e9ed] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#0C3D4C]">Important rules &amp; safety notes</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                <li>Holding more than one active PAN for the same individual is prohibited—always use Correction or Reprint instead of re-applying.</li>
                <li>Final PAN allotment and card dispatch timelines are controlled by authorised entities (Protean/NSDL or UTIITSL) and document accuracy.</li>
                <li>Review your sub-pages for detailed Form 49A, 49AA, Correction, and Reprint guidelines and document checklists.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <FAQ
        faqs={panFaqs}
        label="PAN Card Help"
        title="PAN Card FAQs"
        subheading="Quick answers about Form 49A vs 49AA, e-PAN validity, corrections, duplicates, and Aadhaar matching."
      />

      <PartnersSection />

      <TestimonialSlider />

      <ContactBanner />
    </>
  );
}



export default function MergedServicePage(props) {
  return (
    <>
      <page {...props} />
      <MergedServiceAppCTA
        service={"PAN Card"}
        buttonText={"Apply for PAN"}
      />
    </>
  );
}
