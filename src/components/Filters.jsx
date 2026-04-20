import React from 'react';

const CATEGORIES = ['All', 'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions'];

const Filters = ({ filters, setFilters }) => {
  return (
    <div className="filters-container glass-panel">
      <div className="filter-group">
        <label>Category</label>
        <select 
          value={filters.category} 
          onChange={(e) => setFilters({...filters, category: e.target.value})}
        >
          {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>
      
      <div className="filter-group">
        <label>Type</label>
        <select 
          value={filters.type} 
          onChange={(e) => setFilters({...filters, type: e.target.value})}
        >
          <option value="All">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By</label>
        <select 
          value={filters.sortBy} 
          onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
        >
          <option value="date-desc">Date (Newest)</option>
          <option value="date-asc">Date (Oldest)</option>
          <option value="amount-desc">Amount (Highest)</option>
          <option value="amount-asc">Amount (Lowest)</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
