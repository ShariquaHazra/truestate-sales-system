const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const Sales = require('../models/Sales');

class DataLoader {
  constructor() {
    this.salesData = [];
    this.filters = {
      regions: new Set(),
      genders: new Set(),
      categories: new Set(),
      paymentMethods: new Set(),
      tags: new Set(),
      orderStatuses: new Set()
    };
    this.ageRange = { min: Infinity, max: -Infinity };
    this.dateRange = { min: null, max: null };
    this.initialized = false;
  }

  async loadData() {
    if (this.initialized) {
      return this.salesData;
    }

    const dataPath = path.join(__dirname, '../../data/sales_data.csv');
    
    console.log(`📂 Loading data from: ${dataPath}`);
    
    // Check if file exists
    if (!fs.existsSync(dataPath)) {
      console.error('❌ CSV file not found at:', dataPath);
      console.log('📊 Generating sample data instead...');
      this.initializeSampleData();
      this.initialized = true;
      return this.salesData;
    }

    return new Promise((resolve, reject) => {
      const results = [];
      
      fs.createReadStream(dataPath)
        .pipe(csv())
        .on('data', (data) => {
          try {
            const sale = new Sales(data);
            results.push(sale);
            this.updateFilterOptions(sale);
            
            // Update age range
            if (sale.customer.age) {
              this.ageRange.min = Math.min(this.ageRange.min, sale.customer.age);
              this.ageRange.max = Math.max(this.ageRange.max, sale.customer.age);
            }
            
            // Update date range
            if (sale.operational.date) {
              const saleDate = new Date(sale.operational.date);
              if (!this.dateRange.min || saleDate < this.dateRange.min) {
                this.dateRange.min = saleDate;
              }
              if (!this.dateRange.max || saleDate > this.dateRange.max) {
                this.dateRange.max = saleDate;
              }
            }
          } catch (error) {
            console.error('Error parsing row:', error);
          }
        })
        .on('end', () => {
          this.salesData = results;
          this.initialized = true;
          console.log(`✅ Loaded ${results.length} sales records from CSV`);
          console.log(`📊 Age range: ${this.ageRange.min} - ${this.ageRange.max}`);
          console.log(`📅 Date range: ${this.dateRange.min ? this.dateRange.min.toISOString().split('T')[0] : 'N/A'} - ${this.dateRange.max ? this.dateRange.max.toISOString().split('T')[0] : 'N/A'}`);
          resolve(results);
        })
        .on('error', (error) => {
          console.error('❌ Error loading CSV:', error);
          console.log('📊 Generating sample data instead...');
          this.initializeSampleData();
          this.initialized = true;
          resolve(this.salesData);
        });
    });
  }

  updateFilterOptions(sale) {
    if (sale.customer.region) this.filters.regions.add(sale.customer.region);
    if (sale.customer.gender) this.filters.genders.add(sale.customer.gender);
    if (sale.product.category) this.filters.categories.add(sale.product.category);
    if (sale.operational.paymentMethod) this.filters.paymentMethods.add(sale.operational.paymentMethod);
    if (sale.operational.orderStatus) this.filters.orderStatuses.add(sale.operational.orderStatus);
    
    // Handle tags (comma-separated)
    if (sale.product.tags) {
      sale.product.tags.split(',').forEach(tag => {
        const trimmedTag = tag.trim();
        if (trimmedTag) {
          this.filters.tags.add(trimmedTag);
        }
      });
    }
  }

  initializeSampleData() {
    console.log('📊 Generating sample sales data...');
    
    const regions = ['North', 'South', 'East', 'West'];
    const genders = ['Male', 'Female'];
    const categories = ['Electronics', 'Clothing', 'Home & Kitchen', 'Sports', 'Books', 'Beauty'];
    const paymentMethods = ['Credit Card', 'Debit Card', 'Cash', 'UPI', 'Net Banking'];
    const statuses = ['Delivered', 'Pending', 'Cancelled', 'Shipped'];
    
    // Generate 100 sample records
    for (let i = 1; i <= 100; i++) {
      const sale = new Sales({
        'Customer ID': `CUST${i.toString().padStart(3, '0')}`,
        'Customer Name': `Customer ${i}`,
        'Phone Number': `+91${8000000000 + i}`,
        'Gender': genders[i % genders.length],
        'Age': 20 + (i % 40),
        'Customer Region': regions[i % regions.length],
        'Customer Type': i % 4 === 0 ? 'Premium' : 'Regular',
        'Product ID': `PROD${i.toString().padStart(3, '0')}`,
        'Product Name': `Product ${i}`,
        'Brand': `Brand ${i % 5}`,
        'Product Category': categories[i % categories.length],
        'Tags': i % 3 === 0 ? 'Premium,Sale' : i % 3 === 1 ? 'New,Popular' : 'Featured',
        'Quantity': (i % 10) + 1,
        'Price per Unit': 50 + (i * 5),
        'Discount Percentage': i % 5 === 0 ? 15 : 0,
        'Total Amount': ((i % 10) + 1) * (50 + (i * 5)),
        'Final Amount': ((i % 10) + 1) * (50 + (i * 5)) * (i % 5 === 0 ? 0.85 : 1),
        'Date': `2024-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
        'Payment Method': paymentMethods[i % paymentMethods.length],
        'Order Status': statuses[i % statuses.length],
        'Delivery Type': i % 2 === 0 ? 'Standard' : 'Express',
        'Store ID': `STORE${(i % 10) + 1}`,
        'Store Location': `Location ${(i % 5) + 1}`,
        'Salesperson ID': `EMP${i.toString().padStart(3, '0')}`,
        'Employee Name': `Employee ${i}`
      });
      
      this.salesData.push(sale);
      this.updateFilterOptions(sale);
      
      // Update ranges
      this.ageRange.min = Math.min(this.ageRange.min, sale.customer.age);
      this.ageRange.max = Math.max(this.ageRange.max, sale.customer.age);
      
      const saleDate = new Date(sale.operational.date);
      if (!this.dateRange.min || saleDate < this.dateRange.min) {
        this.dateRange.min = saleDate;
      }
      if (!this.dateRange.max || saleDate > this.dateRange.max) {
        this.dateRange.max = saleDate;
      }
    }
    
    console.log(`✅ Generated ${this.salesData.length} sample records`);
  }

  async getFilterOptions() {
    if (!this.initialized) {
      await this.loadData();
    }
    
    return {
      regions: Array.from(this.filters.regions).sort(),
      genders: Array.from(this.filters.genders).sort(),
      categories: Array.from(this.filters.categories).sort(),
      tags: Array.from(this.filters.tags).sort(),
      paymentMethods: Array.from(this.filters.paymentMethods).sort(),
      orderStatuses: Array.from(this.filters.orderStatuses).sort(),
      ageRange: this.ageRange,
      dateRange: {
        min: this.dateRange.min ? this.dateRange.min.toISOString().split('T')[0] : null,
        max: this.dateRange.max ? this.dateRange.max.toISOString().split('T')[0] : null
      }
    };
  }

  async getSalesData() {
    if (!this.initialized) {
      await this.loadData();
    }
    return this.salesData;
  }
}

module.exports = new DataLoader();
