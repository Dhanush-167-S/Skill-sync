const jwt = require("jsonwebtoken");
const tokenBlacklistModel = require("../models/tokenBlacklist.model");

async function isAuthenticated(req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        message: "User not authenticated",
        success: false,
      });
    }
    const isTokenExists = await tokenBlacklistModel.findOne({ token });
    if (isTokenExists) {
      return res.status(401).json({
        message: "Token is invalid or expired",
        success: false,
      });
    }
    const decode = await jwt.verify(token, process.env.JWT_SECRET);
    req.id = decode.userId;
    next();
  } catch (error) {
    console.log("Error in isAuthenicated middleware");
    return res.status(500).json({
      message: " Internal server error",
      success: false,
    });
  }
}

module.exports = { isAuthenticated };
