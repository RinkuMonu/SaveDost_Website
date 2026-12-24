import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import DomesticMoneyTransferGuide from "../../../components/payments/DomesticMoneyTransferGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

const originalPageMetadata = {
  title: "Domestic Money Transfer in India | FinUnique",
  description:
    "Understand domestic money transfers, compare IMPS, NEFT and UPI, review beneficiary details and learn about payment tracking.",
};

export default function Page() {
  return (
    <>
      <PaymentServiceGuide slug="money-transfer" />
      <DomesticMoneyTransferGuide />
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/money-transfer", originalPageMetadata);
