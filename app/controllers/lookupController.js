const User = require('../models/User');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');

class LookupController {
  // q1
  async q1(req, res) {
    try {
      const data = await User.aggregate([{ $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "orders" } }]);
      return res.status(200).json({ success: true, message: 'users with orders', data });
    } catch (err) {
      console.error('err q1:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q2
  async q2(req, res) {
    try {
      const data = await Order.aggregate([
        { $lookup: { from: "users", localField: "userId", foreignField: "_id", as: "user" } },
        { $unwind: "$user" }
      ]);
      return res.status(200).json({ success: true, message: 'orders with user details', data });
    } catch (err) {
      console.error('err q2:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q3
  async q3(req, res) {
    try {
      const data = await User.aggregate([
        { $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "orders" } },
        { $match: { "orders.0": { $exists: true } } }
      ]);
      return res.status(200).json({ success: true, message: 'users who placed orders', data });
    } catch (err) {
      console.error('err q3:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q4
  async q4(req, res) {
    try {
      const data = await User.aggregate([
        { $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "orders" } },
        { $match: { orders: { $size: 0 } } }
      ]);
      return res.status(200).json({ success: true, message: 'users with no orders', data });
    } catch (err) {
      console.error('err q4:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q5
  async q5(req, res) {
    try {
      const data = await Order.aggregate([{ $lookup: { from: "orderitems", localField: "_id", foreignField: "orderId", as: "items" } }]);
      return res.status(200).json({ success: true, message: 'orders with items', data });
    } catch (err) {
      console.error('err q5:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q6
  async q6(req, res) {
    try {
      const data = await OrderItem.aggregate([
        { $lookup: { from: "products", localField: "productId", foreignField: "_id", as: "product" } },
        { $unwind: "$product" }
      ]);
      return res.status(200).json({ success: true, message: 'order items with product info', data });
    } catch (err) {
      console.error('err q6:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q7
  async q7(req, res) {
    try {
      const data = await Order.aggregate([
        { $lookup: { from: "users", localField: "userId", foreignField: "_id", as: "user" } },
        { $unwind: "$user" },
        { $lookup: { from: "orderitems", localField: "_id", foreignField: "orderId", as: "items" } },
        { $lookup: { from: "products", localField: "items.productId", foreignField: "_id", as: "products" } }
      ]);
      return res.status(200).json({ success: true, message: 'full order summary', data });
    } catch (err) {
      console.error('err q7:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q8
  async q8(req, res) {
    try {
      const data = await Order.aggregate([{ $lookup: { from: "payments", localField: "_id", foreignField: "orderId", as: "payment" } }]);
      return res.status(200).json({ success: true, message: 'orders with payment status', data });
    } catch (err) {
      console.error('err q8:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q9
  async q9(req, res) {
    try {
      const data = await Order.aggregate([
        { $lookup: { from: "payments", localField: "_id", foreignField: "orderId", as: "payment" } },
        { $match: { "payment.status": { $ne: "paid" } } }
      ]);
      return res.status(200).json({ success: true, message: 'unpaid orders', data });
    } catch (err) {
      console.error('err q9:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q10
  async q10(req, res) {
    try {
      const data = await User.aggregate([
        { $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "orders" } },
        { $project: { name: 1, latest: { $last: "$orders" } } }
      ]);
      return res.status(200).json({ success: true, message: 'users with latest order', data });
    } catch (err) {
      console.error('err q10:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}

module.exports = new LookupController();
