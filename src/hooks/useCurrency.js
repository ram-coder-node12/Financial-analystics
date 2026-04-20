import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { formatCurrency } from '../utils/currencyFormatter';

export const useCurrency = () => {
  const { currency, exchangeRate, setCurrency } = useContext(FinanceContext);

  const format = (amount) => {
    return formatCurrency(amount, currency, exchangeRate);
  };

  return { currency, setCurrency, format };
};
