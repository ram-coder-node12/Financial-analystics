import React, { useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import TransactionCard from '../components/TransactionCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';

const Transactions = () => {
  const { transactions, deleteTransaction } = useTransactions();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'All',
    type: 'All',
    sortBy: 'date-desc'
  });

  // Basic filtering and sorting
  let filteredAndSorted = [...transactions];

  // Search
  if (searchTerm) {
    const lower = searchTerm.toLowerCase();
    filteredAndSorted = filteredAndSorted.filter(t => 
      t.title.toLowerCase().includes(lower) || 
      (t.notes && t.notes.toLowerCase().includes(lower))
    );
  }

  // Filter
  if (filters.category !== 'All') {
    filteredAndSorted = filteredAndSorted.filter(t => t.category === filters.category);
  }
  if (filters.type !== 'All') {
    filteredAndSorted = filteredAndSorted.filter(t => t.type === filters.type);
  }

  // Sort
  filteredAndSorted.sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    const amtA = Number(a.amount);
    const amtB = Number(b.amount);

    if (filters.sortBy === 'date-desc') return dateB - dateA;
    if (filters.sortBy === 'date-asc') return dateA - dateB;
    if (filters.sortBy === 'amount-desc') return amtB - amtA;
    if (filters.sortBy === 'amount-asc') return amtA - amtB;
    
    return 0;
  });

  return (
    <div className="page transactions-page">
      <header className="page-header">
        <h1>Transactions</h1>
        <p>Manage and track all your financial history.</p>
      </header>

      <div className="controls-section glass-panel">
        <SearchBar onSearch={setSearchTerm} />
        <Filters filters={filters} setFilters={setFilters} />
      </div>

      <div className="transaction-list">
        {filteredAndSorted.length > 0 ? (
          filteredAndSorted.map(t => (
            <TransactionCard 
              key={t.id} 
              transaction={t} 
              onDelete={deleteTransaction} 
              onEdit={() => {}} // Handle navigation in real app if edit wanted
            />
          ))
        ) : (
          <p className="empty-state">No transactions found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default Transactions;
