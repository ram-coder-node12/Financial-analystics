import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';

export const useBudget = () => {
  const { transactions, budget, updateBudget } = useContext(FinanceContext);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const currentMonthTransactions = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalIncome = currentMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpenses = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const allTimeIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const allTimeExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const netBalance = allTimeIncome - allTimeExpenses;
  const remainingBudget = budget.monthlyBudget - totalExpenses;
  const percentageUsed = budget.monthlyBudget > 0 ? (totalExpenses / budget.monthlyBudget) * 100 : 0;

  return {
    totalIncome,
    totalExpenses,
    netBalance,
    remainingBudget,
    percentageUsed,
    monthlyBudget: budget.monthlyBudget,
    updateBudget
  };
};
