import LeadServicePage from "../../../components/leads/LeadServicePage";

export const metadata = {
  title: "Banking Services | SaveDost",
  description: "Apply for savings account, demat account, or fixed deposit online.",
};

export default function BankingServicesPage() {
  return <LeadServicePage productType="BANKING" />;
}
