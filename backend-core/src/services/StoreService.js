class StoreService {
  constructor({ productRepository, orderRepository, shippingService }) {
    this.productRepository = productRepository;
    this.orderRepository = orderRepository;
    this.shippingService = shippingService;
  }

  listProducts() { return this.productRepository.findAll(); }

  async quoteShipping({ postalCode, items }) {
    const normalizedPostalCode = this.validatePostalCode(postalCode);
    const normalizedItems = this.normalizeItems(items);
    const { subtotal, weightKg } = this.calculateItems(normalizedItems);
    const shipping = await this.shippingService.quote({ postalCode: normalizedPostalCode, weightKg });
    return { ...shipping, subtotal: this.money(subtotal), total: this.money(subtotal + Number(shipping.price)) };
  }

  async createOrder({ customerName, postalCode, items }) {
    const name = typeof customerName === 'string' ? customerName.trim() : '';
    if (name.length < 2 || name.length > 100) {
      const error = new Error('Informe o nome do cliente (entre 2 e 100 caracteres).'); error.status = 400; throw error;
    }
    const normalizedPostalCode = this.validatePostalCode(postalCode);
    const normalizedItems = this.normalizeItems(items);
    const { subtotal, weightKg, detailedItems } = this.calculateItems(normalizedItems);
    const shipping = await this.shippingService.quote({ postalCode: normalizedPostalCode, weightKg });

    // Só debita o estoque depois de validar todos os produtos e calcular o frete.
    for (const item of detailedItems) {
      if (!this.productRepository.decreaseStock(item.productId, item.quantity)) {
        const error = new Error(`Estoque insuficiente para ${item.name}. Atualize a página e tente novamente.`); error.status = 409; throw error;
      }
    }
    return this.orderRepository.create({
      customerName: name,
      postalCode: normalizedPostalCode,
      items: detailedItems,
      subtotal: this.money(subtotal),
      shipping: Number(shipping.price),
      total: this.money(subtotal + Number(shipping.price)),
      status: 'recebido'
    });
  }

  validatePostalCode(value) {
    const postalCode = String(value || '').replace(/\D/g, '');
    if (!/^\d{8}$/.test(postalCode)) {
      const error = new Error('Informe um CEP válido com 8 dígitos.'); error.status = 400; throw error;
    }
    return postalCode;
  }

  normalizeItems(items) {
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      const error = new Error('Adicione ao menos um produto ao pedido (limite de 50 itens diferentes).'); error.status = 400; throw error;
    }
    const quantities = new Map();
    for (const entry of items) {
      const productId = String(entry?.productId || '');
      const quantity = Number(entry?.quantity);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        const error = new Error('Cada quantidade deve ser um número inteiro entre 1 e 99.'); error.status = 400; throw error;
      }
      quantities.set(productId, (quantities.get(productId) || 0) + quantity);
    }
    return [...quantities].map(([productId, quantity]) => ({ productId, quantity }));
  }

  calculateItems(items) {
    let subtotal = 0;
    let weightKg = 0;
    const detailedItems = items.map(({ productId, quantity }) => {
      const product = this.productRepository.findById(productId);
      if (!product) { const error = new Error(`Produto não encontrado: ${productId}`); error.status = 404; throw error; }
      if (product.stock < quantity) { const error = new Error(`Estoque insuficiente para ${product.name}. Disponível: ${product.stock}.`); error.status = 409; throw error; }
      subtotal += product.price * quantity;
      weightKg += 0.5 * quantity;
      return { productId, name: product.name, unitPrice: product.price, quantity, lineTotal: this.money(product.price * quantity) };
    });
    return { subtotal: this.money(subtotal), weightKg, detailedItems };
  }

  money(value) { return Math.round((value + Number.EPSILON) * 100) / 100; }
}

module.exports = StoreService;
