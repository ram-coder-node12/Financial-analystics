import React from 'react';
import { useBudget } from '../hooks/useBudget';
import { useCurrency } from '../hooks/useCurrency';
import { useTransactions } from '../hooks/useTransactions';
import BudgetCard from '../components/BudgetCard';
import { ExpensePieChart } from '../components/Charts';
import TransactionCard from '../components/TransactionCard';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { totalIncome, totalExpenses, netBalance } = useBudget();
  const { transactions, deleteTransaction } = useTransactions();
  const { format } = useCurrency();

  const isPositive = netBalance >= 0;

  // Prepare Pie Chart Data using basic logic
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const expensesByCategory = [];
  transactions.forEach(t => {
    const d = new Date(t.date);
    if (t.type === 'expense' && d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
      const existing = expensesByCategory.find(item => item.category === t.category);
      if (existing) {
        existing.amount += Number(t.amount);
      } else {
        expensesByCategory.push({ category: t.category, amount: Number(t.amount) });
      }
    }
  });

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="page dashboard-page">
      <header className="page-header">
        <h1>Overview</h1>
        <p>Welcome back! Here's your financial summary.</p>
      </header>

      <div className="summary-cards">
        <div className="summary-card glass-panel">
          <h3>Total Income</h3>
          <h2 className="income-amount">{format(totalIncome)}</h2>
        </div>
        <div className="summary-card glass-panel">
          <h3>Total Expenses</h3>
          <h2 className="expense-amount">{format(totalExpenses)}</h2>
        </div>
        <div className="summary-card glass-panel">
          <h3>Net Balance</h3>
          <h2 className={isPositive ? 'income-amount' : 'expense-amount'}>
            {isPositive ? '+' : ''}{format(netBalance)}
          </h2>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="grid-left">
          <BudgetCard />
          <div style={{ marginTop: '2rem' }}>
            <ExpensePieChart data={expensesByCategory} />
          </div>
        </div>
        
        <div className="grid-right">
          <div className="recent-transactions glass-panel">
            <div className="rt-header">
              <h3>Recent Transactions</h3>
              <Link to="/transactions" className="btn-text">View All</Link>
            </div>
            {recentTransactions.length > 0 ? (
              <div className="transaction-list">
                {recentTransactions.map(t => (
                  <TransactionCard 
                    key={t.id} 
                    transaction={t} 
                    onDelete={deleteTransaction} 
                    onEdit={() => {}} 
                  />
                ))}
              </div>
            ) : (
              <p className="empty-state">No recent transactions.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
