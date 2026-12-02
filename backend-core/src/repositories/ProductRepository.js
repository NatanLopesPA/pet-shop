const ProductModel = require('../models/ProductModel');

// Repositório em memória para fins didáticos. Os dados voltam ao estado inicial ao reiniciar a API.
class ProductRepository {
  constructor() {
    this.products = [
      new ProductModel({ id: 'racao-premium', name: 'Ração Premium', category: 'Alimentação', description: 'Nutrição completa para cães adultos, pacote de 3 kg.', price: 89.9, stock: 18, emoji: '🥣' }),
      new ProductModel({ id: 'brinquedo-corda', name: 'Corda Divertida', category: 'Brinquedos', description: 'Corda resistente para brincadeiras e enriquecimento.', price: 24.5, stock: 25, emoji: '🪢' }),
      new ProductModel({ id: 'cama-nuvem', name: 'Cama Nuvem', category: 'Conforto', description: 'Caminha macia e lavável para o descanso do seu pet.', price: 139.9, stock: 9, emoji: '🛏️' }),
      new ProductModel({ id: 'shampoo-suave', name: 'Shampoo Suave', category: 'Higiene', description: 'Limpeza delicada para cães e gatos, frasco de 500 ml.', price: 32, stock: 14, emoji: '🧴' }),
      new ProductModel({ id: 'petisco-natural', name: 'Petisco Natural', category: 'Alimentação', description: 'Petiscos assados com ingredientes selecionados.', price: 18.75, stock: 30, emoji: '🦴' }),
      new ProductModel({ id: 'areia-gatos', name: 'Areia Higiênica', category: 'Higiene', description: 'Areia para gatos com controle de odores, pacote de 4 kg.', price: 42.9, stock: 12, emoji: '🐈' })
    ];
  }

  findAll() { return this.products.map((product) => ({ ...product })); }
  findById(id) { return this.products.find((product) => product.id === id) || null; }
  decreaseStock(id, quantity) {
    const product = this.findById(id);
    if (!product || product.stock < quantity) return false;
    product.stock -= quantity;
    return true;
  }
}

module.exports = ProductRepository;
