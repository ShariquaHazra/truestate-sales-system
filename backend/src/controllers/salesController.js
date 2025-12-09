const salesService = require('../services/salesService');

const getSales = async (req, res) => {
  try {
    console.log('📥 Received sales request with query:', req.query);
    
    const filters = {
      search: req.query.search?.trim() || '',
      regions: req.query.regions ? req.query.regions.split(',').filter(Boolean) : [],
      genders: req.query.genders ? req.query.genders.split(',').filter(Boolean) : [],
      categories: req.query.categories ? req.query.categories.split(',').filter(Boolean) : [],
      tags: req.query.tags ? req.query.tags.split(',').filter(Boolean) : [],
      paymentMethods: req.query.paymentMethods ? req.query.paymentMethods.split(',').filter(Boolean) : [],
      orderStatuses: req.query.orderStatuses ? req.query.orderStatuses.split(',').filter(Boolean) : [],
      ageRange: {
        min: req.query.ageMin ? parseInt(req.query.ageMin) : null,
        max: req.query.ageMax ? parseInt(req.query.ageMax) : null
      },
      dateRange: {
        start: req.query.dateStart || null,
        end: req.query.dateEnd || null
      },
      sortBy: req.query.sortBy || 'date',
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 10
    };

    console.log('🔍 Applied filters:', JSON.stringify(filters, null, 2));
    
    const result = await salesService.searchSales(filters);
    
    console.log(`✅ Returning ${result.data.length} records out of ${result.total} total`);
    
    res.json({
      success: true,
      message: 'Sales data retrieved successfully',
      data: result.data,
      pagination: result.pagination,
      total: result.total,
      filters: filters,
      filterOptions: result.filterOptions,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Error in getSales:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch sales data',
      message: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

const getFilterOptions = async (req, res) => {
  try {
    console.log('📥 Received filter options request');
    
    const filterOptions = await salesService.getFilterOptions();
    
    console.log(`✅ Returning filter options with ${Object.keys(filterOptions).length} categories`);
    
    res.json({
      success: true,
      message: 'Filter options retrieved successfully',
      data: filterOptions,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Error in getFilterOptions:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch filter options',
      message: error.message
    });
  }
};

const getSummary = async (req, res) => {
  try {
    console.log('📥 Received summary request');
    
    const summary = await salesService.getSalesSummary();
    
    console.log(`✅ Returning summary data`);
    
    res.json({
      success: true,
      message: 'Sales summary retrieved successfully',
      data: summary,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Error in getSummary:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch summary',
      message: error.message
    });
  }
};

module.exports = {
  getSales,
  getFilterOptions,
  getSummary
};
