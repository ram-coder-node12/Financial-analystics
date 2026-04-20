import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { MdEdit, MdDelete } from 'react-icons/md';
import { useCurrency } from '../hooks/useCurrency';
import { format } from 'date-fns';

const TransactionCard = ({ transaction, onEdit, onDelete }) => {
  const { format: formatCurr } = useCurrency();
  const isIncome = transaction.type === 'income';

  return (
    <motion.div 
      className={`transaction-card ${transaction.type}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      layout
    >
      <div className="tc-left">
        <div className="tc-icon">
          {isIncome ? '💰' : '💸'}
        </div>
        <div className="tc-details">
          <h4>{transaction.title} {transaction.recurring && <span className="badge recurring">Recurring</span>}</h4>
          <span className="tc-category">{transaction.category}</span>
          <span className="tc-date">{format(new Date(transaction.date), 'MMM dd, yyyy')}</span>
        </div>
      </div>
      <div className="tc-right">
        <div className={`tc-amount ${transaction.type}`}>
          {isIncome ? '+' : '-'}{formatCurr(transaction.amount)}
        </div>
        <div className="tc-actions">
          <button onClick={() => onEdit(transaction)} className="btn-icon edit" title="Edit"><MdEdit /></button>
          <button onClick={() => onDelete(transaction.id)} className="btn-icon delete" title="Delete"><MdDelete /></button>
        </div>
      </div>
    </motion.div>
  );
};

export default TransactionCard;
