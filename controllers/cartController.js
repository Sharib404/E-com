const Cart = require("../models/Cart");
const Product = require("../models/Product");


// ✅ GET USER CART
exports.getCart = async (req, res) => {
  try {
    const userId = req.user.uid;

    let cart = await Cart.findOne({ userId }).populate("items.product");

    if (!cart) cart = await Cart.create({ userId, items: [] });

    res.json(cart);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ✅ ADD TO CART
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { productId, qty } = req.body;

    const product = await Product.findById(productId);

    if (!product || product.stock < qty)
      return res.status(400).json({ msg: "Out of stock" });

    let cart = await Cart.findOne({ userId });

    if (!cart) cart = await Cart.create({ userId, items: [] });

    const existingItem = cart.items.find(
      i => i.product.toString() === productId
    );

    if (existingItem) {
      existingItem.qty += qty;
    } else {
      cart.items.push({ product: productId, qty });
    }

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ✅ UPDATE QUANTITY
exports.updateQty = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { productId, qty } = req.body;

    const cart = await Cart.findOne({ userId });

    const item = cart.items.find(
      i => i.product.toString() === productId
    );

    if (!item) return res.status(404).json({ msg: "Item not found" });

    item.qty = qty;

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ✅ REMOVE ITEM
exports.removeItem = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { productId } = req.body;

    const cart = await Cart.findOne({ userId });

    cart.items = cart.items.filter(
      i => i.product.toString() !== productId
    );

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



// ✅ CLEAR CART
exports.clearCart = async (req, res) => {
  try {
    const userId = req.user.uid;

    await Cart.findOneAndUpdate(
      { userId },
      { items: [] }
    );

    res.json({ msg: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
