import CollectionsPage from "../../../components/payments/CollectionsPage";
import CollectionsBusinessGuide from "../../../components/payments/CollectionsBusinessGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Business Payment Collections & QR Services | FinUnique",
  description:
    "Manage static QR codes, collection orders, bank settlement accounts, and inbound payment monitoring.",
};

export default function Page() {
  return (
    <>
      <CollectionsPage />
      <PaymentServiceGuide slug="collections" />
      <CollectionsBusinessGuide />
    </>
  );
}
