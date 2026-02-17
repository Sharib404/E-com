const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const ctrl = require("../controllers/deliveryController");

// All routes require delivery role
router.use(auth, role(["delivery"]));

// Get assigned orders
router.get("/orders", ctrl.getMyOrders);

// Update order status
router.put("/orders/:id", ctrl.updateStatus);

module.exports = router;
