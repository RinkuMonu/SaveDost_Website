import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "AePS | finUnique",
  description:
    "Aadhaar Enabled Payment System services through the finUnique app.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="AePS"
      description="Use Aadhaar Enabled Payment System services for banking transactions through the finUnique app."
      steps={[
        {
          number: "1",
          title: "Open AePS",
          text: "Open the QR screen to access AePS services in the finUnique app.",
        },
        {
          number: "2",
          title: "Authenticate",
          text: "Complete Aadhaar-based biometric authentication in the app.",
        },
        {
          number: "3",
          title: "Transact",
          text: "Choose a supported transaction and confirm in the app.",
        },
      ]}
      benefits={[
        {
          title: "Aadhaar-based services",
          text: "Access banking services using your Aadhaar number.",
        },
        {
          title: "Biometric authentication",
          text: "Transactions are authenticated with fingerprint or iris verification.",
        },
        {
          title: "Secure banking",
          text: "AePS transactions are processed through secure, supported channels.",
        },
      ]}
      buttonText="Open AePS"
      service="AePS"
    />
    </>
  );
}
