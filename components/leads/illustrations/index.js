import BankIllustration from "./BankIllustration";
import PaymentIllustration from "./PaymentIllustration";

export const ILLUSTRATIONS_BY_TYPE = {
  BANKING: BankIllustration,
  PAYMENT_SOLUTIONS: PaymentIllustration,
};

export function getIllustrationForType(productType) {
  const Comp = ILLUSTRATIONS_BY_TYPE[String(productType || "").toUpperCase()];
  return Comp || BankIllustration;
}

const illustrationsExport = { ILLUSTRATIONS_BY_TYPE, getIllustrationForType };

export default illustrationsExport;
