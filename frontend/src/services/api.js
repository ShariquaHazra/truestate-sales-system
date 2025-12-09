import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Sales API functions
export const fetchSalesData = async (filters = {}) => {
  const params = new URLSearchParams();
  
  // Add all filter parameters
  Object.keys(filters).forEach(key => {
    const value = filters[key];
    
    if (value !== null && value !== undefined && value !== '') {
      if (Array.isArray(value) && value.length > 0) {
        params.append(key, value.join(','));
      } else if (typeof value === 'object') {
        if (key === 'ageRange') {
          if (value.min) params.append('ageMin', value.min);
          if (value.max) params.append('ageMax', value.max);
        } else if (key === 'dateRange') {
          if (value.start) params.append('dateStart', value.start);
          if (value.end) params.append('dateEnd', value.end);
        }
      } else {
        params.append(key, value.toString());
      }
    }
  });

  try {
    const response = await api.get(`/sales?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching sales data:', error);
    throw error;
  }
};

export const fetchFilterOptions = async () => {
  try {
    const response = await api.get('/sales/filters');
    return response.data;
  } catch (error) {
    console.error('Error fetching filter options:', error);
    throw error;
  }
};

export const fetchSummary = async () => {
  try {
    const response = await api.get('/sales/summary');
    return response.data;
  } catch (error) {
    console.error('Error fetching summary:', error);
    throw error;
  }
};

export default api;
