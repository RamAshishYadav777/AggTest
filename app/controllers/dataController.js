const Product = require('../models/Product');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Payment = require('../models/Payment');

class DataController {
  async getOrderItems(req, res) {
    try {
      const data = await OrderItem.find();
      return res.status(200).json({ success: true, message: 'order items fetched', data });
    } catch (err) {
      console.error('err get order items:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async getPayments(req, res) {
    try {
      const data = await Payment.find();
      return res.status(200).json({ success: true, message: 'payments fetched', data });
    } catch (err) {
      console.error('err get payments:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async getProducts(req, res) {

    try {
      const data = await Product.find();
      return res.status(200).json({ success: true, message: 'products fetched', data });
    } catch (err) {
      console.error('err get products:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async getOrders(req, res) {
    try {
      const data = await Order.find();
      return res.status(200).json({ success: true, message: 'orders fetched', data });
    } catch (err) {
      console.error('err get orders:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async addOrder(req, res) {
    try {
      const data = await Order.create(req.body);
      return res.status(201).json({ success: true, message: 'order created', data });
    } catch (err) {
      console.error('err add order:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async addProduct(req, res) {
    try {
      const data = await Product.create(req.body);
      return res.status(201).json({ success: true, message: 'product added', data });
    } catch (err) {
      console.error('err add product:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async addOrderItem(req, res) {
    try {
      const data = await OrderItem.create(req.body);
      return res.status(201).json({ success: true, message: 'order item added', data });
    } catch (err) {
      console.error('err add item:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async addPayment(req, res) {
    try {
      const data = await Payment.create(req.body);
      return res.status(201).json({ success: true, message: 'payment added', data });
    } catch (err) {
      console.error('err add payment:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}

module.exports = new DataController();
