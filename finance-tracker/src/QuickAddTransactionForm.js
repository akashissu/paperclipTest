import React, { useState } from 'react';

const QuickAddTransactionForm = ({ onAddTransaction }) => {
  const [formData, setFormData] = useState({ date: '', description: '', amount: '', category: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTransaction(formData);
    setFormData({ date: '', description: '', amount: '', category: '' });
  };

  return (
    <form className="quick-add-transaction-form" onSubmit={handleSubmit}>
      <input type="date" name="date" value={formData.date} onChange={handleChange} placeholder="Date" required />
      <input type="text" name="description" value={formData.description} onChange={handleChange} placeholder="Description" required />
      <input type="number" name="amount" value={formData.amount} onChange={handleChange} placeholder="Amount" required />
      <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="Category" required />
      <button type="submit">Add Transaction</button>
    </form>
  );
};

export default QuickAddTransactionForm;