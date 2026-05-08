import React from 'react';
import { BillingSummaryCards, InvoicesTable, PaymentMethods, PlanComparison, UsageCharts, AccountSettingsPanel } from './components';

const BillingDashboard = () => {
  return (
    <div>
      <header>SaaS Billing Dashboard</header>
      <BillingSummaryCards />
      <InvoicesTable />
      <PaymentMethods />
      <PlanComparison />
      <UsageCharts />
      <AccountSettingsPanel />
    </div>
  );
};

export default BillingDashboard;
