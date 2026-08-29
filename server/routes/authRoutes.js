import express from "express";

import {
  registerUser,
  loginUser,
  getProfile,
  sendOTP,
  verifyOTP,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/*
========================================
EMAIL OTP
========================================
*/

// Send OTP
router.post("/send-otp", sendOTP);

// Verify OTP + Register User
router.post("/verify-otp", verifyOTP);

/*
========================================
LOGIN
========================================
*/

router.post("/login", loginUser);

/*
========================================
PROFILE
========================================
*/

router.get("/profile", protect, getProfile);

/*
========================================
(OPTIONAL)
Old Register Route
Keeping this for backward compatibility.
You can remove it later.
========================================
*/

router.post("/register", registerUser);

export default router;
