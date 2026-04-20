import React, { useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const CATEGORIES = ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions'];

const AddTransaction = () => {
  const { addTransaction } = useTransactions();
  const navigate = useNavigate();

  // Basic React state instead of react-hook-form
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    date: new Date(new Date().getTime() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0],
    type: 'expense',
    category: 'Food',
    notes: '',
    recurring: false
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.title || !formData.amount || !formData.date) {
      setError('Please fill out all required fields (Title, Amount, Date).');
      return;
    }
    if (Number(formData.amount) <= 0) {
      setError('Amount must be positive.');
      return;
    }

    const finalData = {
      ...formData,
      amount: Number(formData.amount),
      date: new Date(formData.date).toISOString()
    };
    
    addTransaction(finalData);
    toast.success('Transaction added successfully!');
    navigate('/transactions');
  };

  return (
    <div className="page add-transaction-page">
      <header className="page-header">
        <h1>Add Transaction</h1>
        <p>Record a new income or expense.</p>
      </header>

      <div className="form-container glass-panel">
        <form onSubmit={onSubmit} className="transaction-form">
          {error && <p className="error" style={{ marginBottom: '1rem' }}>{error}</p>}

          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              placeholder="e.g. Grocery shopping" 
            />
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label>Amount</label>
              <input 
                type="number" 
                name="amount" 
                step="0.01" 
                value={formData.amount} 
                onChange={handleChange} 
                placeholder="0.00" 
              />
            </div>

            <div className="form-group half">
              <label>Date</label>
              <input 
                type="date" 
                name="date" 
                value={formData.date} 
                onChange={handleChange} 
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label>Type</label>
              <select name="type" value={formData.type} onChange={handleChange}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="form-group half">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Notes (Optional)</label>
            <textarea 
              name="notes" 
              value={formData.notes} 
              onChange={handleChange} 
              placeholder="Additional details..." 
              rows={3}
            ></textarea>
          </div>

          <div className="form-group checkbox-group">
            <input 
              type="checkbox" 
              id="recurring" 
              name="recurring" 
              checked={formData.recurring} 
              onChange={handleChange} 
            />
            <label htmlFor="recurring">Mark as recurring transaction</label>
          </div>

          <button type="submit" className="btn-primary">Save Transaction</button>
        </form>
      </div>
    </div>
  );
};

export default AddTransaction;
