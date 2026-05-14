import React from 'react';
import './App.css';
import InventoryGrid from './components/InventoryGrid';
import ShipmentStatus from './components/ShipmentStatus';
import StockAlerts from './components/StockAlerts';
import SupplierTable from './components/SupplierTable';
import OrderTracking from './components/OrderTracking';
import AnalyticsWidgets from './components/AnalyticsWidgets';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Warehouse Management Dashboard</h1>
      </header>
      <main>
        <InventoryGrid />
        <ShipmentStatus />
        <StockAlerts />
        <SupplierTable />
        <OrderTracking />
        <AnalyticsWidgets />
      </main>
    </div>
  );
}

export default App;