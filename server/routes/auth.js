const User = require("../models/User");
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/authMiddleware");
const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

// Signup
router.post("/signup", async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "Email already taken" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });
    await user.save();

    const payload = { id: user._id, email: user.email };

    const accessToken = jwt.sign(payload, ACCESS_SECRET, {
      expiresIn: "15m",
    });

    const refreshToken = jwt.sign(payload, REFRESH_SECRET, {
      expiresIn: "7d",
    });

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Discard password, __v and refreshToken for security reasons

    const { password: _, __v, refreshToken: __, ...safeData } = user.toObject();
    res.status(201).json({
      success: true,
      message: "Account created successfully",
      accessToken,
      user: safeData,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    const isUserPassword = await bcrypt.compare(password, user.password);

    if (!isUserPassword) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    const payload = { id: user._id, email: user.email };

    const accessToken = jwt.sign(payload, ACCESS_SECRET, { expiresIn: "15m" });
    const refreshToken = jwt.sign(payload, REFRESH_SECRET, { expiresIn: "7d" });
    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Discard password, __v and refreshToken for security reasons
    const { password: _, __v, refreshToken: __, ...safeData } = user.toObject();

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: safeData,
      accessToken,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
});

// Get current user
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      "-password -refreshToken -__v",
    );
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User retrieved successfully",
      user: user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
});

// refresh token
router.post("/refresh-token", async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      return res
        .status(401)
        .json({ success: false, message: "No refresh token provided" });
    }

    const user = await User.findOne({ refreshToken });
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid user" });
    }

    await jwt.verify(refreshToken, REFRESH_SECRET);

    const payload = { id: user._id, email: user.email };
    const newAccessToken = jwt.sign(payload, ACCESS_SECRET, {
      expiresIn: "15m",
    });

    const { password: _, __v, refreshToken: __, ...safeData } = user.toObject();
    res.status(200).json({
      success: true,
      message: "Access token refreshed successfully",
      accessToken: newAccessToken,
      user: safeData,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
});

// Logout
router.post("/logout", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid refresh token" });
    }

    user.refreshToken = null;
    await user.save();

    // Clear refresh token cookie on logout
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
    });

    res.status(200).json({
      success: true,
      message: "Logout successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
});

module.exports = router;
