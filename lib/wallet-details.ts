import type { Currency } from "./money";

export const PLURAL: Record<Currency, string> = { USD: "US dollars", GBP: "British pounds", EUR: "euros", CAD: "Canadian dollars" };

/** Demo receiving details for each wallet. Not real bank accounts. */
export const DETAILS: Record<Currency, { label: string; value: string }[]> = {
  USD: [
    { label: "Account number", value: "8301 2294 117" },
    { label: "Routing number", value: "026 073 150" },
  ],
  GBP: [
    { label: "Account number", value: "41 22 90 31" },
    { label: "Sort code", value: "23-14-70" },
  ],
  EUR: [
    { label: "IBAN", value: "BE71 9670 4102 2269" },
    { label: "BIC", value: "KOVABE2X" },
  ],
  CAD: [
    { label: "Account number", value: "2290 4417 03" },
    { label: "Transit number", value: "00012-621" },
  ],
};
