import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "AEPS Banking | finUnique",
  description:
    "Review Aadhaar-enabled banking services, biometric cash withdrawals, balance enquiries, mini statements, and portal activity logs.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="AEPS Banking"
      description="Use Aadhaar Enabled Payment System services for basic banking transactions through the finUnique app."
      steps={[
        {
          number: "1",
          title: "Open AEPS",
          text: "Open the QR screen to access AEPS banking in the finUnique app.",
        },
        {
          number: "2",
          title: "Authenticate",
          text: "Complete Aadhaar-based biometric authentication in the app.",
        },
        {
          number: "3",
          title: "Transact",
          text: "Choose a supported banking transaction and confirm in the app.",
        },
      ]}
      benefits={[
        {
          title: "Aadhaar-based banking",
          text: "Access basic banking services using your Aadhaar number.",
        },
        {
          title: "Biometric authentication",
          text: "Transactions are authenticated with fingerprint or iris verification.",
        },
        {
          title: "Secure transactions",
          text: "AEPS transactions are processed through secure, supported channels.",
        },
      ]}
      buttonText="Open AEPS"
      service="AEPS Banking"
    />
    </>
  );
}
