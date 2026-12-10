import WalletTopUpResult from "../../../../components/payments/WalletTopUpResult";

export const metadata = {
  title: "Wallet payment status",
  description: "Check the status of your wallet top-up.",
};

export default function Page() {
  return <WalletTopUpResult />;
}
