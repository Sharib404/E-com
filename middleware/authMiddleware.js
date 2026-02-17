const admin = require("firebase-admin");

// Initialize Firebase Admin once in your project
// Make sure you have serviceAccountKey.json downloaded from Firebase
if (!admin.apps.length) {
  const serviceAccount = require("../config/serviceAccountKey.json");
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader)
      return res.status(401).json({ msg: "No token provided" });

    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ msg: "Invalid token" });

    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken; // uid, email, name etc.

    next();
  } catch (err) {
    res.status(401).json({ msg: "Unauthorized", error: err.message });
  }
};
