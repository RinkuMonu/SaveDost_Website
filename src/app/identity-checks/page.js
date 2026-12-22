import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Identity Checks | finUnique",
  description:
    "Run consented KYC and identity verification checks through the finUnique app.",
};

export default function Page() {
  return (
    <ServiceInfoPage
      title="Identity Checks"
      description="Run consented KYC, PAN and bank identity verification checks and review the results in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Choose a check",
          text: "Select the type of identity or KYC check you need in the app.",
        },
        {
          number: "2",
          title: "Enter details",
          text: "Provide the requested information and documents for verification.",
        },
        {
          number: "3",
          title: "Review results",
          text: "Check the verification outcome in the app.",
        },
      ]}
      benefits={[
        {
          title: "KYC verification",
          text: "Complete know-your-customer checks for your account.",
        },
        {
          title: "Consent-based checks",
          text: "Checks are run with your consent and only the needed details.",
        },
        {
          title: "Result review",
          text: "View the status and outcome of each verification in the app.",
        },
      ]}
      buttonText="Start Verification"
      service="Identity Checks"
    />
  );
}
