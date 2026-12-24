import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

const originalPageMetadata = {
  title: "Notifications | finUnique",
  description:
    "View transaction, payout, settlement, and security alerts with tips on spotting phishing and managing notification priority.",
};

export default function Page() {
  return (
    <>
      <PaymentServiceGuide slug="notifications" />
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/notifications", originalPageMetadata);
