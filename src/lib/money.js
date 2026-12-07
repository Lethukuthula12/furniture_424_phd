// All prices in the app are integer cents (R8,999.00 = 899900); src/lib/api.js converts Shopify's
// decimal amounts to cents.
const zar = new Intl.NumberFormat('en-ZA', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPrice(cents) {
  const n = Number(cents);
  if (!Number.isFinite(n)) return 'R—';
  return `R${zar.format(n / 100)}`;
}
