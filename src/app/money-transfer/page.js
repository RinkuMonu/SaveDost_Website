import DomesticTransferExperience from "./DomesticTransferExperience";
import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
const originalPageMetadata = {
  title: "Domestic Money Transfer in India | FinUnique",
  description:
    "Understand domestic money transfers, compare IMPS, NEFT and UPI, review beneficiary details and learn about payment tracking.",
};

export default function Page() {
  return <DomesticTransferExperience />;
}

export const metadata = buildApprovedPageMetadata("/money-transfer", originalPageMetadata);
