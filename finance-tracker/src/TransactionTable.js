import React from 'react';

const TransactionTable = ({ transactions = [] }) => {
  return (
    <section className="transaction-table">
      <h2>Transactions</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx.id}>
              <td>{tx.date}</td>
              <td>{tx.description}</td>
              <td>${tx.amount}</td>
              <td>{tx.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default TransactionTable;