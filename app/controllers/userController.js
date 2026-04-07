const User = require('../models/User');
const Order = require('../models/Order');

class UserController {
  async getUsers(req, res) {
    try {
      const data = await User.find();
      return res.status(200).json({ success: true, message: 'users fetched', data });
    } catch (err) {
      console.error('err get users:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async getAggregation(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "orders",
            localField: "_id",
            foreignField: "userId",
            as: "userOrders"
          }
        }
      ]);
      return res.status(200).json({ success: true, message: 'aggregation done', data });
    } catch (err) {
      console.error('err aggregate:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async getFlattenData(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "orders",
            localField: "_id",
            foreignField: "userId",
            as: "details"
          }
        },
        { $unwind: "$details" }
      ]);
      return res.status(200).json({ success: true, message: 'flatten done', data });
    } catch (err) {
      console.error('err flatten:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

  async addUser(req, res) {
    try {
      const user = await User.create(req.body);
      return res.status(201).json({ success: true, message: 'user created', data: user });
    } catch (err) {
      console.error('err user:', err);
      return res.status(500).json({ success: false, message: err.message });
    }
  }

}

module.exports = new UserController();
