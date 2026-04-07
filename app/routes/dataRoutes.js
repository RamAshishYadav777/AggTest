const express = require('express');
const router = express.Router();
const data = require('../controllers/dataController');

// fetch
router.get('/products', data.getProducts);
router.get('/orders', data.getOrders);
router.get('/orderitems', data.getOrderItems);
router.get('/payments', data.getPayments);

// create
router.post('/order', data.addOrder);
router.post('/product', data.addProduct);
router.post('/orderitem', data.addOrderItem);
router.post('/payment', data.addPayment);

module.exports = router;
