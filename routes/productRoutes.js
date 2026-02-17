const router = require("express").Router();
const ctrl = require("../controllers/productController");

const upload = require("../utils/multer");

// Upload multiple images
router.post(
  "/",
  upload.array("images", 5), // max 5 images
  ctrl.createProduct
);

// later you can add auth/admin middleware

router.post("/", ctrl.createProduct);
router.get("/", ctrl.getProducts);
router.get("/:id", ctrl.getSingleProduct);
router.put("/:id", ctrl.updateProduct);
router.delete("/:id", ctrl.deleteProduct);

module.exports = router;
