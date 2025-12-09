const express = require('express');
const router = express.Router();
const { getSales, getFilterOptions, getSummary } = require('../controllers/salesController');

// GET /api/sales - Get sales data with filters
router.get('/', getSales);

// GET /api/sales/filters - Get available filter options
router.get('/filters', getFilterOptions);

// GET /api/sales/summary - Get sales summary statistics
router.get('/summary', getSummary);

module.exports = router;
