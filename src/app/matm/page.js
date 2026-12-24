import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import MatmExperience from "../../../components/matm/MatmExperience";

const originalPageMetadata = {
  title: "Micro ATM (mATM) Services | Finunique",
  description:
    "mATM services by Finunique for cash withdrawal, balance enquiry and mini statement at neighbourhood service points.",
};

export default function MatmPage() {
  return <MatmExperience />;
}

export const metadata = buildApprovedPageMetadata("/matm", originalPageMetadata);
