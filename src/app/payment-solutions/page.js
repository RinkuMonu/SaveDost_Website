import LeadServicePage from "../../../components/leads/LeadServicePage";

export const metadata = {
  title: "Payment Solutions | SaveDost",
  description: "Apply for QR, POS, payment link, or payment gateway for your business online.",
};

export default function PaymentSolutionsPage() {
  return <LeadServicePage productType="PAYMENT_SOLUTIONS" />;
}
