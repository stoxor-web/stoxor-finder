// Currency conversion utilities
// Rates can be updated from a config file or API

export type Currency = 'CNY' | 'EUR' | 'GBP';

// Configurable exchange rates (CNY base)
export const EXCHANGE_RATES: Record<Currency, number> = {
  CNY: 1,
  EUR: 0.121, // 1 CNY = 0.121 EUR
  GBP: 0.103, // 1 CNY = 0.103 GBP
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  CNY: '¥',
  EUR: '€',
  GBP: '£',
};

export const CURRENCY_NAMES: Record<Currency, string> = {
  CNY: 'Yuan',
  EUR: 'Euro',
  GBP: 'Livre',
};

/**
 * Convert price from CNY to target currency
 */
export function convertPrice(priceCNY: number, targetCurrency: Currency): number {
  const rate = EXCHANGE_RATES[targetCurrency];
  return Math.round(priceCNY * rate * 100) / 100;
}

/**
 * Format price with currency symbol
 */
export function formatPrice(price: number, currency: Currency): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  
  if (currency === 'CNY') {
    return `${symbol}${price.toFixed(0)}`;
  }
  
  return `${symbol}${price.toFixed(2)}`;
}

/**
 * Get formatted price in target currency from CNY
 */
export function getPriceDisplay(priceCNY: number, targetCurrency: Currency): string {
  const converted = convertPrice(priceCNY, targetCurrency);
  return formatPrice(converted, targetCurrency);
}

/**
 * Get price comparison string showing CNY and converted price
 */
export function getPriceWithBase(priceCNY: number, targetCurrency: Currency): {
  base: string;
  converted: string;
} {
  return {
    base: formatPrice(priceCNY, 'CNY'),
    converted: getPriceDisplay(priceCNY, targetCurrency),
  };
}
