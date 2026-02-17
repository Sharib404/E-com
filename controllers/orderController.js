const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");


// ✅ PLACE ORDER
exports.placeOrder = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { address, paymentMethod } = req.body;

    const cart = await Cart.findOne({ userId }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ msg: "Cart is empty" });
    }

    // Stock check
    for (let i of cart.items) {
      if (i.product.stock < i.qty)
        return res.status(400).json({ msg: `${i.product.title} out of stock` });
    }

    // Calculate total
    const total = cart.items.reduce(
      (sum, i) => sum + i.product.price * i.qty,
      0
    );

    // Prepare order items snapshot
    const orderItems = cart.items.map(i => ({
      productId: i.product._id,
      title: i.product.title,
      price: i.product.price,
      qty: i.qty,
      image: i.product.images[0] || "",
    }));

    const order = await Order.create({
      userId,
      items: orderItems,
      total,
      address,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "Pending" : "Pending",
    });

    // Reduce stock
    for (let i of cart.items) {
      i.product.stock -= i.qty;
      await i.product.save();
    }

    // Clear cart
    cart.items = [];
    await cart.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ✅ GET USER ORDERS
exports.myOrders = async (req, res) => {
  try {
    const userId = req.user.uid;
    const orders = await Order.find({ userId }).sort("-createdAt");

    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ✅ CANCEL ORDER
exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ msg: "Order not found" });

    if (order.status !== "Placed")
      return res.status(400).json({ msg: "Cannot cancel this order" });

    order.status = "Cancelled";

    // Return stock
    for (let i of order.items) {
      const product = await Product.findById(i.productId);
      if (product) {
        product.stock += i.qty;
        await product.save();
      }
    }

    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
