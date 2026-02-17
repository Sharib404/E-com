const Order = require("../models/Order");


// ✅ GET MY ASSIGNED ORDERS
exports.getMyOrders = async (req, res) => {
  try {
    const deliveryBoyId = req.user.uid;

    const orders = await Order.find({ deliveryBoyId }).sort("-createdAt");

    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// ✅ UPDATE DELIVERY STATUS
exports.updateStatus = async (req, res) => {
  try {
    const deliveryBoyId = req.user.uid;
    const { status } = req.body; // Shipped / Delivered

    const order = await Order.findOne({ _id: req.params.id, deliveryBoyId });

    if (!order) return res.status(404).json({ msg: "Order not found or not assigned to you" });

    if (!["Shipped", "Delivered"].includes(status))
      return res.status(400).json({ msg: "Invalid status" });

    order.status = status;

    if (status === "Delivered") {
      order.paymentStatus = order.paymentMethod === "COD" ? "Pending" : "Paid";
    }

    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
