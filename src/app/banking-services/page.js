import LeadServicePage from "../../../components/leads/LeadServicePage";
import BankingServicesGuide from "../../../components/leads/BankingServicesGuide";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Banking Services | Finunique",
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
