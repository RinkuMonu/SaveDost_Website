import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import AccountHubGuide from "../../../components/payments/AccountHubGuide";

const originalPageMetadata = {
  title: "Account | finUnique",
  description:
    "Review your balance, activity, settlements, disputes, invoices, KYC verification status, and profile settings.",
};

export default function Page() {
  return <AccountHubGuide />;
}

export const metadata = buildApprovedPageMetadata("/account", originalPageMetadata);
