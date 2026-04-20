import React from 'react';
import { useBudget } from '../hooks/useBudget';
import { useCurrency } from '../hooks/useCurrency';

const BudgetCard = () => {
  const { remainingBudget, percentageUsed, monthlyBudget, totalExpenses } = useBudget();
  const { format } = useCurrency();

  const isExceeded = percentageUsed >= 100;
  const isWarning = percentageUsed >= 80 && percentageUsed < 100;

  let progressColor = 'var(--primary-color)';
  if (isWarning) progressColor = '#f39c12';
  if (isExceeded) progressColor = 'var(--danger-color)';

  return (
    <div className="budget-card glass-panel">
      <h3>Monthly Budget Tracker</h3>
      <div className="budget-info">
        <div className="budget-stat">
          <span className="label">Budget</span>
          <span className="value">{format(monthlyBudget)}</span>
        </div>
        <div className="budget-stat">
          <span className="label">Spent</span>
          <span className="value">{format(totalExpenses)}</span>
        </div>
        <div className="budget-stat">
          <span className="label">Remaining</span>
          <span className="value">{format(remainingBudget)}</span>
        </div>
      </div>
      <div className="progress-bar-container">
        <div 
          className="progress-bar-fill" 
          style={{ 
            width: `${Math.min(percentageUsed, 100)}%`, 
            backgroundColor: progressColor 
          }}
        ></div>
      </div>
      <p className="budget-status" style={{ color: progressColor }}>
        {isExceeded ? 'Budget Exceeded!' : `${percentageUsed.toFixed(1)}% Used`}
      </p>
    </div>
  );
};

export default BudgetCard;
