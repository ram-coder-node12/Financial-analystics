import React, { useState } from 'react';
import { useBudget } from '../hooks/useBudget';
import BudgetCard from '../components/BudgetCard';
import { toast } from 'react-toastify';

const Budget = () => {
  const { monthlyBudget, updateBudget } = useBudget();
  const [newBudget, setNewBudget] = useState(monthlyBudget || '');

  const handleUpdate = (e) => {
    e.preventDefault();
    if (newBudget <= 0) {
      toast.error("Please enter a valid budget amount over 0");
      return;
    }
    updateBudget(Number(newBudget));
    toast.success("Budget updated successfully!");
  };

  return (
    <div className="page budget-page">
      <header className="page-header">
        <h1>Budget Management</h1>
        <p>Set a monthly budget to track your spending habits.</p>
      </header>

      <div className="budget-settings-container glass-panel">
        <form onSubmit={handleUpdate} className="budget-form">
          <label>Update Monthly Budget</label>
          <div className="input-with-button">
            <input 
              type="number" 
              value={newBudget} 
              onChange={e => setNewBudget(e.target.value)} 
              placeholder="Enter amount"
              step="any"
            />
            <button type="submit" className="btn-primary">Set Limit</button>
          </div>
        </form>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <BudgetCard />
      </div>
    </div>
  );
};

export default Budget;
