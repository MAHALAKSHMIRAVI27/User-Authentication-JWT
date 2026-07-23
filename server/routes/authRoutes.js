import express from "express";
import upload from "../middleware/upload.js";
import protect from "../middleware/authMiddleware.js";

import {
  register,
  login,
  verifyOTP,
  resendOTP,
  verifyEmail,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile,
  changePassword,
  getLoginHistory,
  uploadProfileImage,
} from "../controllers/authController.js";

const router = express.Router();

// ======================================
// Public Routes
// ======================================

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// OTP
router.post("/verify-otp", verifyOTP);
router.post("/resend-otp", resendOTP);

// Email Verification
router.get("/verify-email/:token", verifyEmail);

// Forgot / Reset Password
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

// ======================================
// Protected Routes
// ======================================

// Profile
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

// Change Password
router.put("/change-password", protect, changePassword);

// Login History
router.get("/login-history", protect, getLoginHistory);

// Upload Profile Image
router.put(
  "/upload-avatar",
  protect,
  upload.single("avatar"),
  uploadProfileImage
);

export default router;