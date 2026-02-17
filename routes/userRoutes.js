const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

router.get("/me", auth, async (req, res) => {
  let user = await User.findOne({ firebaseUID: req.user.uid });

  if (!user) {
    user = await User.create({
      firebaseUID: req.user.uid,
      email: req.user.email,
      name: req.user.name || "",
    });
  }

  res.json(user);
});

module.exports = router;
