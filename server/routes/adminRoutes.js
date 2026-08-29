import express from "express";
import {
  getDashboardStats,
  getAllUsers,
  getAllOrders,
  getRevenue,
} from "../controllers/adminController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// ==========================================
// ADMIN ROUTES
// ==========================================

// Dashboard Stats
router.get("/stats", protect, adminOnly, getDashboardStats);

// Get All Users
router.get("/users", protect, adminOnly, getAllUsers);

// Get All Orders
router.get("/orders", protect, adminOnly, getAllOrders);

// Revenue
router.get("/revenue", protect, adminOnly, getRevenue);

export default router;