// backend/routes/contactRoutes.js
import express from "express";
import {
  submitContact,
  getAllContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
  getContactStats,
} from "../controllers/contactController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// Public Routes
router.post("/", submitContact);

// Admin Routes
router.get("/admin/all", protect, adminOnly, getAllContacts);
router.get("/admin/stats", protect, adminOnly, getContactStats);
router.get("/admin/:id", protect, adminOnly, getContactById);
router.put("/admin/:id", protect, adminOnly, updateContactStatus);
router.delete("/admin/:id", protect, adminOnly, deleteContact);

export default router;