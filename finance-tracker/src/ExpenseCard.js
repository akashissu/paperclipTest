import React from 'react';

const ExpenseCard = ({ category, amount, limit }) => {
  const usagePercent = ((amount / limit) * 100).toFixed(2);
  return (
    <div className="expense-card">
      <h3>{category}</h3>
      <p>Amount Spent: ${amount}</p>
      <p>Limit: ${limit}</p>
      <p>Usage: {usagePercent}%</p>
    </div>
  );
};

export default ExpenseCard;