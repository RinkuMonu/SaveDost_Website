import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import PayoutsBusinessGuide from "../../../components/payments/PayoutsBusinessGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

const originalPageMetadata = {
  title: "Payouts | finUnique",
  description:
    "Manage single, bulk, scheduled payouts and payout links with live status, UTR tracking, and rail comparisons.",
};

export default function Page() {
  return (
    <>
      <>
<PaymentServiceGuide slug="payouts" />
<PayoutsBusinessGuide />
</>
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/payouts", originalPageMetadata);
