export type Currency = "USD" | "GBP" | "EUR" | "CAD";

export const CURRENCIES: { code: Currency; name: string; symbol: string }[] = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
];

/** Sample rates for the demo: how many units of each currency one US dollar buys. */
export const USD_RATES: Record<Currency, number> = { USD: 1, GBP: 0.79, EUR: 0.92, CAD: 1.37 };

/** Fee charged on conversions, as a fraction (0.4%). Shown to the user before they confirm. */
export const CONVERT_FEE = 0.004;

export function rate(from: Currency, to: Currency) {
  return USD_RATES[to] / USD_RATES[from];
}

/** Money is stored as integer cents to avoid floating point drift. */
export function convertCents(cents: number, from: Currency, to: Currency) {
  return Math.round(cents * rate(from, to));
}

export function formatMoney(cents: number, currency: Currency, opts: { sign?: boolean } = {}) {
  const symbol = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "";
  const abs = Math.abs(cents) / 100;
  const body = abs.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sign = cents < 0 ? "−" : opts.sign ? "+" : "";
  return `${sign}${symbol}${body}`;
}

/** Parse a user-typed amount like "1,250.5" into cents. Returns null when invalid. */
export function parseAmount(input: string): number | null {
  const clean = input.replace(/[,\s]/g, "");
  if (!/^\d+(\.\d{0,2})?$/.test(clean)) return null;
  const cents = Math.round(parseFloat(clean) * 100);
  return cents > 0 ? cents : null;
}
