const { Router } = require('express');
const ProductRepository = require('../repositories/ProductRepository');
const OrderRepository = require('../repositories/OrderRepository');
const ShippingIntegrationService = require('../services/ShippingIntegrationService');
const StoreService = require('../services/StoreService');
const StoreController = require('../controllers/StoreController');

const productRepository = new ProductRepository();
const orderRepository = new OrderRepository();
const storeService = new StoreService({ productRepository, orderRepository, shippingService: new ShippingIntegrationService() });
const controller = new StoreController(storeService, orderRepository);
const router = Router();

router.get('/products', controller.listProducts);
router.post('/shipping/quote', controller.quoteShipping);
router.post('/orders', controller.createOrder);
router.get('/orders/:id', controller.getOrder);

module.exports = router;
