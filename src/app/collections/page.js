import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import CollectionsBusinessGuide from "../../../components/payments/CollectionsBusinessGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

const originalPageMetadata = {
  title: "Business Payment Collections & QR Services | FinUnique",
  description:
    "Manage static QR codes, collection orders, bank settlement accounts, and inbound payment monitoring.",
};

export default function Page() {
  return (
    <>
      <PaymentServiceGuide slug="collections" />
      <CollectionsBusinessGuide />
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/collections", originalPageMetadata);
