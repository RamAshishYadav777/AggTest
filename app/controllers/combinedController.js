const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');
const OrderItem = require('../models/OrderItem');
const Payment = require('../models/Payment');

class CombinedController {
  // q21
  async q21(req, res) {
    try {
      const data = await User.aggregate([
        { $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "o" } },
        { $unwind: { path: "$o", preserveNullAndEmptyArrays: true } },
        { $group: { _id: "$_id", name: { $first: "$name" }, total: { $sum: "$o.totalAmount" } } }
      ]);
      return res.status(200).json({ success: true, message: 'total spending per user', data });
    } catch (err) {
      console.error('err q21:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q22
  async q22(req, res) {
    try {
      const data = await Order.aggregate([
        { $group: { _id: "$userId", spent: { $sum: "$totalAmount" } } },
        { $match: { spent: { $gt: 50000 } } }
      ]);
      return res.status(200).json({ success: true, message: 'users who spent over 50k', data });
    } catch (err) {
      console.error('err q22:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q23
  async q23(req, res) {
    try {
      const data = await OrderItem.aggregate([
        { $group: { _id: "$productId", count: { $sum: "$quantity" } } },
        { $sort: { count: -1 } },
        { $lookup: { from: "products", localField: "_id", foreignField: "_id", as: "p" } }
      ]);
      return res.status(200).json({ success: true, message: 'top selling products', data });
    } catch (err) {
      console.error('err q23:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q24
  async q24(req, res) {
    try {
      const data = await OrderItem.aggregate([
        { $lookup: { from: "products", localField: "productId", foreignField: "_id", as: "p" } },
        { $unwind: "$p" },
        { $group: { _id: "$p.category", avgAmt: { $avg: "$price" } } }
      ]);
      return res.status(200).json({ success: true, message: 'avg order value per category', data });
    } catch (err) {
      console.error('err q24:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q25
  async q25(req, res) {
    try {
      const data = await User.aggregate([
        { $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "orders" } },
        { $project: { name: 1, email: 1, total: { $sum: "$orders.totalAmount" } } }
      ]);
      return res.status(200).json({ success: true, message: 'revenue per user with details', data });
    } catch (err) {
      console.error('err q25:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q26
  async q26(req, res) {
    try {
      const data = await Order.aggregate([
        { $group: { _id: "$userId", cnt: { $sum: 1 } } },
        { $match: { cnt: { $gt: 3 } } }
      ]);
      return res.status(200).json({ success: true, message: 'users with 4+ orders', data });
    } catch (err) {
      console.error('err q26:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q27
  async q27(req, res) {
    try {
      const data = await Order.aggregate([{ $group: { _id: { mon: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } } }, total: { $sum: "$totalAmount" } } }]);
      return res.status(200).json({ success: true, message: 'daily revenue report', data });
    } catch (err) {
      console.error('err q27:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q28
  async q28(req, res) {
    try {
      const data = await Payment.aggregate([{ $match: { status: "paid" } }, { $group: { _id: null, sum: { $sum: "$amount" } } }]);
      return res.status(200).json({ success: true, message: 'total paid amount', data });
    } catch (err) {
      console.error('err q28:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q29
  async q29(req, res) {
    try {
      const data = await Product.aggregate([
        { $lookup: { from: "orderitems", localField: "_id", foreignField: "productId", as: "o" } },
        { $match: { o: { $size: 0 } } }
      ]);
      return res.status(200).json({ success: true, message: 'products never ordered', data });
    } catch (err) {
      console.error('err q29:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  // q30
  async q30(req, res) {
    try {
      const data = await User.aggregate([{
        $facet: {
          users: [{ $count: "count" }],
          orders: [{ $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "o" } }, { $unwind: "$o" }, { $count: "count" }],
          revenue: [{ $lookup: { from: "orders", localField: "_id", foreignField: "userId", as: "o" } }, { $unwind: "$o" }, { $group: { _id: null, total: { $sum: "$o.totalAmount" } } }]
        }
      }]);
      return res.status(200).json({ success: true, message: 'admin dashboard data', data });
    } catch (err) {
      console.error('err q30:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }
}

module.exports = new CombinedController();
