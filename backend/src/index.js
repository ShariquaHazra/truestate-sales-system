const express = require('express');
const cors = require('cors');
const salesRoutes = require('./routes/salesRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/sales', salesRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'Retail Sales Management System API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Retail Sales Management System API',
    version: '1.0.0',
    description: 'Full-featured API for managing retail sales data',
    features: [
      'Advanced search by customer name/phone',
      'Multi-select filtering',
      'Sorting by various fields',
      'Pagination',
      'Real CSV data support'
    ],
    endpoints: {
      sales: {
        url: '/api/sales',
        methods: ['GET'],
        queryParams: ['search', 'regions', 'genders', 'categories', 'tags', 'paymentMethods', 'sortBy', 'page', 'limit']
      },
      filters: {
        url: '/api/sales/filters',
        methods: ['GET'],
        description: 'Get available filter options'
      },
      summary: {
        url: '/api/sales/summary',
        methods: ['GET'],
        description: 'Get sales summary statistics'
      },
      health: {
        url: '/health',
        methods: ['GET'],
        description: 'Health check endpoint'
      }
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err.message);
  res.status(500).json({ 
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false,
    error: 'Route not found',
    message: `The requested route ${req.originalUrl} does not exist`
  });
});

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Retail Sales Management System Backend');
  console.log('='.repeat(50));
  console.log(`📍 Port: ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log('📊 Endpoints:');
  console.log(`   • API: http://localhost:${PORT}/api/sales`);
  console.log(`   • Filters: http://localhost:${PORT}/api/sales/filters`);
  console.log(`   • Summary: http://localhost:${PORT}/api/sales/summary`);
  console.log(`   • Health: http://localhost:${PORT}/health`);
  console.log(`   • Docs: http://localhost:${PORT}/`);
  console.log('='.repeat(50));
  console.log('✅ Server started successfully!');
  console.log('📂 Loading sales data from CSV file...');
});
