const userModel = require("../models/user.model");
const tokenBlacklistModel = require("../models/tokenBlacklist.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const getDataUri = require("../utils/datauri");
const cloudinary = require("../utils/cloudinary");

/**
 * - User register controller
 * - POST /api/v1/register
 */

async function register(req, res) {
  try {
    const { fullname, email, phoneNumber, password, role } = req.body;
    if (!fullname || !email || !phoneNumber || !password || !role) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }
    const user = await userModel.findOne({
      $or: [{ email }, { fullname }],
    });

    if (user) {
      return res.status(400).json({
        message: "User already exist with this fullname or email.",
        success: false,
      });
    }

    const file = req.file;
    const fileUri = getDataUri(file);
    const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
      folder: "jobportal/profile",
      transformation: [
        { width: 500, height: 500, crop: "fill", gravity: "face" },
      ],
    });

    const hash = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      fullname,
      email,
      password: hash,
      phoneNumber,
      role,
      profile: {
        profilePhoto: cloudResponse.secure_url,
      },
    });

    // const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    //   expiresIn: "3d",
    // });

    return res.status(201).json({
      message: "User account created successfully!",
      success: true,
      newUser,
    });
  } catch (error) {
    console.log("Error in registering user : ", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

/**
 * - User login controller
 * - POST /api/v1/login
 */

async function login(req, res) {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Missing fields",
        success: false,
      });
    }
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({
        message: "Incorrect email or password",
        success: false,
      });
    }
    if (role !== user.role) {
      return res.status(400).json({
        message: "Account doesn't exist with current role",
        success: false,
      });
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });
    res.cookie("token", token, {
      maxAge: 1 * 24 * 60 * 60 * 1000,
      httpsOnly: true,
      sameSite: "strict",
    });

    const userData = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    return res.status(200).json({
      message: `Welcome back ${user.fullname}`,
      user: userData,
      success: false,
    });
  } catch (error) {
    console.log("Error in login controller : ", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

/**
 * - User logout controller
 * - POST /api/v1/login
 */

async function logout(req, res) {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(400).json({
        message: "No token found",
        success: false,
      });
    }
    const decoded = jwt.decode(token);
    await tokenBlacklistModel.create({
      token,
      expiresAt: new Date(decoded.exp * 1000),
    });

    res.clearCookie("token");
    return res.status(200).json({
      message: "User logged out successfully!",
      success: true,
    });
  } catch (error) {
    console.log("Error in logout controller : ", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
}

module.exports = { register, login, logout };
