const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const ctrl = require("../controllers/orderController");

const upload = require("../utils/multer");

// Upload payment proof for QR
router.put(
  "/payment-proof/:id",
  auth,
  upload.single("proof"), // single image file
  async (req, res) => {
    try {
      const order = await Order.findById(req.params.id);
      if (!order) return res.status(404).json({ msg: "Order not found" });

      order.paymentProof = req.file.path;
      order.paymentStatus = "Paid";
      await order.save();

      res.json(order);
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  }
);


router.use(auth);

router.post("/", ctrl.placeOrder);           // Place order
router.get("/my", ctrl.myOrders);           // My orders
router.put("/cancel/:id", ctrl.cancelOrder); // Cancel order

module.exports = router;
