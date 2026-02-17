const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  getCart,
  addToCart,
  updateQty,
  removeItem,
} = require("../controllers/cartController");

router.use(auth);

router.get("/", getCart);
router.post("/add", addToCart);
router.put("/update", updateQty);
router.delete("/remove/:productId", removeItem);

module.exports = router;
