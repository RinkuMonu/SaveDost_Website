import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Wallet | finUnique",
  description: "Add money, pay bills, send money, and track your finUnique Wallet transactions in real time.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Wallet"
      description="View your wallet balance and add money to your account through the finUnique app."
      steps={[
        {
          number: "1",
          title: "Open wallet",
          text: "Open the QR screen to access your wallet in the finUnique app.",
        },
        {
          number: "2",
          title: "View balance",
          text: "Check your available wallet balance and recent activity.",
        },
        {
          number: "3",
          title: "Add money",
          text: "Add money to your wallet using a supported payment method in the app.",
        },
      ]}
      benefits={[
        {
          title: "View balance",
          text: "See your available wallet balance at a glance.",
        },
        {
          title: "Add money securely",
          text: "Fund your wallet using UPI, card or other supported methods in the app.",
        },
        {
          title: "Transaction history",
          text: "Review your wallet top-ups and spends in the app.",
        },
      ]}
      buttonText="Open Wallet"
      service="Wallet"
    />
    </>
  );
}
