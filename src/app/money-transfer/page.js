import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Money Transfer | finUnique",
  description:
    "Manage transfer beneficiaries, compare IMPS, NEFT, and UPI transfer rails, and track domestic bank transfers.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Money Transfer"
      description="Send money to a bank account, UPI ID or mobile number using supported transfer rails in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Choose a method",
          text: "Select bank transfer, UPI or mobile-number transfer in the app.",
        },
        {
          number: "2",
          title: "Enter details",
          text: "Provide the recipient account, UPI ID or mobile number and amount.",
        },
        {
          number: "3",
          title: "Confirm and send",
          text: "Review the transfer and confirm it in the app.",
        },
      ]}
      benefits={[
        {
          title: "Bank, UPI and mobile transfers",
          text: "Send money using the method that works for you and the recipient.",
        },
        {
          title: "Fast and secure",
          text: "Transfers are processed through secure, supported rails.",
        },
        {
          title: "Transaction tracking",
          text: "Track each transfer and keep its reference in the app.",
        },
      ]}
      buttonText="Transfer Money"
      service="Money Transfer"
    />
    </>
  );
}
