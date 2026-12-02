class ProductModel {
  constructor({ id, name, category, description, price, stock, emoji }) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.description = description;
    this.price = Number(price);
    this.stock = Number(stock);
    this.emoji = emoji || '🐾';
  }
}

module.exports = ProductModel;
