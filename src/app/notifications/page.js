import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import NotificationsHubGuide from "../../../components/payments/NotificationsHubGuide";

const originalPageMetadata = {
  title: "Notifications | finUnique",
  description:
    "View transaction, payout, settlement, and security alerts with tips on spotting phishing and managing notification priority.",
};

export default function Page() {
  return (
    <>
      <NotificationsHubGuide />
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/notifications", originalPageMetadata);
