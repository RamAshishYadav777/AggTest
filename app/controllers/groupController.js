const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');
const OrderItem = require('../models/OrderItem');

class GroupController {
  // q11
  async q11(req, res) {
    try {
      const data = await Order.aggregate([{ $group: { _id: null, total: { $sum: "$totalAmount" } } }]);
      return res.status(200).json({ success: true, message: 'total revenue', data });
    } catch (err) {
      console.error('err q11:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q12
  async q12(req, res) {
    try {
      const data = await Order.aggregate([{ $group: { _id: "$userId", count: { $sum: 1 } } }]);
      return res.status(200).json({ success: true, message: 'order count per user', data });
    } catch (err) {
      console.error('err q12:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q13
  async q13(req, res) {
    try {
      const data = await Order.aggregate([{ $group: { _id: "$userId", avg: { $avg: "$totalAmount" } } }]);
      return res.status(200).json({ success: true, message: 'avg order value per user', data });
    } catch (err) {
      console.error('err q13:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q14
  async q14(req, res) {
    try {
      const data = await Order.aggregate([{ $group: { _id: null, maxPrice: { $max: "$totalAmount" } } }]);
      return res.status(200).json({ success: true, message: 'max order amount', data });
    } catch (err) {
      console.error('err q14:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q15
  async q15(req, res) {
    try {
      const data = await Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
      return res.status(200).json({ success: true, message: 'orders by status', data });
    } catch (err) {
      console.error('err q15:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q16
  async q16(req, res) {
    try {
      const data = await Order.aggregate([{ $group: { _id: { mon: { $month: "$createdAt" } }, rev: { $sum: "$totalAmount" } } }]);
      return res.status(200).json({ success: true, message: 'monthly revenue', data });
    } catch (err) {
      console.error('err q16:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q17
  async q17(req, res) {
    try {
      const data = await Order.aggregate([
        { $group: { _id: "$userId", spent: { $sum: "$totalAmount" } } },
        { $sort: { spent: -1 } },
        { $limit: 5 }
      ]);
      return res.status(200).json({ success: true, message: 'top 5 spenders', data });
    } catch (err) {
      console.error('err q17:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q18
  async q18(req, res) {
    try {
      const data = await Product.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]);
      return res.status(200).json({ success: true, message: 'products per category', data });
    } catch (err) {
      console.error('err q18:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q19
  async q19(req, res) {
    try {
      const data = await User.aggregate([
        { $group: { _id: "$email", count: { $sum: 1 } } },
        { $match: { count: { $gt: 1 } } }
      ]);
      return res.status(200).json({ success: true, message: 'duplicate emails found', data });
    } catch (err) {
      console.error('err q19:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q20
  async q20(req, res) {
    try {
      const data = await OrderItem.aggregate([{ $group: { _id: "$productId", total: { $sum: "$quantity" } } }]);
      return res.status(200).json({ success: true, message: 'total qty sold per product', data });
    } catch (err) {
      console.error('err q20:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}

module.exports = new GroupController();
