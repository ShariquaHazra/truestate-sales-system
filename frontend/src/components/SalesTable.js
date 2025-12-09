
import React from "react";
import { format } from "date-fns";

const SalesTable = ({ salesData }) => {
  if (!salesData || salesData.length === 0) {
    return (
      <div className="no-results">
        <h3>No sales data found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }

  // Helper function to format currency
  const formatCurrency = (amount) => {
    if (!amount && amount !== 0) return "$0.00";
    
    // Convert to number if it's a string
    const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
    
    if (isNaN(numAmount)) return "$0.00";
    
    return `$${numAmount.toFixed(2)}`;
  };

  // Helper function to get safe value
  const getSafeValue = (obj, path, defaultValue = "") => {
    try {
      const value = path.split('.').reduce((o, key) => o && o[key], obj);
      return value !== undefined ? value : defaultValue;
    } catch {
      return defaultValue;
    }
  };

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
            <th>Final Amount</th>
            <th>Payment Method</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {salesData.map((sale, index) => {
            // Safely get values with fallbacks
            const date = getSafeValue(sale, 'operational.date');
            const customerName = getSafeValue(sale, 'customer.name', 'Unknown');
            const phone = getSafeValue(sale, 'customer.phone', 'N/A');
            const region = getSafeValue(sale, 'customer.region', 'Unknown');
            const productName = getSafeValue(sale, 'product.name', 'Unknown');
            const category = getSafeValue(sale, 'product.category', 'Uncategorized');
            const quantity = getSafeValue(sale, 'sales.quantity', 0);
            const finalAmount = getSafeValue(sale, 'sales.finalAmount', 0);
            const paymentMethod = getSafeValue(sale, 'operational.paymentMethod', 'Unknown');
            const orderStatus = getSafeValue(sale, 'operational.orderStatus', 'Pending');
            
            return (
              <tr key={sale.id || `sale-${index}`}>
                <td>
                  {date ? format(new Date(date), "MMM dd, yyyy") : "N/A"}
                </td>
                <td>{customerName}</td>
                <td>{phone}</td>
                <td>{region}</td>
                <td>{productName}</td>
                <td>{category}</td>
                <td>{quantity}</td>
                <td>{formatCurrency(finalAmount)}</td>
                <td>{paymentMethod}</td>
                <td>
                  <span className={`status ${orderStatus.toLowerCase()}`}>
                    {orderStatus}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default SalesTable;


