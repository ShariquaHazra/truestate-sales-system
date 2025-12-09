import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import SalesTable from '../components/SalesTable';
import SortDropdown from '../components/SortDropdown';
import Pagination from '../components/Pagination';
import { fetchSalesData, fetchFilterOptions } from '../services/api';

const Dashboard = () => {
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    regions: [],
    genders: [],
    categories: [],
    tags: [],
    paymentMethods: [],
    ageRange: { min: 0, max: 100 },
    dateRange: { start: '', end: '' },
    sortBy: 'date',
    page: 1,
    limit: 10
  });
  const [pagination, setPagination] = useState({});
  const [filterOptions, setFilterOptions] = useState({});

  useEffect(() => {
    loadFilterOptions();
    loadSalesData();
  }, [filters]);

  const loadFilterOptions = async () => {
    try {
      const options = await fetchFilterOptions();
      setFilterOptions(options);
    } catch (error) {
      console.error('Error loading filter options:', error);
    }
  };

  const loadSalesData = async () => {
    setLoading(true);
    try {
      const result = await fetchSalesData(filters);
      setSalesData(result.data);
      setPagination(result.pagination);
    } catch (error) {
      console.error('Error loading sales data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchTerm) => {
    setFilters(prev => ({ ...prev, search: searchTerm, page: 1 }));
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters, page: 1 }));
  };

  const handleSortChange = (sortBy) => {
    setFilters(prev => ({ ...prev, sortBy, page: 1 }));
  };

  const handlePageChange = (page) => {
    setFilters(prev => ({ ...prev, page }));
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <SearchBar onSearch={handleSearch} />
        <SortDropdown 
          currentSort={filters.sortBy} 
          onSortChange={handleSortChange}
        />
      </div>
      
      <div className="dashboard-content">
        <FilterPanel
          filters={filters}
          filterOptions={filterOptions}
          onFilterChange={handleFilterChange}
        />
        
        <div className="sales-container">
          {loading ? (
            <div className="loading">Loading sales data...</div>
          ) : (
            <>
              <SalesTable salesData={salesData} />
              <Pagination
                pagination={pagination}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;