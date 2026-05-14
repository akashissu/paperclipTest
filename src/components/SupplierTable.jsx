import React from 'react';

function SupplierTable() {
  return (
    <section>
      <h2>Supplier Table</h2>
      <table className="supplier-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Contact</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {/* Supplier data would be mapped here */}
        </tbody>
      </table>
    </section>
  );
}

export default SupplierTable;