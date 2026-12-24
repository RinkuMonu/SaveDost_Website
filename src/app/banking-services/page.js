import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import LeadServicePage from "../../../components/leads/LeadServicePage";
import BankingServicesGuide from "../../../components/leads/BankingServicesGuide";

export const dynamic = "force-dynamic";

const originalPageMetadata = {
  title: "Banking Services | FinUnique",
  description:
    "Explore and apply for Savings Account, Demat Account, and Fixed Deposit services with KYC guidance, comparisons, calculators, and FAQs.",
};

export default function BankingServicesPage() {
  return (
    <>
      <LeadServicePage productType="BANKING" />
      <BankingServicesGuide />
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/banking-services", originalPageMetadata);
