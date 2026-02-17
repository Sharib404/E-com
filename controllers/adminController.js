const Order = require("../models/Order");
const User = require("../models/User");
const Product = require("../models/Product");


// ✅ GET ALL ORDERS
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .sort("-createdAt")
      .populate("items.productId")
      .lean();

    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// ✅ UPDATE ORDER STATUS
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ msg: "Order not found" });

    order.status = status;
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// ✅ ASSIGN DELIVERY BOY
exports.assignDelivery = async (req, res) => {
  try {
    const { deliveryBoyId } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ msg: "Order not found" });

    const deliveryUser = await User.findOne({ firebaseUID: deliveryBoyId, role: "delivery" });

    if (!deliveryUser) return res.status(400).json({ msg: "Invalid delivery boy" });

    order.deliveryBoyId = deliveryBoyId;
    order.status = "Assigned";
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// ✅ GET ALL USERS
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-_id name email phone role createdAt");
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// ✅ CHANGE USER ROLE
exports.changeRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!["user", "admin", "delivery"].includes(role)) {
      return res.status(400).json({ msg: "Invalid role" });
    }

    const user = await User.findOne({ firebaseUID: req.params.id });
    if (!user) return res.status(404).json({ msg: "User not found" });

    user.role = role;
    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// ✅ SIMPLE STATS (Optional)
exports.getStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalRevenueAgg = await Order.aggregate([
      { $match: { paymentStatus: "Paid" } },
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);
    const totalRevenue = totalRevenueAgg[0]?.total || 0;

    res.json({ totalOrders, totalUsers, totalRevenue });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
