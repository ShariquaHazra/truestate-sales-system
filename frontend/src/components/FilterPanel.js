
import React, { useState, useEffect } from "react";

const FilterPanel = ({ filters, filterOptions, onFilterChange }) => {
  const [localFilters, setLocalFilters] = useState({
    regions: filters.regions || [],
    genders: filters.genders || [],
    categories: filters.categories || [],
    tags: filters.tags || [],
    paymentMethods: filters.paymentMethods || [],
    ageRange: filters.ageRange || { min: "", max: "" },
    dateRange: filters.dateRange || { start: "", end: "" }
  });

  useEffect(() => {
    setLocalFilters({
      regions: filters.regions || [],
      genders: filters.genders || [],
      categories: filters.categories || [],
      tags: filters.tags || [],
      paymentMethods: filters.paymentMethods || [],
      ageRange: filters.ageRange || { min: "", max: "" },
      dateRange: filters.dateRange || { start: "", end: "" }
    });
  }, [filters]);

  const handleMultiSelectChange = (filterType, value, checked) => {
    let updatedValues;
    if (checked) {
      updatedValues = [...(localFilters[filterType] || []), value];
    } else {
      updatedValues = (localFilters[filterType] || []).filter(v => v !== value);
    }
    
    const newFilters = { ...localFilters, [filterType]: updatedValues };
    setLocalFilters(newFilters);
    onFilterChange({ [filterType]: updatedValues });
  };

  const handleAgeChange = (type, value) => {
    const newAgeRange = { ...localFilters.ageRange, [type]: value };
    const newFilters = { ...localFilters, ageRange: newAgeRange };
    setLocalFilters(newFilters);
    onFilterChange({ ageRange: newAgeRange });
  };

  const handleDateChange = (type, value) => {
    const newDateRange = { ...localFilters.dateRange, [type]: value };
    const newFilters = { ...localFilters, dateRange: newDateRange };
    setLocalFilters(newFilters);
    onFilterChange({ dateRange: newDateRange });
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      regions: [],
      genders: [],
      categories: [],
      tags: [],
      paymentMethods: [],
      ageRange: { min: "", max: "" },
      dateRange: { start: "", end: "" }
    };
    setLocalFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (localFilters.regions.length > 0) count++;
    if (localFilters.genders.length > 0) count++;
    if (localFilters.categories.length > 0) count++;
    if (localFilters.tags.length > 0) count++;
    if (localFilters.paymentMethods.length > 0) count++;
    if (localFilters.ageRange.min || localFilters.ageRange.max) count++;
    if (localFilters.dateRange.start || localFilters.dateRange.end) count++;
    return count;
  };

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>Filters {getActiveFilterCount() > 0 && `(${getActiveFilterCount()})`}</h3>
        {getActiveFilterCount() > 0 && (
          <button 
            type="button" 
            className="clear-all-filters"
            onClick={clearAllFilters}
          >
            Clear All
          </button>
        )}
      </div>

      <div className="filter-section">
        <h4>Customer Region</h4>
        <div className="filter-options">
          {filterOptions.regions?.map(region => (
            <div key={region} className="filter-option">
              <input
                type="checkbox"
                id={`region-${region}`}
                checked={localFilters.regions.includes(region)}
                onChange={(e) => handleMultiSelectChange('regions', region, e.target.checked)}
              />
              <label htmlFor={`region-${region}`}>{region}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Gender</h4>
        <div className="filter-options">
          {filterOptions.genders?.map(gender => (
            <div key={gender} className="filter-option">
              <input
                type="checkbox"
                id={`gender-${gender}`}
                checked={localFilters.genders.includes(gender)}
                onChange={(e) => handleMultiSelectChange('genders', gender, e.target.checked)}
              />
              <label htmlFor={`gender-${gender}`}>{gender}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Age Range</h4>
        <div className="range-inputs">
          <input
            type="number"
            placeholder="Min"
            min="0"
            value={localFilters.ageRange.min}
            onChange={(e) => handleAgeChange('min', e.target.value)}
          />
          <span>to</span>
          <input
            type="number"
            placeholder="Max"
            min="0"
            value={localFilters.ageRange.max}
            onChange={(e) => handleAgeChange('max', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-section">
        <h4>Product Category</h4>
        <div className="filter-options">
          {filterOptions.categories?.map(category => (
            <div key={category} className="filter-option">
              <input
                type="checkbox"
                id={`category-${category}`}
                checked={localFilters.categories.includes(category)}
                onChange={(e) => handleMultiSelectChange('categories', category, e.target.checked)}
              />
              <label htmlFor={`category-${category}`}>{category}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Tags</h4>
        <div className="filter-options">
          {filterOptions.tags?.map(tag => (
            <div key={tag} className="filter-option">
              <input
                type="checkbox"
                id={`tag-${tag}`}
                checked={localFilters.tags.includes(tag)}
                onChange={(e) => handleMultiSelectChange('tags', tag, e.target.checked)}
              />
              <label htmlFor={`tag-${tag}`}>{tag}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Payment Method</h4>
        <div className="filter-options">
          {filterOptions.paymentMethods?.map(method => (
            <div key={method} className="filter-option">
              <input
                type="checkbox"
                id={`method-${method}`}
                checked={localFilters.paymentMethods.includes(method)}
                onChange={(e) => handleMultiSelectChange('paymentMethods', method, e.target.checked)}
              />
              <label htmlFor={`method-${method}`}>{method}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Date Range</h4>
        <div className="date-inputs">
          <input
            type="date"
            value={localFilters.dateRange.start}
            onChange={(e) => handleDateChange('start', e.target.value)}
          />
          <span>to</span>
          <input
            type="date"
            value={localFilters.dateRange.end}
            onChange={(e) => handleDateChange('end', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;


