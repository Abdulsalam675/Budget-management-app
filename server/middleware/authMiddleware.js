const jwt = require("jsonwebtoken");
const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;

function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const accessToken = authHeader.split(" ")[1];

      const decodedToken = jwt.verify(accessToken, ACCESS_SECRET);
      req.user = decodedToken;
      next();
    } else {
      res.status(401).json({ success: false, message: "No token provided" });
    }
  } catch (error) {
    res.status(401).json({ success: false, message: "Invalid token", error });
  }
}

module.exports = authMiddleware;
