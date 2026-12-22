import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Rewards | finUnique",
  description:
    "Explore and redeem eligible reward points, cashback offers, and vouchers with transparent status tracking.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Rewards"
      description="Browse available rewards and offers and redeem them through the finUnique app."
      steps={[
        {
          number: "1",
          title: "Browse rewards",
          text: "Open the QR screen to view the rewards available to you in the app.",
        },
        {
          number: "2",
          title: "Select an offer",
          text: "Pick a reward or offer that applies to you.",
        },
        {
          number: "3",
          title: "Redeem",
          text: "Redeem the offer and follow the instructions in the app.",
        },
      ]}
      benefits={[
        {
          title: "Browse rewards",
          text: "See the rewards and offers available for your account.",
        },
        {
          title: "Redeem offers",
          text: "Claim rewards through a simple process in the app.",
        },
        {
          title: "Track redemption",
          text: "View your redeemed rewards and their status.",
        },
      ]}
      buttonText="View Rewards"
      service="Rewards"
    />
    </>
  );
}
