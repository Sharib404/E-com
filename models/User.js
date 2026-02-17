const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firebaseUID: {
    type: String,
    required: true,
    unique: true,
  },

  name: {
    type: String,
    default: "",
  },

  email: {
    type: String,
    default: "",
  },

  phone: {
    type: String,
    default: "",
  },

  role: {
    type: String,
    enum: ["user", "admin", "delivery"],
    default: "user",
  },

  address: {
    fullName: String,
    mobile: String,
    pincode: String,
    city: String,
    state: String,
    country: String,
    line1: String,
    line2: String,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", userSchema);
