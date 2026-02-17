const User = require("../models/User");

module.exports = (roles = []) => {
  return async (req, res, next) => {
    try {
      const user = await User.findOne({
        firebaseUID: req.user.uid,
      });

      if (!user) {
        return res.status(404).json({ msg: "User not found" });
      }

      if (!roles.includes(user.role)) {
        return res.status(403).json({ msg: "Access denied" });
      }

      req.dbUser = user;
      next();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
};

module.exports = function (roles = []) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ msg: "Forbidden: Access denied" });
    }
    next();
  };
};

