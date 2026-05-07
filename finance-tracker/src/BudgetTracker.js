import React from 'react';

const BudgetTracker = ({ expenses = [], budget }) => {
  const totalSpent = expenses.reduce((total, expense) => total + expense.amount, 0);

  return (
    <section className="budget-tracker">
      <h2>Budget Tracker</h2>
      <p>Total Budget: ${budget}</p>
      <p>Total Spent: ${totalSpent}</p>
      <p>Remaining: ${budget - totalSpent}</p>
    </section>
  );
};

export default BudgetTracker;