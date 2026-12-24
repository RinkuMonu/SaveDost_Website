import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import ServiceBanner from "../../../components/ServiceBanner";
import ContactBanner from "../../../components/ContactBanner";
import FAQ from "../../../components/Bike Insurance/FAQ";
import IdentityKycExperience from "./IdentityKycExperience";

const originalPageMetadata = {
  title: "Identity & KYC Verification | finUnique",
  description: "Explore digital identity and KYC verification services for individuals and businesses with secure, consent-based checks.",
};

const faqs = [
  {
    question: "Does identity verification complete the entire KYC process?",
    answer: "Not necessarily. Identity verification is one part of customer due diligence. Additional document checks, risk assessment or approval may be required by the relevant regulated provider."
  },
  {
    question: "What is the difference between OCR and document verification?",
    answer: "OCR extracts readable information from a document image. Verification separately checks submitted information against an appropriate source or supported verification method."
  },
  {
    question: "What is masked Aadhaar?",
    answer: "Masked Aadhaar hides the first eight digits of the Aadhaar number and displays only the last four. Its acceptance depends on the applicable verification requirements."
  },
  {
    question: "Why might correct documents return a mismatch?",
    answer: "Name variations, outdated information, incomplete images or temporary source unavailability can affect verification results. Review the submitted details before requesting another check."
  },
  {
    question: "Can businesses combine entity and bank account checks?",
    answer: "Where supported, businesses can review entity registration and bank account verification results as part of the same onboarding process. Confirm available checks with the provider."
  },
  {
    question: "Does a verified identity guarantee loan or account approval?",
    answer: "No. A successful identity check does not guarantee eligibility or approval. The relevant service provider applies its own assessment and requirements."
  }
];

export default function Page() {
  const data = {
    id: 1, subheading: "IDENTITY & KYC", heading: "Digital Identity & KYC Verification",
    description: "Quick, consent-based digital checks for individuals and businesses. Verify identity, documents, and business details through supported verification services.",
    bgImage: "/identity-kyc/kyc-hero-background.png", centerImage: "/identity-kyc/kyc-human-hero.jpg", buttonText: "Explore Verification", buttonHref: "#verification-services",
  };
  return (
    <main>
      <ServiceBanner data={data} />
      <IdentityKycExperience />
      <FAQ faqs={faqs} subheading="Common questions about identity and KYC verification." />
      <ContactBanner />
    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/identity-kyc", originalPageMetadata);
