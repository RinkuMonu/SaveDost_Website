import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Contact Book | finUnique",
  description:
    "Manage saved bank, UPI, and mobile contacts, verify beneficiary details, and streamline repeat transfers.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Contact Book"
      description="Save bank, UPI and mobile beneficiaries so you can send money to them again quickly in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Add a beneficiary",
          text: "Enter the recipient name, account or UPI details and save them.",
        },
        {
          number: "2",
          title: "Verify details",
          text: "Confirm the saved details are correct before using them for a transfer.",
        },
        {
          number: "3",
          title: "Send money",
          text: "Select a saved beneficiary when making a transfer in the app.",
        },
      ]}
      benefits={[
        {
          title: "Save beneficiaries",
          text: "Store bank, UPI and mobile contacts for repeat use.",
        },
        {
          title: "Faster repeat transfers",
          text: "Pick a saved contact instead of entering details each time.",
        },
        {
          title: "Verified details",
          text: "Keep recipient details organised and verified in one place.",
        },
      ]}
      buttonText="Open Contact Book"
      service="Contact Book"
    />
    </>
  );
}
