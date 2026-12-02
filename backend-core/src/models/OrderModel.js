class OrderModel {
  constructor({ id, customerName, postalCode, items, subtotal, shipping, total, status, createdAt }) {
    this.id = id;
    this.customerName = customerName;
    this.postalCode = postalCode;
    this.items = items;
    this.subtotal = Number(subtotal);
    this.shipping = Number(shipping);
    this.total = Number(total);
    this.status = status || 'recebido';
    this.createdAt = createdAt || new Date().toISOString();
  }
}

module.exports = OrderModel;
