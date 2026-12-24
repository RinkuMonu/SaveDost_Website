import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import RewardsBusinessGuide from "../../../components/payments/RewardsBusinessGuide";
import styles from "../../../components/payments/RewardsBusinessGuide.module.css";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

const originalPageMetadata = {
  title: "Rewards, Cashback & Offers | FinUnique",
  description:
    "Explore cashback, reward points and vouchers. Understand eligibility, offer validity and redemption conditions with FinUnique.",
};

export default function Page() {
  return (
    <>
      <div className={styles.heroGuide}>
        <PaymentServiceGuide slug="rewards" />
      </div>
      <RewardsBusinessGuide />
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/rewards", originalPageMetadata);
