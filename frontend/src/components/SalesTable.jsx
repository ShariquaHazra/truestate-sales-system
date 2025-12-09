import React from 'react';
import { format } from 'date-fns';

const SalesTable = ({ salesData }) => {
  if (!salesData || salesData.length === 0) {
    return (
      <div className="no-results">
        <p>No sales data found matching your criteria.</p>
        <p>Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="sales-table-container">
      <table className="sales-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Customer Name</th>
            <th>Phone</th>
            <th>Region</th>
            <th>Product</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Total Amount</th>
            <th>Payment Method</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {salesData.map((sale, index) => (
            <tr key={`${sale.customer.id}-${sale.product.id}-${index}`}>
              <td>
                {format(new Date(sale.operational.date), 'MMM dd, yyyy')}
              </td>
              <td>{sale.customer.name}</td>
              <td>{sale.customer.phone}</td>
              <td>{sale.customer.region}</td>
              <td>{sale.product.name}</td>
              <td>{sale.product.category}</td>
              <td>{sale.sales.quantity}</td>
              <td>${sale.sales.finalAmount.toFixed(2)}</td>
              <td>{sale.operational.paymentMethod}</td>
              <td>
                <span className={`status ${sale.operational.orderStatus.toLowerCase()}`}>
                  {sale.operational.orderStatus}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesTable;