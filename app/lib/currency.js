// Multi-currency support for Solvik landing.
// Conversion rates approximated to 1 MXN as base. Edit when exchange rates shift.

export const CURRENCIES = {
  MXN: {
    code: 'MXN',
    symbol: '$',
    locale: 'es-MX',
    label: 'Pesos mexicanos',
    flag: 'MX',
    rate: 1,
    defaultBill: 2200,
    range: { min: 600, max: 8000, step: 50 },
    presets: [1200, 2200, 3500, 5500],
    planRent: 899,
    planCredit: 1240,
    utility: { name: 'CFE', country: 'México' },
    sampleVenta: 84.3,
  },
  COP: {
    // 1 MXN ≈ 240 COP
    code: 'COP',
    symbol: '$',
    locale: 'es-CO',
    label: 'Pesos colombianos',
    flag: 'CO',
    rate: 240,
    defaultBill: 520000,
    range: { min: 150000, max: 2000000, step: 10000 },
    presets: [280000, 520000, 850000, 1300000],
    planRent: 215000,
    planCredit: 295000,
    utility: { name: 'Codensa / EPM / Air-e', country: 'Colombia' },
    sampleVenta: 20000,
  },
  USD: {
    // 1 MXN ≈ 0.055 USD
    code: 'USD',
    symbol: '$',
    locale: 'en-US',
    label: 'US Dollars',
    flag: 'US',
    rate: 0.055,
    defaultBill: 120,
    range: { min: 30, max: 450, step: 5 },
    presets: [60, 120, 200, 320],
    planRent: 49,
    planCredit: 69,
    utility: { name: 'tu compañía local', country: 'tu país' },
    sampleVenta: 4.6,
  },
};

export const DEFAULT_CURRENCY = 'MXN';

export function detectCurrency() {
  if (typeof navigator === 'undefined') return DEFAULT_CURRENCY;
  const lang = (navigator.language || '').toLowerCase();
  if (lang.includes('co')) return 'COP';
  if (lang.includes('en') || lang.includes('us')) return 'USD';
  return 'MXN';
}

export function formatMoney(amount, currencyCode, opts = {}) {
  const c = CURRENCIES[currencyCode] || CURRENCIES[DEFAULT_CURRENCY];
  const value = Number(amount) || 0;
  const { decimals } = opts;
  return new Intl.NumberFormat(c.locale, {
    style: 'currency',
    currency: c.code,
    minimumFractionDigits: decimals ?? (value < 100 ? 2 : 0),
    maximumFractionDigits: decimals ?? (value < 100 ? 2 : 0),
  }).format(value);
}

export function formatNumber(amount, currencyCode) {
  const c = CURRENCIES[currencyCode] || CURRENCIES[DEFAULT_CURRENCY];
  return new Intl.NumberFormat(c.locale).format(Number(amount) || 0);
}
