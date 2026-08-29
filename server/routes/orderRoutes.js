import express from "express";
import {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
  cancelOrder,
  getAllOrdersAdmin,
} from "../controllers/orderController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import upload from "../uploads/upload.js";

const router = express.Router();

// ==========================================
// USER ROUTES
// ==========================================

// Create Order
router.post("/", protect, upload.single("clothesImage"), createOrder);

// Get My Orders
router.get("/", protect, getUserOrders);

// Get Single Order
router.get("/:id", protect, getOrderById);

// Cancel Order
router.put("/cancel/:id", protect, cancelOrder);

// ==========================================
// ADMIN ROUTES
// ==========================================

// Update Status
router.put("/status/:id", protect, adminOnly, updateOrderStatus);

// Delete Order
router.delete("/:id", protect, adminOnly, deleteOrder);

// Get All Orders (Admin)
router.get("/admin/all", protect, adminOnly, getAllOrdersAdmin);

export default router;