const { randomUUID } = require('node:crypto');
const OrderModel = require('../models/OrderModel');

class OrderRepository {
  constructor() { this.orders = new Map(); }
  create(orderData) {
    const order = new OrderModel({ ...orderData, id: randomUUID() });
    this.orders.set(order.id, order);
    return order;
  }
  findById(id) { return this.orders.get(id) || null; }
}

module.exports = OrderRepository;
