import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "mATM | finUnique",
  description:
    "Micro ATM services for cash and banking through the finUnique app.",
};

export default function Page() {
  return (
    <ServiceInfoPage
      title="mATM"
      description="Access micro ATM services for cash withdrawal and basic banking through the finUnique app."
      steps={[
        {
          number: "1",
          title: "Locate a micro ATM",
          text: "Find a nearby micro ATM service point in the app.",
        },
        {
          number: "2",
          title: "Authenticate",
          text: "Complete Aadhaar-based authentication at the micro ATM.",
        },
        {
          number: "3",
          title: "Transact",
          text: "Withdraw cash or complete a basic banking transaction.",
        },
      ]}
      benefits={[
        {
          title: "Micro ATM access",
          text: "Use micro ATM service points for banking near you.",
        },
        {
          title: "Cash withdrawal",
          text: "Withdraw cash using Aadhaar-based authentication.",
        },
        {
          title: "Banking on the go",
          text: "Complete basic banking transactions without visiting a branch.",
        },
      ]}
      buttonText="Find mATM"
      service="mATM"
    />
  );
}
