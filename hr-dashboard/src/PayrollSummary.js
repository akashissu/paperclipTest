import React from 'react';

const PayrollSummary = ({ payrolls = [] }) => {
  return (
    <section className="payroll-summary">
      <h2>Payroll Summary</h2>
      <ul>
        {payrolls.map(payroll => (
          <li key={payroll.id}>
            <strong>{payroll.employee}</strong>
            <p>Salary: {payroll.salary}</p>
            <p>Bonuses: {payroll.bonuses}</p>
            <p>Deductions: {payroll.deductions}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PayrollSummary;