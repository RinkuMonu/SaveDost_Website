import RewardsExperience from "./RewardsExperience";
import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
const originalPageMetadata = {
  title: "Rewards, Cashback & Offers | FinUnique",
  description:
    "Explore cashback, reward points and vouchers. Understand eligibility, offer validity and redemption conditions with FinUnique.",
};

export default function Page() {
  return <RewardsExperience />;
}

export const metadata = buildApprovedPageMetadata("/rewards", originalPageMetadata);
