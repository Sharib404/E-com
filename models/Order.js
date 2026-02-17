const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },

    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        title: String,
        price: Number,
        qty: Number,
        image: String,
      },
    ],

    total: { type: Number, required: true },

    address: {
      fullName: String,
      mobile: String,
      line1: String,
      line2: String,
      city: String,
      state: String,
      pincode: String,
      country: String,
    },

    paymentMethod: {
      type: String,
      enum: ["COD", "QR"],
      default: "COD",
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Pending",
    },

    paymentProof: String, // screenshot if QR

    status: {
      type: String,
      enum: ["Placed", "Confirmed", "Assigned", "Shipped", "Delivered", "Cancelled"],
      default: "Placed",
    },

    deliveryBoyId: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
