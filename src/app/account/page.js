import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Account | finUnique",
  description:
    "Review your balance, activity, settlements, disputes, invoices, KYC verification status, and profile settings.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Account"
      description="View and manage your personal account details and profile in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Open account",
          text: "Open the QR screen to access your account in the finUnique app.",
        },
        {
          number: "2",
          title: "Review details",
          text: "Check your profile, contact and account information.",
        },
        {
          number: "3",
          title: "Update information",
          text: "Edit and save changes to your account details in the app.",
        },
      ]}
      benefits={[
        {
          title: "Manage profile",
          text: "Keep your personal and contact information up to date.",
        },
        {
          title: "Account overview",
          text: "View your account details and settings in one place.",
        },
        {
          title: "Update information",
          text: "Change your details whenever they need updating.",
        },
      ]}
      buttonText="Manage Account"
      service="Account"
    />
    </>
  );
}
