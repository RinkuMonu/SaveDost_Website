import CollectionsPage from "../../../components/payments/CollectionsPage";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Collections | finUnique",
  description:
    "Manage static QR codes, collection orders, bank settlement accounts, and inbound payment monitoring.",
};

export default function Page() {
  return (
    <>
      <CollectionsPage />
      <PaymentServiceGuide slug="collections" />
    </>
  );
}
