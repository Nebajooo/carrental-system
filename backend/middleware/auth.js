// middleware/auth.js
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const authMiddleware = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).send("No token, authorization denied");
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user by id in token
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).send("User not found");
    }

    req.user = {
      id: user._id,
      role: user.role,
      isApproved: user.isApproved,
      username: user.username,
      email: user.email,
    };

    next();
  } catch (error) {
    console.error(error);
    res.status(401).send("Token is not valid");
  }
};

module.exports = authMiddleware;
