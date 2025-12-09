const dataLoader = require('../utils/dataLoader');
const { getPagination } = require('../utils/pagination');

class SalesService {
  constructor() {
    this.salesData = [];
    this.filterOptions = {};
    this.initialized = false;
  }

  async init() {
    if (this.initialized) return;
    
    this.salesData = await dataLoader.getSalesData();
    this.filterOptions = await dataLoader.getFilterOptions();
    this.initialized = true;
    
    console.log(`✅ SalesService initialized with ${this.salesData.length} records`);
  }

  async searchSales(filters = {}) {
    if (!this.initialized) {
      await this.init();
    }

    let results = [...this.salesData];

    // Apply search
    if (filters.search && filters.search.trim()) {
      const searchTerm = filters.search.trim().toLowerCase();
      results = results.filter(sale => 
        sale.customer.name.toLowerCase().includes(searchTerm) ||
        sale.customer.phone.includes(searchTerm)
      );
    }

    // Apply filters
    if (filters.regions && filters.regions.length > 0) {
      results = results.filter(sale => 
        filters.regions.includes(sale.customer.region)
      );
    }

    if (filters.genders && filters.genders.length > 0) {
      results = results.filter(sale => 
        filters.genders.includes(sale.customer.gender)
      );
    }

    if (filters.categories && filters.categories.length > 0) {
      results = results.filter(sale => 
        filters.categories.includes(sale.product.category)
      );
    }

    if (filters.tags && filters.tags.length > 0) {
      results = results.filter(sale => {
        if (!sale.product.tags) return false;
        const saleTags = sale.product.tags.split(',').map(tag => tag.trim());
        return filters.tags.some(tag => saleTags.includes(tag));
      });
    }

    if (filters.paymentMethods && filters.paymentMethods.length > 0) {
      results = results.filter(sale => 
        filters.paymentMethods.includes(sale.operational.paymentMethod)
      );
    }

    if (filters.orderStatuses && filters.orderStatuses.length > 0) {
      results = results.filter(sale => 
        filters.orderStatuses.includes(sale.operational.orderStatus)
      );
    }

    if (filters.ageRange && (filters.ageRange.min || filters.ageRange.max)) {
      const min = filters.ageRange.min || 0;
      const max = filters.ageRange.max || 150;
      results = results.filter(sale => 
        sale.customer.age >= min && sale.customer.age <= max
      );
    }

    if (filters.dateRange && (filters.dateRange.start || filters.dateRange.end)) {
      const startDate = filters.dateRange.start ? new Date(filters.dateRange.start) : new Date(0);
      const endDate = filters.dateRange.end ? new Date(filters.dateRange.end) : new Date(8640000000000000);
      
      results = results.filter(sale => {
        const saleDate = new Date(sale.operational.date);
        return saleDate >= startDate && saleDate <= endDate;
      });
    }

    // Apply sorting
    if (filters.sortBy) {
      results.sort((a, b) => {
        switch (filters.sortBy) {
          case 'date':
            return new Date(b.operational.date) - new Date(a.operational.date);
          case 'quantity':
            return b.sales.quantity - a.sales.quantity;
          case 'customerName':
            return a.customer.name.localeCompare(b.customer.name);
          case 'totalAmount':
            return b.sales.totalAmount - a.sales.totalAmount;
          default:
            return 0;
        }
      });
    }

    // Apply pagination
    const page = Math.max(1, parseInt(filters.page) || 1);
    const limit = Math.max(1, parseInt(filters.limit) || 10);
    const { paginatedData, pagination } = getPagination(results, page, limit);

    return {
      data: paginatedData,
      pagination,
      total: results.length,
      filterOptions: this.filterOptions
    };
  }

  async getFilterOptions() {
    if (!this.initialized) {
      await this.init();
    }
    return this.filterOptions;
  }

  async getSalesSummary() {
    if (!this.initialized) {
      await this.init();
    }

    const summary = {
      totalSales: this.salesData.length,
      totalRevenue: this.salesData.reduce((sum, sale) => sum + sale.sales.finalAmount, 0),
      totalQuantity: this.salesData.reduce((sum, sale) => sum + sale.sales.quantity, 0),
      averageOrderValue: 0,
      uniqueCustomers: new Set(this.salesData.map(sale => sale.customer.id)).size,
      uniqueProducts: new Set(this.salesData.map(sale => sale.product.id)).size
    };

    summary.averageOrderValue = summary.totalSales > 0 
      ? summary.totalRevenue / summary.totalSales 
      : 0;

    return summary;
  }
}

module.exports = new SalesService();
