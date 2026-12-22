import BankingDetails from "./BankingDetails";
import PaymentSolutionsDetails from "./PaymentSolutionsDetails";

export const DETAILS_REGISTRY = {
  BANKING: BankingDetails,
  PAYMENT_SOLUTIONS: PaymentSolutionsDetails,
};

export function getDetailsComponent(productType) {
  return DETAILS_REGISTRY[String(productType || "").toUpperCase()] || BankingDetails;
}

const detailsRegistryExport = { DETAILS_REGISTRY, getDetailsComponent };

export default detailsRegistryExport;
