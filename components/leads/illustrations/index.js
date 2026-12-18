import WifiIllustration from "./WifiIllustration";
import SolarIllustration from "./SolarIllustration";
import BankIllustration from "./BankIllustration";
import PaymentIllustration from "./PaymentIllustration";

export const ILLUSTRATIONS_BY_TYPE = {
  WIFI: WifiIllustration,
  SOLAR: SolarIllustration,
  BANKING: BankIllustration,
  PAYMENT_SOLUTIONS: PaymentIllustration,
};

export function getIllustrationForType(productType) {
  const Comp = ILLUSTRATIONS_BY_TYPE[String(productType || "").toUpperCase()];
  return Comp || WifiIllustration;
}

export default { ILLUSTRATIONS_BY_TYPE, getIllustrationForType };
