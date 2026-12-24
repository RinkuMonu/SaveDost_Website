import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import CollectionsBusinessGuide from "../../../components/payments/CollectionsBusinessGuide";

const originalPageMetadata = {
  title: "Business Payment Collections & QR Services | FinUnique",
  description:
    "Manage static QR codes, collection orders, bank settlement accounts, and inbound payment monitoring.",
};

export default function Page() {
  return <CollectionsBusinessGuide />;
}

export const metadata = buildApprovedPageMetadata("/collections", originalPageMetadata);
