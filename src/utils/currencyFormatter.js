export const formatCurrency = (amount, currency = 'INR', exchangeRate = 1) => {
  const convertedAmount = amount * exchangeRate;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(convertedAmount);
};
