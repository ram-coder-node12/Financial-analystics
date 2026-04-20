import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { fetchExchangeRate } from '../services/api';

// eslint-disable-next-line react-refresh/only-export-components
export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [budget, setBudget] = useState(() => {
    const savedLine = localStorage.getItem('budget');
    return savedLine ? JSON.parse(savedLine) : { monthlyBudget: 0 };
  });

  const [exchangeRate] = useState(1);
  const [currency, setCurrency] = useState('INR');

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(budget));
  }, [budget]);

  // Optionally fetch exchange rates once
  useEffect(() => {
    const getRate = async () => {
      try {
        await fetchExchangeRate('INR');
        // Example: If currency changed to USD
        // setExchangeRate(rate.USD);
      } catch (err) {
        console.error("Failed to fetch rates", err);
      }
    };
    getRate();
  }, []);

  const addTransaction = (transactionData) => {
    const newTransaction = {
      id: uuidv4(),
      ...transactionData,
      date: transactionData.date || new Date().toISOString(),
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateBudget = (newBudget) => {
    setBudget({ monthlyBudget: Number(newBudget) });
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      budget,
      updateBudget,
      currency,
      setCurrency,
      exchangeRate
    }}>
      {children}
    </FinanceContext.Provider>
  );
};
