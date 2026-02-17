const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

const role = require("../middleware/roleMiddleware");
const ctrl = require("../controllers/adminController");

// All routes require admin
router.use(auth, role(["admin"]));

// Orders
router.get("/orders", ctrl.getAllOrders);
router.put("/orders/:id", ctrl.updateOrderStatus);
router.put("/assign/:id", ctrl.assignDelivery);

// Users
router.get("/users", ctrl.getUsers);
router.put("/users/:id/role", ctrl.changeRole);

// Stats (optional)
router.get("/stats", ctrl.getStats);

module.exports = router;
