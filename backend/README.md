# Retail Sales Management System - Backend

## Overview
Node.js/Express backend API for the Retail Sales Management System. Handles 1,000,000+ sales records with advanced search, filtering, sorting, and pagination capabilities.

## Features
- ✅ RESTful API with proper HTTP methods
- ✅ Advanced search across customer name and phone number
- ✅ Multi-select filtering (region, gender, category, tags, payment method)
- ✅ Range-based filtering (age, date)
- ✅ Sorting by multiple fields
- ✅ Server-side pagination (10 items per page)
- ✅ CSV data processing with 1M+ records
- ✅ Error handling and validation
- ✅ CORS enabled for frontend integration

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Data Processing**: csv-parser
- **CORS Handling**: cors
- **Environment**: dotenv

## API Endpoints

### GET `/api/sales`
Get sales data with filtering, sorting, and pagination.

**Query Parameters:**
- `search` - Search term for customer name/phone
- `regions` - Comma-separated list of regions
- `genders` - Comma-separated list of genders
- `categories` - Comma-separated list of product categories
- `tags` - Comma-separated list of tags
- `paymentMethods` - Comma-separated list of payment methods
- `ageMin` / `ageMax` - Age range filter
- `dateStart` / `dateEnd` - Date range filter
- `sortBy` - Sorting field (date, quantity, customerName, finalAmount)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

### GET `/api/sales/filters`
Get available filter options for all categories.

### GET `/api/sales/summary`
Get sales summary statistics (total sales, revenue, average order value, etc.).

### GET `/health`
Health check endpoint.

## Data Structure
The system processes CSV data with the following fields:
- **Customer**: ID, Name, Phone, Gender, Age, Region, Type
- **Product**: ID, Name, Brand, Category, Tags
- **Sales**: Quantity, Price per Unit, Discount, Total Amount, Final Amount
- **Operational**: Date, Payment Method, Order Status, Delivery Type, Store Info, Employee Info

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
# Clone repository (if applicable)
# cd backend

# Install dependencies
npm install

# Place your sales_data.csv file in the data/ directory
# Download from: https://drive.google.com/file/d/1tzbyuxBmrBwMSXbL22r33FUMtO0V_lxb/view

# Start the server
npm start
