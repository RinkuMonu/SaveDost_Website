import IdentityChecksExperience from "./IdentityChecksExperience";
import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
const originalPageMetadata = {
  title: "Identity Checks, PAN & KYC Guide | FinUnique",
  description:
    "Explore PAN, bank account and business identity verification. Learn about document preparation, verification outcomes and identity safety.",
};

export default function Page() {
  return <IdentityChecksExperience />;
}

export const metadata = buildApprovedPageMetadata("/identity-checks", originalPageMetadata);
