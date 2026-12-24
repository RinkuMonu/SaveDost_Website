import RewardsPage from "../../../components/payments/RewardsPage";
import RewardsBusinessGuide from "../../../components/payments/RewardsBusinessGuide";
import styles from "../../../components/payments/RewardsBusinessGuide.module.css";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Rewards, Cashback & Offers | FinUnique",
  description:
    "Explore cashback, reward points and vouchers. Understand eligibility, offer validity and redemption conditions with FinUnique.",
};

export default function Page() {
  return (
    <>
      <RewardsPage />
      <div className={styles.heroGuide}>
        <PaymentServiceGuide slug="rewards" />
      </div>
      <RewardsBusinessGuide />
    </>
  );
}
