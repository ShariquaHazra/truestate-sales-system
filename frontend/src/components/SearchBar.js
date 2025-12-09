
import React, { useState } from "react";

function SearchBar({ onSearch, initialValue = "" }) {
  const [searchTerm, setSearchTerm] = useState(initialValue);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };
  
  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
  };
  
  const handleClear = () => {
    setSearchTerm("");
    onSearch("");
  };
  
  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-container">
        <input
          type="text"
          placeholder="Search by customer name or phone number..."
          value={searchTerm}
          onChange={handleChange}
          className="search-input"
        />
        {searchTerm && (
          <button 
            type="button" 
            className="clear-search"
            onClick={handleClear}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
      <button type="submit" className="search-button">
        🔍 Search
      </button>
    </form>
  );
}

export default SearchBar;