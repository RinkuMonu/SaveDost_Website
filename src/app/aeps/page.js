import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import AepsExperience from "../../../components/aeps/AepsExperience";

const originalPageMetadata = {
  title: "AEPS Banking | Finunique",
  description:
    "Aadhaar Enabled Payment System (AEPS) banking services by Finunique for cash withdrawal, balance enquiry and mini statement.",
};

export default function AepsPage() {
  return <AepsExperience />;
}

export const metadata = buildApprovedPageMetadata("/aeps", originalPageMetadata);
