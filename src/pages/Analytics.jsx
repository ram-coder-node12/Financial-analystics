import React from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { ExpensePieChart, TrendLineChart, IncomeVsExpenseChart } from '../components/Charts';

const Analytics = () => {
  const { transactions } = useTransactions();

  // Basic pie data calculation
  const pieData = [];
  transactions.forEach(t => {
    if (t.type === 'expense') {
      const existing = pieData.find(item => item.category === t.category);
      if (existing) {
        existing.amount += Number(t.amount);
      } else {
        pieData.push({ category: t.category, amount: Number(t.amount) });
      }
    }
  });

  // Basic trend data calculation
  const monthlyData = {};
  transactions.forEach(t => {
    const monthYear = new Date(t.date).toLocaleString('default', { month: 'short', year: 'numeric' });
    if (!monthlyData[monthYear]) {
      monthlyData[monthYear] = 0;
    }
    if (t.type === 'expense') {
      monthlyData[monthYear] += Number(t.amount);
    }
  });

  const trendData = Object.keys(monthlyData).map(key => ({
    date: key,
    amount: monthlyData[key]
  })).sort((a, b) => new Date(a.date) - new Date(b.date));

  // Basic bar data calculation
  const barDataObj = { income: 0, expense: 0 };
  transactions.forEach(t => {
    if (t.type === 'income') barDataObj.income += Number(t.amount);
    if (t.type === 'expense') barDataObj.expense += Number(t.amount);
  });
  
  const barData = [{ name: 'Overall Financials', ...barDataObj }];

  return (
    <div className="page analytics-page">
      <header className="page-header">
        <h1>Analytics</h1>
        <p>In-depth insights into your financial behavior.</p>
      </header>

      <div className="analytics-grid">
        <ExpensePieChart data={pieData} />
        <TrendLineChart data={trendData} />
        <IncomeVsExpenseChart data={barData} />
      </div>
    </div>
  );
};

export default Analytics;
