import WalletPage from "../../../components/payments/PartnerWalletPage";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Wallet | finUnique",
  description:
    "Manage your wallet balance, add money, view your transaction statement, and follow wallet security best practices.",
};

export default function Page() {
  return (
    <>
      <WalletPage />
      <PaymentServiceGuide slug="wallet" />
    </>
  );
}
