class StoreController {
  constructor(storeService, orderRepository) {
    this.storeService = storeService;
    this.orderRepository = orderRepository;
  }
  listProducts = (_req, res) => res.json(this.storeService.listProducts());
  quoteShipping = async (req, res, next) => {
    try { res.json(await this.storeService.quoteShipping(req.body)); } catch (error) { next(error); }
  };
  createOrder = async (req, res, next) => {
    try { res.status(201).json(this.publicOrder(await this.storeService.createOrder(req.body))); } catch (error) { next(error); }
  };
  getOrder = (req, res) => {
    const order = this.orderRepository.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Pedido não encontrado. Os pedidos são mantidos em memória enquanto a API estiver ligada.' });
    return res.json(this.publicOrder(order));
  };
  publicOrder(order) {
    return { id: order.id, customerName: order.customerName, postalCode: order.postalCode, items: order.items, subtotal: order.subtotal, shipping: order.shipping, total: order.total, status: order.status, createdAt: order.createdAt };
  }
}

module.exports = StoreController;
