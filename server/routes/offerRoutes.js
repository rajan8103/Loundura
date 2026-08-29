import express from "express";

import {
  getOffers,
  createOffer,
  updateOffer,
  deleteOffer,
} from "../controllers/offerController.js";

import upload from "../uploads/upload.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// =====================
// Public Routes
// =====================

router.get("/", getOffers);

// =====================
// Admin Routes
// =====================

router.post(
  "/",
  protect,
  adminOnly,
  upload.single("image"),
  createOffer
);

router.put(
  "/:id",
  protect,
  adminOnly,
  upload.single("image"),
  updateOffer
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteOffer
);

export default router;