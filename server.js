const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

//////////////////////
// MIDDLEWARE
//////////////////////

app.use(cors());
app.use(express.json());

// serve uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//////////////////////
// DB CONNECT
//////////////////////

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

//////////////////////
// ROUTES
//////////////////////

app.use("/uploads", express.static("uploads"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/delivery", require("./routes/deliveryRoutes"));

//////////////////////
// HEALTH CHECK
//////////////////////

app.get("/", (req, res) => {
  res.send("API Running...");
});

//////////////////////
// ERROR HANDLER
//////////////////////

app.use(require("./middleware/errorMiddleware"));

//////////////////////
// SERVER START
//////////////////////

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
