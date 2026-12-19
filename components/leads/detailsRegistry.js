import WifiDetails from "./WifiDetails";
import SolarDetails from "./SolarDetails";
import BankingDetails from "./BankingDetails";
import PaymentSolutionsDetails from "./PaymentSolutionsDetails";

export const DETAILS_REGISTRY = {
  WIFI: WifiDetails,
  SOLAR: SolarDetails,
  BANKING: BankingDetails,
  PAYMENT_SOLUTIONS: PaymentSolutionsDetails,
};

export function getDetailsComponent(productType) {
  return DETAILS_REGISTRY[String(productType || "").toUpperCase()] || WifiDetails;
}

const detailsRegistryExport = { DETAILS_REGISTRY, getDetailsComponent };

export default detailsRegistryExport;
