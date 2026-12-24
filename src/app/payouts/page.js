import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import PayoutsWorkspace from "./PayoutsWorkspace";

const originalPageMetadata = {
  title: "Payouts | finUnique",
  description:
    "Manage single, bulk, scheduled payouts and payout links with live status, UTR tracking, and rail comparisons.",
};

export default function Page() {
  return <PayoutsWorkspace />;
}

export const metadata = buildApprovedPageMetadata("/payouts", originalPageMetadata);
