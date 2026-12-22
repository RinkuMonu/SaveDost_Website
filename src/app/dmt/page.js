import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "DMT / Money Transfer | finUnique",
  description:
    "Send domestic money transfers to bank accounts through the finUnique app.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="DMT / Money Transfer"
      description="Send domestic money transfers to any Indian bank account using supported transfer rails in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Add beneficiary",
          text: "Enter the beneficiary name, account number and IFSC in the app.",
        },
        {
          number: "2",
          title: "Enter amount",
          text: "Specify the amount you want to transfer.",
        },
        {
          number: "3",
          title: "Confirm transfer",
          text: "Review and confirm the domestic money transfer.",
        },
      ]}
      benefits={[
        {
          title: "Bank account transfers",
          text: "Send money directly to a beneficiary bank account.",
        },
        {
          title: "Fast domestic transfer",
          text: "Transfers are processed through supported domestic rails.",
        },
        {
          title: "Transfer tracking",
          text: "Track each transfer and keep its reference in the app.",
        },
      ]}
      buttonText="Send Money"
      service="DMT / Money Transfer"
    />
    </>
  );
}
