import React from "react";

const SortDropdown = ({ currentSort, onSortChange }) => {
  const sortOptions = [
    { value: "date", label: "Date (Newest First)" },
    { value: "quantity", label: "Quantity (High to Low)" },
    { value: "customerName", label: "Customer Name (A-Z)" },
    { value: "finalAmount", label: "Amount (High to Low)" }
  ];

  return (
    <div className="sort-dropdown">
      <label htmlFor="sort-select">Sort by:</label>
      <select
        id="sort-select"
        value={currentSort}
        onChange={(e) => onSortChange(e.target.value)}
        className="sort-select"
      >
        {sortOptions.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortDropdown;
