import React from 'react';

const CustomerDetailsSidebar = ({ customer = {} }) => {
  const { name = 'Anonymous', contact = 'N/A', history = [] } = customer;

  return (
    <aside className="customer-details-sidebar">
      <h2>Customer Details</h2>
      <p>Name: {name}</p>
      <p>Contact: {contact}</p>
      <h3>History</h3>
      <ul>
        {history.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </aside>
  );
};

export default CustomerDetailsSidebar;