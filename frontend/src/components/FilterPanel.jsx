import React, { useState } from 'react';

const FilterPanel = ({ filters, filterOptions, onFilterChange }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleMultiSelectChange = (filterType, value, checked) => {
    let updatedValues;
    if (checked) {
      updatedValues = [...(localFilters[filterType] || []), value];
    } else {
      updatedValues = (localFilters[filterType] || []).filter(v => v !== value);
    }
    
    const newFilters = { ...localFilters, [filterType]: updatedValues };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleAgeRangeChange = (type, value) => {
    const newAgeRange = {
      ...localFilters.ageRange,
      [type]: parseInt(value) || 0
    };
    const newFilters = { ...localFilters, ageRange: newAgeRange };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleDateRangeChange = (type, value) => {
    const newDateRange = {
      ...localFilters.dateRange,
      [type]: value
    };
    const newFilters = { ...localFilters, dateRange: newDateRange };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      search: filters.search,
      sortBy: filters.sortBy,
      page: 1,
      limit: 10
    };
    setLocalFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>Filters</h3>
        <button onClick={clearFilters} className="clear-filters">
          Clear All
        </button>
      </div>

      {/* Region Filter */}
      <div className="filter-group">
        <label>Customer Region</label>
        {filterOptions.regions?.map(region => (
          <div key={region} className="filter-option">
            <input
              type="checkbox"
              id={`region-${region}`}
              checked={(localFilters.regions || []).includes(region)}
              onChange={(e) => handleMultiSelectChange('regions', region, e.target.checked)}
            />
            <label htmlFor={`region-${region}`}>{region}</label>
          </div>
        ))}
      </div>

      {/* Gender Filter */}
      <div className="filter-group">
        <label>Gender</label>
        {filterOptions.genders?.map(gender => (
          <div key={gender} className="filter-option">
            <input
              type="checkbox"
              id={`gender-${gender}`}
              checked={(localFilters.genders || []).includes(gender)}
              onChange={(e) => handleMultiSelectChange('genders', gender, e.target.checked)}
            />
            <label htmlFor={`gender-${gender}`}>{gender}</label>
          </div>
        ))}
      </div>

      {/* Age Range Filter */}
      <div className="filter-group">
        <label>Age Range</label>
        <div className="range-inputs">
          <input
            type="number"
            placeholder="Min"
            value={localFilters.ageRange?.min || ''}
            onChange={(e) => handleAgeRangeChange('min', e.target.value)}
          />
          <span>to</span>
          <input
            type="number"
            placeholder="Max"
            value={localFilters.ageRange?.max || ''}
            onChange={(e) => handleAgeRangeChange('max', e.target.value)}
          />
        </div>
      </div>

      {/* Product Category Filter */}
      <div className="filter-group">
        <label>Product Category</label>
        {filterOptions.categories?.map(category => (
          <div key={category} className="filter-option">
            <input
              type="checkbox"
              id={`category-${category}`}
              checked={(localFilters.categories || []).includes(category)}
              onChange={(e) => handleMultiSelectChange('categories', category, e.target.checked)}
            />
            <label htmlFor={`category-${category}`}>{category}</label>
          </div>
        ))}
      </div>

      {/* More filters for tags, payment method, date range would follow similar pattern */}
    </div>
  );
};

export default FilterPanel;