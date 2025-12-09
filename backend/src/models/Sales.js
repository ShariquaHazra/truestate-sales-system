class Sales {
  constructor(data) {
    this.customer = {
      id: data['Customer ID'],
      name: data['Customer Name'],
      phone: data['Phone Number'],
      gender: data['Gender'],
      age: data['Age'],
      region: data['Customer Region'],
      type: data['Customer Type']
    };
    
    this.product = {
      id: data['Product ID'],
      name: data['Product Name'],
      brand: data['Brand'],
      category: data['Product Category'],
      tags: data['Tags']
    };
    
    this.sales = {
      quantity: data['Quantity'],
      pricePerUnit: data['Price per Unit'],
      discountPercentage: data['Discount Percentage'],
      totalAmount: data['Total Amount'],
      finalAmount: data['Final Amount']
    };
    
    this.operational = {
      date: data['Date'],
      paymentMethod: data['Payment Method'],
      orderStatus: data['Order Status'],
      deliveryType: data['Delivery Type'],
      storeId: data['Store ID'],
      storeLocation: data['Store Location'],
      salespersonId: data['Salesperson ID'],
      employeeName: data['Employee Name']
    };
  }
}

module.exports = Sales;