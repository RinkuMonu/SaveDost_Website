import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Identity & KYC | finUnique",
  description:
    "Complete identity verification and KYC for your account through the finUnique app.",
};

export default function Page() {
  return (
    <ServiceInfoPage
      title="Identity & KYC"
      description="Verify your identity and complete KYC requirements for your account in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Choose verification",
          text: "Select the type of identity verification you need in the app.",
        },
        {
          number: "2",
          title: "Submit documents",
          text: "Upload the requested identity and address documents.",
        },
        {
          number: "3",
          title: "Review status",
          text: "Check your KYC verification status in the app.",
        },
      ]}
      benefits={[
        {
          title: "Identity verification",
          text: "Complete checks needed to use finUnique services.",
        },
        {
          title: "Document submission",
          text: "Upload documents securely through the app.",
        },
        {
          title: "KYC status",
          text: "Track the progress of your verification in the app.",
        },
      ]}
      buttonText="Start KYC"
      service="Identity & KYC"
    />
  );
}
