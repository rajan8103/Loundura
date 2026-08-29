import express from "express";

import {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";

import upload from "../uploads/upload.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// ==============================
// Public Routes
// ==============================

// Get All Services
router.get("/", getServices);

// Get Single Service
router.get("/:id", getServiceById);

// ==============================
// Admin Routes
// ==============================

// Create Service
router.post(
  "/",
  protect,
  adminOnly,
  upload.single("image"),
  createService
);

// Update Service
router.put(
  "/:id",
  protect,
  adminOnly,
  upload.single("image"),
  updateService
);

// Delete Service
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteService
);

export default router;